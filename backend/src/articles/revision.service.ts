import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class RevisionService {
    constructor(private prisma: PrismaService) { }

    async createRevision(articleId: string, content: string, editorId: string) {
        return this.prisma.articleRevision.create({
            data: {
                articleId,
                content,
                editorId,
            },
        });
    }

    async getRevisions(articleId: string) {
        return this.prisma.articleRevision.findMany({
            where: { articleId },
            orderBy: { createdAt: 'desc' },
        });
    }

    async getRevision(id: string) {
        return this.prisma.articleRevision.findUnique({
            where: { id },
        });
    }
}
