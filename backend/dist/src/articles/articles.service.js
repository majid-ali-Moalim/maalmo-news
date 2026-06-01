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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ArticlesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const client_1 = require("@prisma/client");
let ArticlesService = class ArticlesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(data) {
        if (data.contentType === 'OPINION' && data.isBreaking) {
            throw new common_1.ForbiddenException('Opinion content cannot be marked as Breaking News');
        }
        try {
            return await this.prisma.article.create({
                data,
                include: {
                    category: true,
                    author: true,
                }
            });
        }
        catch (error) {
            console.error(error);
            throw new common_1.InternalServerErrorException('Failed to create article');
        }
    }
    async findAll(params) {
        const { skip, take, where, orderBy } = params;
        return this.prisma.article.findMany({
            skip,
            take: take || 10,
            where: {
                ...where,
                status: where?.status ? where.status : undefined
            },
            orderBy: orderBy || { createdAt: 'desc' },
            include: {
                category: true,
                author: true,
            },
        });
    }
    async findOne(idOrSlug) {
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
        if (!article)
            throw new common_1.NotFoundException(`Article with ID/Slug ${idOrSlug} not found`);
        return article;
    }
    async update(id, data) {
        try {
            return await this.prisma.article.update({
                where: { id },
                data,
                include: { category: true, author: true }
            });
        }
        catch (error) {
            throw new common_1.InternalServerErrorException(`Failed to update article ${id}`);
        }
    }
    async remove(id) {
        return this.prisma.article.delete({ where: { id } });
    }
    async incrementViewCount(id) {
        return this.prisma.article.update({
            where: { id },
            data: { viewCount: { increment: 1 } }
        });
    }
    async publish(id, publishedBy) {
        return this.prisma.article.update({
            where: { id },
            data: {
                status: client_1.ArticleStatus.PUBLISHED,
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
    async getEditorialHighlights() {
        const featured = await this.findAll({
            take: 1,
            where: { isFeatured: true, status: client_1.ArticleStatus.PUBLISHED },
        });
        const analysis = await this.findAll({
            take: 5,
            where: {
                OR: [
                    { contentType: 'ANALYSIS' },
                    { contentType: 'INVESTIGATION' },
                    { contentType: 'EXPLAINER' }
                ],
                status: client_1.ArticleStatus.PUBLISHED
            },
        });
        const opinions = await this.findAll({
            take: 5,
            where: { contentType: 'OPINION', status: client_1.ArticleStatus.PUBLISHED },
        });
        return {
            mainFocus: featured[0] || null,
            analysis,
            opinions,
        };
    }
};
exports.ArticlesService = ArticlesService;
exports.ArticlesService = ArticlesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ArticlesService);
//# sourceMappingURL=articles.service.js.map