import type { Response } from 'express';
import { SyndicationService } from './syndication.service';
export declare class SyndicationController {
    private syndicationService;
    constructor(syndicationService: SyndicationService);
    getRss(res: Response): Promise<Response<any, Record<string, any>>>;
    getAtom(res: Response): Promise<Response<any, Record<string, any>>>;
    getSitemap(res: Response): Promise<Response<any, Record<string, any>>>;
}
