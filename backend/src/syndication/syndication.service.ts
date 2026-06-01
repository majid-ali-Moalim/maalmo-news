import { Injectable } from '@nestjs/common';
import { Feed } from 'feed';
import { PrismaService } from '../prisma/prisma.service';
import { ArticleStatus } from '@prisma/client';

@Injectable()
export class SyndicationService {
    constructor(private prisma: PrismaService) { }

    async generateRssFeed() {
        const articles = await this.prisma.article.findMany({
            where: { status: ArticleStatus.PUBLISHED },
            orderBy: { publishedAt: 'desc' },
            take: 20,
            include: { author: true, category: true },
        });

        const feed = new Feed({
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
            where: { status: ArticleStatus.PUBLISHED },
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
}
