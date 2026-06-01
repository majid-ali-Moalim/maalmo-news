import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AuditService {
    constructor(private prisma: PrismaService) { }

    async logAction(userId: string, action: string, targetId?: string, payload?: any, ipAddress?: string) {
        return this.prisma.auditLog.create({
            data: {
                userId,
                action,
                targetId,
                payload,
                ipAddress,
            },
        });
    }

    async getLogsForArticle(articleId: string) {
        return this.prisma.auditLog.findMany({
            where: { targetId: articleId },
            include: { user: { select: { name: true, role: true } } },
            orderBy: { timestamp: 'desc' },
        });
    }
}
