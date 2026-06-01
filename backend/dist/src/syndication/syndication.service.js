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
exports.SyndicationService = void 0;
const common_1 = require("@nestjs/common");
const feed_1 = require("feed");
const prisma_service_1 = require("../prisma/prisma.service");
const client_1 = require("@prisma/client");
let SyndicationService = class SyndicationService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async generateRssFeed() {
        const articles = await this.prisma.article.findMany({
            where: { status: client_1.ArticleStatus.PUBLISHED },
            orderBy: { publishedAt: 'desc' },
            take: 20,
            include: { author: true, category: true },
        });
        const feed = new feed_1.Feed({
            title: "Maalmo News",
            description: "Leading digital news frontier in Somalia and beyond.",
            id: "https://maalmo.news/",
            link: "https://maalmo.news/",
            language: "en",
            image: "https://maalmo.news/logo.png",
            favicon: "https://maalmo.news/favicon.ico",
            copyright: `All rights reserved ${new Date().getFullYear()}, Maalmo News`,
            updated: articles[0]?.publishedAt || new Date(),
            generator: "Maalmo News Enterprise CMS",
            feedLinks: {
                rss: "https://maalmo.news/rss",
                atom: "https://maalmo.news/atom",
            },
            author: {
                name: "Maalmo Newsroom",
                email: "editorial@maalmo.news",
                link: "https://maalmo.news/about",
            },
        });
        articles.forEach((article) => {
            feed.addItem({
                title: article.title,
                id: article.id,
                link: `https://maalmo.news/article/${article.slug}`,
                description: article.excerpt || undefined,
                content: article.content,
                author: [
                    {
                        name: article.author.name,
                        link: `https://maalmo.news/author/${article.author.id}`,
                    },
                ],
                date: article.publishedAt || article.createdAt,
                image: article.mainImage || undefined,
            });
        });
        return feed;
    }
    async generateSitemap() {
        const articles = await this.prisma.article.findMany({
            where: { status: client_1.ArticleStatus.PUBLISHED },
            select: { slug: true, updatedAt: true },
        });
        const categories = await this.prisma.category.findMany({
            select: { slug: true },
        });
        let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://maalmo.news/</loc>
    <changefreq>always</changefreq>
    <priority>1.0</priority>
  </url>`;
        categories.forEach((cat) => {
            xml += `
  <url>
    <loc>https://maalmo.news/category/${cat.slug}</loc>
    <changefreq>hourly</changefreq>
    <priority>0.8</priority>
  </url>`;
        });
        articles.forEach((article) => {
            xml += `
  <url>
    <loc>https://maalmo.news/article/${article.slug}</loc>
    <lastmod>${article.updatedAt.toISOString()}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.6</priority>
  </url>`;
        });
        xml += `
</urlset>`;
        return xml;
    }
};
exports.SyndicationService = SyndicationService;
exports.SyndicationService = SyndicationService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], SyndicationService);
//# sourceMappingURL=syndication.service.js.map