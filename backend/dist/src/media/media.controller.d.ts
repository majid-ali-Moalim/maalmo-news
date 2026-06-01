import { MediaService } from './media.service';
export declare class MediaController {
    private readonly mediaService;
    constructor(mediaService: MediaService);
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
