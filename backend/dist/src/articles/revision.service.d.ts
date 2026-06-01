import { PrismaService } from '../prisma/prisma.service';
export declare class RevisionService {
    private prisma;
    constructor(prisma: PrismaService);
    createRevision(articleId: string, content: string, editorId: string): Promise<{
        id: string;
        createdAt: Date;
        content: string;
        editorId: string;
        articleId: string;
    }>;
    getRevisions(articleId: string): Promise<{
        id: string;
        createdAt: Date;
        content: string;
        editorId: string;
        articleId: string;
    }[]>;
    getRevision(id: string): Promise<{
        id: string;
        createdAt: Date;
        content: string;
        editorId: string;
        articleId: string;
    } | null>;
}
