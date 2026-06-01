"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ArticlesController = void 0;
const common_1 = require("@nestjs/common");
const articles_service_1 = require("./articles.service");
const search_service_1 = require("./search.service");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const roles_guard_1 = require("../auth/guards/roles.guard");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const client_1 = require("@prisma/client");
const workflow_service_1 = require("../workflow/workflow.service");
const audit_service_1 = require("../workflow/audit.service");
const revision_service_1 = require("./revision.service");
let ArticlesController = class ArticlesController {
    articlesService;
    searchService;
    workflowService;
    auditService;
    revisionService;
    constructor(articlesService, searchService, workflowService, auditService, revisionService) {
        this.articlesService = articlesService;
        this.searchService = searchService;
        this.workflowService = workflowService;
        this.auditService = auditService;
        this.revisionService = revisionService;
    }
    async getRevisions(id, req) {
        if (req.user.role === 'JOURNALIST') {
            throw new common_1.ForbiddenException('Only editors can view revision history');
        }
        return this.revisionService.getRevisions(id);
    }
    async getAuditLogs(id, req) {
        if (req.user.role === 'JOURNALIST') {
            throw new common_1.ForbiddenException('Only editors can view full audit trails');
        }
        return this.auditService.getLogsForArticle(id);
    }
    async transitionStatus(id, newStatus, req) {
        const user = req.user;
        const article = await this.articlesService.findOne(id);
        if (newStatus === client_1.ArticleStatus.PUBLISHED) {
            throw new common_1.ForbiddenException('Use the /publish endpoint to publish articles. Only Editor-in-Chief can publish.');
        }
        if (!this.workflowService.canTransition(user.role, article.status, newStatus)) {
            throw new common_1.ForbiddenException(`User with role ${user.role} cannot move article from ${article.status} to ${newStatus}`);
        }
        if (newStatus === client_1.ArticleStatus.IN_REVIEW || newStatus === client_1.ArticleStatus.APPROVED) {
            await this.revisionService.createRevision(id, article.content, user.id);
        }
        const updated = await this.articlesService.update(id, { status: newStatus });
        await this.auditService.logAction(user.id, 'STATUS_CHANGE', id, { from: article.status, to: newStatus }, req.ip);
        return updated;
    }
    async publish(id, req) {
        const user = req.user;
        const article = await this.articlesService.findOne(id);
        if (article.status !== client_1.ArticleStatus.APPROVED) {
            throw new common_1.ForbiddenException(`Article must be in APPROVED state to publish. Current status: ${article.status}`);
        }
        if (article.contentType === 'OPINION' && article.isBreaking) {
            throw new common_1.ForbiddenException('Opinion content cannot be marked as Breaking News');
        }
        await this.revisionService.createRevision(id, article.content, user.id);
        const updated = await this.articlesService.publish(id, user.id);
        await this.auditService.logAction(user.id, 'PUBLISH', id, {
            publishedBy: user.id,
            publishedAt: updated.publishedAt,
            title: article.title
        }, req.ip);
        return updated;
    }
    async search(q, lang) {
        return this.searchService.searchArticles(q, lang);
    }
    async getHighlights() {
        return this.articlesService.getEditorialHighlights();
    }
    create(data) {
        return this.articlesService.create(data);
    }
    findAll(status, language, page, limit, categoryId) {
        const skip = page ? (parseInt(page) - 1) * (limit ? parseInt(limit) : 10) : 0;
        return this.articlesService.findAll({
            skip,
            take: limit ? parseInt(limit) : 10,
            where: {
                status: status || undefined,
                language,
                categoryId,
            }
        });
    }
    findOne(idOrSlug) {
        return this.articlesService.findOne(idOrSlug);
    }
    async update(id, data, req) {
        if (data.content) {
            await this.revisionService.createRevision(id, data.content, req.user.id);
        }
        return this.articlesService.update(id, data);
    }
    remove(id) {
        return this.articlesService.remove(id);
    }
    incrementView(id) {
        return this.articlesService.incrementViewCount(id);
    }
};
exports.ArticlesController = ArticlesController;
__decorate([
    (0, common_1.Get)(':id/revisions'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], ArticlesController.prototype, "getRevisions", null);
__decorate([
    (0, common_1.Get)(':id/audit'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], ArticlesController.prototype, "getAuditLogs", null);
__decorate([
    (0, common_1.Patch)(':id/status'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)('status')),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", Promise)
], ArticlesController.prototype, "transitionStatus", null);
__decorate([
    (0, common_1.Post)(':id/publish'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(client_1.Role.EDITOR_IN_CHIEF),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], ArticlesController.prototype, "publish", null);
__decorate([
    (0, common_1.Get)('search'),
    __param(0, (0, common_1.Query)('q')),
    __param(1, (0, common_1.Query)('lang')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], ArticlesController.prototype, "search", null);
__decorate([
    (0, common_1.Get)('highlights'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ArticlesController.prototype, "getHighlights", null);
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ArticlesController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('status')),
    __param(1, (0, common_1.Query)('language')),
    __param(2, (0, common_1.Query)('page')),
    __param(3, (0, common_1.Query)('limit')),
    __param(4, (0, common_1.Query)('cat')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String, String]),
    __metadata("design:returntype", void 0)
], ArticlesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':idOrSlug'),
    __param(0, (0, common_1.Param)('idOrSlug')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ArticlesController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", Promise)
], ArticlesController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ArticlesController.prototype, "remove", null);
__decorate([
    (0, common_1.Post)(':id/view'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ArticlesController.prototype, "incrementView", null);
exports.ArticlesController = ArticlesController = __decorate([
    (0, common_1.Controller)('articles'),
    __metadata("design:paramtypes", [articles_service_1.ArticlesService,
        search_service_1.SearchService,
        workflow_service_1.WorkflowService,
        audit_service_1.AuditService,
        revision_service_1.RevisionService])
], ArticlesController);
//# sourceMappingURL=articles.controller.js.map