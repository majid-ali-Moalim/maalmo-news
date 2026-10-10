import { PrismaService } from '../prisma/prisma.service';
import { Language } from '@prisma/client';
export declare class SearchService {
    private prisma;
    constructor(prisma: PrismaService);
    searchArticles(query: string, language?: Language): Promise<({
        category: {
            id: string;
            name: string;
            slug: string;
            createdAt: Date;
            updatedAt: Date;
        };
        author: {
            name: string;
        };
    } & {
        id: string;
        slug: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        content: string;
        excerpt: string | null;
        mainImage: string | null;
        imageCaption: string | null;
        contentType: import(".prisma/client").$Enums.ContentType;
        authorId: string;
        categoryId: string;
        language: import(".prisma/client").$Enums.Language;
        status: import(".prisma/client").$Enums.ArticleStatus;
        isBreaking: boolean;
        isFeatured: boolean;
        publishedAt: Date | null;
        publishedBy: string | null;
        viewCount: number;
    })[]>;
}
