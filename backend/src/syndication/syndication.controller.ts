import { Controller, Get, Header, Res } from '@nestjs/common';
import type { Response } from 'express';
import { SyndicationService } from './syndication.service';

@Controller('feeds')
export class SyndicationController {
    constructor(private syndicationService: SyndicationService) { }

    @Get('rss')
    @Header('Content-Type', 'application/xml')
    async getRss(@Res() res: Response) {
        const feed = await this.syndicationService.generateRssFeed();
        return res.send(feed.rss2());
    }

    @Get('atom')
    @Header('Content-Type', 'application/xml')
    async getAtom(@Res() res: Response) {
        const feed = await this.syndicationService.generateRssFeed();
        return res.send(feed.atom1());
    }

    @Get('sitemap.xml')
    @Header('Content-Type', 'application/xml')
    async getSitemap(@Res() res: Response) {
        const sitemap = await this.syndicationService.generateSitemap();
        return res.send(sitemap);
    }
}
