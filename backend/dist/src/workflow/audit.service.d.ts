import { PrismaService } from '../prisma/prisma.service';
export declare class AuditService {
    private prisma;
    constructor(prisma: PrismaService);
    logAction(userId: string, action: string, targetId?: string, payload?: any, ipAddress?: string): Promise<{
        id: string;
        userId: string;
        action: string;
        payload: import("@prisma/client/runtime/library").JsonValue | null;
        ipAddress: string | null;
        timestamp: Date;
        targetId: string | null;
    }>;
    getLogsForArticle(articleId: string): Promise<({
        user: {
            name: string | null;
            role: import(".prisma/client").$Enums.Role;
        };
    } & {
        id: string;
        userId: string;
        action: string;
        payload: import("@prisma/client/runtime/library").JsonValue | null;
        ipAddress: string | null;
        timestamp: Date;
        targetId: string | null;
    })[]>;
}
