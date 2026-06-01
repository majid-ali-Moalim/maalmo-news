"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcrypt = __importStar(require("bcrypt"));
const prisma = new client_1.PrismaClient();
async function main() {
    console.log('--- START ENTERPRISE SEEDING ---');
    const categories = [
        { name: 'National', slug: 'national' },
        { name: 'Politics', slug: 'politics' },
        { name: 'Economy', slug: 'economy' },
        { name: 'Environment', slug: 'environment' },
        { name: 'Analysis', slug: 'analysis' },
        { name: 'Opinion', slug: 'opinion' },
    ];
    for (const cat of categories) {
        await prisma.category.upsert({
            where: { slug: cat.slug },
            update: { name: cat.name },
            create: cat,
        });
    }
    const password = await bcrypt.hash('Maalmo2026!', 10);
    const users = [
        { email: 'eic@maalmo.news', name: 'Editor-in-Chief', role: client_1.Role.EDITOR_IN_CHIEF },
        { email: 'desk@maalmo.news', name: 'Publishing Desk', role: client_1.Role.PUBLISHING_DESK },
        { email: 'reporter1@maalmo.news', name: 'Abdi Reporter', role: client_1.Role.JOURNALIST },
        { email: 'editor1@maalmo.news', name: 'Sara Editor', role: client_1.Role.EDITOR },
        { email: 'fact@maalmo.news', name: 'Verification Desk', role: client_1.Role.FACT_CHECKER },
        { email: 'legal@maalmo.news', name: 'Legal Council', role: client_1.Role.LEGAL_ETHICS },
    ];
    for (const u of users) {
        const user = await prisma.user.upsert({
            where: { email: u.email },
            update: { role: u.role },
            create: { ...u, password },
        });
        if (u.role === client_1.Role.JOURNALIST || u.role === client_1.Role.EDITOR || u.role === client_1.Role.EDITOR_IN_CHIEF) {
            await prisma.author.upsert({
                where: { userId: user.id },
                update: {},
                create: {
                    userId: user.id,
                    name: u.name,
                    bio: `Professional ${u.role.toLowerCase().replace('_', ' ')} at Maalmo News.`,
                },
            });
        }
    }
    const politicsCat = await prisma.category.findUnique({ where: { slug: 'politics' } });
    const eic = await prisma.author.findFirst({ where: { user: { email: 'eic@maalmo.news' } } });
    const reporter = await prisma.author.findFirst({ where: { user: { email: 'reporter1@maalmo.news' } } });
    if (politicsCat && eic && reporter) {
        await prisma.article.upsert({
            where: { slug: 'investigation-transparency-2026' },
            update: {},
            create: {
                title: 'Deep Dive: Transparency in Regional Governance',
                slug: 'investigation-transparency-2026',
                content: 'Long form investigative content...',
                contentType: client_1.ContentType.INVESTIGATION,
                excerpt: 'An investigation into resource allocation...',
                authorId: reporter.id,
                categoryId: politicsCat.id,
                status: client_1.ArticleStatus.PUBLISHED,
                isFeatured: true,
            }
        });
        await prisma.article.upsert({
            where: { slug: 'breaking-economic-reform' },
            update: {},
            create: {
                title: 'Breaking: New Economic Reform Package Announced',
                slug: 'breaking-economic-reform',
                content: 'Reporting on the new package...',
                contentType: client_1.ContentType.NEWS,
                excerpt: 'The government has unveiled a sweeping reform package...',
                authorId: reporter.id,
                categoryId: politicsCat.id,
                status: client_1.ArticleStatus.FACT_CHECK,
                isBreaking: true,
            }
        });
        await prisma.article.upsert({
            where: { slug: 'opinion-future-of-media' },
            update: {},
            create: {
                title: 'The Responsibility of Media in the Digital Age',
                slug: 'opinion-future-of-media',
                content: 'Editorial content...',
                contentType: client_1.ContentType.OPINION,
                excerpt: 'Why accountability matters more than speed...',
                authorId: eic.id,
                categoryId: politicsCat.id,
                status: client_1.ArticleStatus.PUBLISHED,
            }
        });
    }
    console.log('--- SEEDING COMPLETE ---');
}
main()
    .catch(e => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map