import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Query, Req, ForbiddenException } from '@nestjs/common';
import { ArticlesService } from './articles.service';
import { SearchService } from './search.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { ArticleStatus, Language, Role } from '@prisma/client';
import { WorkflowService } from '../workflow/workflow.service';
import { AuditService } from '../workflow/audit.service';
import { RevisionService } from './revision.service';

@Controller('articles')
export class ArticlesController {
  constructor(
    private readonly articlesService: ArticlesService,
    private readonly searchService: SearchService,
    private readonly workflowService: WorkflowService,
    private readonly auditService: AuditService,
    private readonly revisionService: RevisionService,
  ) { }

  @Get(':id/revisions')
  @UseGuards(JwtAuthGuard)
  async getRevisions(@Param('id') id: string, @Req() req: any) {
    if (req.user.role === 'JOURNALIST') {
      throw new ForbiddenException('Only editors can view revision history');
    }
    return this.revisionService.getRevisions(id);
  }

  @Get(':id/audit')
  @UseGuards(JwtAuthGuard)
  async getAuditLogs(@Param('id') id: string, @Req() req: any) {
    if (req.user.role === 'JOURNALIST') {
      throw new ForbiddenException('Only editors can view full audit trails');
    }
    return this.auditService.getLogsForArticle(id);
  }

  @Patch(':id/status')
  @UseGuards(JwtAuthGuard)
  async transitionStatus(
    @Param('id') id: string,
    @Body('status') newStatus: ArticleStatus,
    @Req() req: any,
  ) {
    const user = req.user;
    const article = await this.articlesService.findOne(id);

    // STRICT: Publishing can ONLY happen through the publish endpoint
    if (newStatus === ArticleStatus.PUBLISHED) {
      throw new ForbiddenException('Use the /publish endpoint to publish articles. Only Editor-in-Chief can publish.');
    }

    if (!this.workflowService.canTransition(user.role, article.status, newStatus)) {
      throw new ForbiddenException(`User with role ${user.role} cannot move article from ${article.status} to ${newStatus}`);
    }

    // Capture revision if moving to a "Reviewed" state
    if (newStatus === ArticleStatus.IN_REVIEW || newStatus === ArticleStatus.APPROVED) {
      await this.revisionService.createRevision(id, article.content, user.id);
    }

    const updated = await this.articlesService.update(id, { status: newStatus });

    await this.auditService.logAction(
      user.id,
      'STATUS_CHANGE',
      id,
      { from: article.status, to: newStatus },
      req.ip
    );

    return updated;
  }

  /**
   * DEDICATED PUBLISH ENDPOINT
   * ONLY Editor-in-Chief can publish articles.
   * Records publishedBy and publishedAt for accountability.
   */
  @Post(':id/publish')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.EDITOR_IN_CHIEF)
  async publish(
    @Param('id') id: string,
    @Req() req: any,
  ) {
    const user = req.user;
    const article = await this.articlesService.findOne(id);

    // Must be in APPROVED state to publish
    if (article.status !== ArticleStatus.APPROVED) {
      throw new ForbiddenException(`Article must be in APPROVED state to publish. Current status: ${article.status}`);
    }

    // Validate opinion content cannot be breaking news
    if (article.contentType === 'OPINION' && article.isBreaking) {
      throw new ForbiddenException('Opinion content cannot be marked as Breaking News');
    }

    // Capture revision before publishing
    await this.revisionService.createRevision(id, article.content, user.id);

    // Publish with audit trail
    const updated = await this.articlesService.publish(id, user.id);

    await this.auditService.logAction(
      user.id,
      'PUBLISH',
      id,
      { 
        publishedBy: user.id,
        publishedAt: updated.publishedAt,
        title: article.title 
      },
      req.ip
    );

    return updated;
  }

  @Get('search')
  async search(
    @Query('q') q: string,
    @Query('lang') lang?: Language,
  ) {
    return this.searchService.searchArticles(q, lang);
  }

  @Get('highlights')
  async getHighlights() {
    return this.articlesService.getEditorialHighlights();
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  create(@Body() data: any) {
    return this.articlesService.create(data);
  }

  @Get()
  findAll(
    @Query('status') status?: ArticleStatus,
    @Query('language') language?: Language,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
    @Query('cat') categoryId?: string,
  ) {
    const skip = page ? (parseInt(page) - 1) * (limit ? parseInt(limit) : 10) : 0;
    return this.articlesService.findAll({
      skip,
      take: limit ? parseInt(limit) : 10,
      where: {
        status: status || undefined, // If undefined, service will handle default or fetch all
        language,
        categoryId,
      }
    });
  }

  @Get(':idOrSlug')
  findOne(@Param('idOrSlug') idOrSlug: string) {
    return this.articlesService.findOne(idOrSlug);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  async update(@Param('id') id: string, @Body() data: any, @Req() req: any) {
    if (data.content) {
      await this.revisionService.createRevision(id, data.content, req.user.id);
    }
    return this.articlesService.update(id, data);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  remove(@Param('id') id: string) {
    return this.articlesService.remove(id);
  }

  @Post(':id/view')
  incrementView(@Param('id') id: string) {
    return this.articlesService.incrementViewCount(id);
  }
}
