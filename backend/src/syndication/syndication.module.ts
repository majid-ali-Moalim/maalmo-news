import { Module } from '@nestjs/common';
import { SyndicationService } from './syndication.service';
import { NewsletterService } from './newsletter.service';
import { SyndicationController } from './syndication.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
    imports: [PrismaModule],
    providers: [SyndicationService, NewsletterService],
    controllers: [SyndicationController],
    exports: [SyndicationService, NewsletterService],
})
export class SyndicationModule { }
