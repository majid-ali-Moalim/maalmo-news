import { Feed } from 'feed';
import { PrismaService } from '../prisma/prisma.service';
export declare class SyndicationService {
    private prisma;
    constructor(prisma: PrismaService);
    generateRssFeed(): Promise<Feed>;
    generateSitemap(): Promise<string>;
}
