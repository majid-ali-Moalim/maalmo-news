import { Injectable, InternalServerErrorException, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Article, Prisma, Language, ArticleStatus } from '@prisma/client';

@Injectable()
export class ArticlesService {
  constructor(private prisma: PrismaService) { }

  async create(data: Prisma.ArticleUncheckedCreateInput): Promise<Article> {
    if (data.contentType === 'OPINION' && data.isBreaking) {
      throw new ForbiddenException('Opinion content cannot be marked as Breaking News');
    }
    try {
      return await this.prisma.article.create({
        data,
        include: {
          category: true,
          author: true,
        }
      });
    } catch (error) {
      console.error(error);
      throw new InternalServerErrorException('Failed to create article');
    }
  }

  async findAll(params: {
    skip?: number;
    take?: number;
    where?: Prisma.ArticleWhereInput;
    orderBy?: Prisma.ArticleOrderByWithRelationInput;
  }): Promise<Article[]> {
    const { skip, take, where, orderBy } = params;
    return this.prisma.article.findMany({
      skip,
      take: take || 10,
      where: {
        ...where,
        status: where?.status ? where.status : undefined // Let prisma handle it if undefined, or default in controller
      },
      orderBy: orderBy || { createdAt: 'desc' },
      include: {
        category: true,
        author: true,
      },
    });
  }

  async findOne(idOrSlug: string): Promise<Article> {
    const article = await this.prisma.article.findFirst({
      where: {
        OR: [
          { id: idOrSlug },
          { slug: idOrSlug }
        ]
      },
      include: {
        category: true,
        author: true,
        tags: true
      }
    });

    if (!article) throw new NotFoundException(`Article with ID/Slug ${idOrSlug} not found`);
    return article;
  }

  async update(id: string, data: Prisma.ArticleUncheckedUpdateInput): Promise<Article> {
    try {
      return await this.prisma.article.update({
        where: { id },
        data,
        include: { category: true, author: true }
      });
    } catch (error) {
      throw new InternalServerErrorException(`Failed to update article ${id}`);
    }
  }

  async remove(id: string): Promise<Article> {
    return this.prisma.article.delete({ where: { id } });
  }

  async incrementViewCount(id: string) {
    return this.prisma.article.update({
      where: { id },
      data: { viewCount: { increment: 1 } }
    });
  }

  /**
   * Publish an article (ONLY called by Editor-in-Chief)
   * Records publishedBy and publishedAt for accountability
   */
  async publish(id: string, publishedBy: string): Promise<Article> {
    return this.prisma.article.update({
      where: { id },
      data: {
        status: ArticleStatus.PUBLISHED,
        publishedAt: new Date(),
        publishedBy,
      },
      include: {
        category: true,
        author: true,
        tags: true,
      }
    });
  }

  // Specialized methods for the 3-column editorial layout
  async getEditorialHighlights() {
    const featured = await this.findAll({
      take: 1,
      where: { isFeatured: true, status: ArticleStatus.PUBLISHED },
    });

    const analysis = await this.findAll({
      take: 5,
      where: {
        OR: [
          { contentType: 'ANALYSIS' },
          { contentType: 'INVESTIGATION' },
          { contentType: 'EXPLAINER' }
        ],
        status: ArticleStatus.PUBLISHED
      },
    });

    const opinions = await this.findAll({
      take: 5,
      where: { contentType: 'OPINION', status: ArticleStatus.PUBLISHED },
    });

    return {
      mainFocus: featured[0] || null,
      analysis,
      opinions,
    };
  }
}
