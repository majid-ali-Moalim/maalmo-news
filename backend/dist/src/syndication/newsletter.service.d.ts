import { PrismaService } from '../prisma/prisma.service';
export declare class NewsletterService {
    private prisma;
    private readonly logger;
    constructor(prisma: PrismaService);
    dispatchDailyBriefing(): Promise<{
        dispatched: number;
        status: string;
    } | undefined>;
}
