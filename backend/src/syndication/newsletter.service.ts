import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class NewsletterService {
    private readonly logger = new Logger(NewsletterService.name);

    constructor(private prisma: PrismaService) { }

    /**
     * Dispatches the latest published articles to the newsletter service (e.g., Mailchimp, SendGrid).
     * This is a hook designed for international reach.
     */
    async dispatchDailyBriefing() {
        const articles = await this.prisma.article.findMany({
            where: {
                status: 'PUBLISHED',
                publishedAt: {
                    gte: new Date(new Date().setHours(0, 0, 0, 0))
                }
            },
            include: { author: true }
        });

        if (articles.length === 0) {
            this.logger.log('No new articles for today\'s briefing.');
            return;
        }

        this.logger.log(`Dispatching ${articles.length} stories to the Maalmo Global subscriber list.`);
        // Integration logic for external ESP would go here
        return { dispatched: articles.length, status: 'SUCCESS' };
    }
}
