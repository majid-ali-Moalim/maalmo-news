import { PrismaService } from '../prisma/prisma.service';
export declare class MediaService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(): Promise<{
        id: string;
        createdAt: Date;
        url: string;
        type: string;
        altText: string | null;
    }[]>;
    findOne(id: string): Promise<{
        id: string;
        createdAt: Date;
        url: string;
        type: string;
        altText: string | null;
    } | null>;
    create(data: {
        url: string;
        caption?: string;
        attribution?: string;
        type: string;
    }): Promise<{
        id: string;
        createdAt: Date;
        url: string;
        type: string;
        altText: string | null;
    }>;
    remove(id: string): Promise<{
        id: string;
        createdAt: Date;
        url: string;
        type: string;
        altText: string | null;
    }>;
}
