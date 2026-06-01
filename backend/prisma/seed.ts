import { PrismaClient, Role, Language, ArticleStatus, ContentType } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('--- START ENTERPRISE SEEDING ---');

  // 1. Seed Categories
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

  // 2. Seed Enterprise Users
  const password = await bcrypt.hash('Maalmo2026!', 10);

  const users = [
    { email: 'eic@maalmo.news', name: 'Editor-in-Chief', role: Role.EDITOR_IN_CHIEF },
    { email: 'desk@maalmo.news', name: 'Publishing Desk', role: Role.PUBLISHING_DESK },
    { email: 'reporter1@maalmo.news', name: 'Abdi Reporter', role: Role.JOURNALIST },
    { email: 'editor1@maalmo.news', name: 'Sara Editor', role: Role.EDITOR },
    { email: 'fact@maalmo.news', name: 'Verification Desk', role: Role.FACT_CHECKER },
    { email: 'legal@maalmo.news', name: 'Legal Council', role: Role.LEGAL_ETHICS },
  ];

  for (const u of users) {
    const user = await prisma.user.upsert({
      where: { email: u.email },
      update: { role: u.role },
      create: { ...u, password },
    });

    // Create author profile for journalists/editors
    if (u.role === Role.JOURNALIST || u.role === Role.EDITOR || u.role === Role.EDITOR_IN_CHIEF) {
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

  // 3. Seed Articles in various states
  const politicsCat = await prisma.category.findUnique({ where: { slug: 'politics' } });
  const eic = await prisma.author.findFirst({ where: { user: { email: 'eic@maalmo.news' } } });
  const reporter = await prisma.author.findFirst({ where: { user: { email: 'reporter1@maalmo.news' } } });

  if (politicsCat && eic && reporter) {
    // A Published investigation
    await prisma.article.upsert({
      where: { slug: 'investigation-transparency-2026' },
      update: {},
      create: {
        title: 'Deep Dive: Transparency in Regional Governance',
        slug: 'investigation-transparency-2026',
        content: 'Long form investigative content...',
        contentType: ContentType.INVESTIGATION,
        excerpt: 'An investigation into resource allocation...',
        authorId: reporter.id,
        categoryId: politicsCat.id,
        status: ArticleStatus.PUBLISHED,
        isFeatured: true,
      }
    });

    // An article in FACT_CHECK state
    await prisma.article.upsert({
      where: { slug: 'breaking-economic-reform' },
      update: {},
      create: {
        title: 'Breaking: New Economic Reform Package Announced',
        slug: 'breaking-economic-reform',
        content: 'Reporting on the new package...',
        contentType: ContentType.NEWS,
        excerpt: 'The government has unveiled a sweeping reform package...',
        authorId: reporter.id,
        categoryId: politicsCat.id,
        status: ArticleStatus.FACT_CHECK,
        isBreaking: true,
      }
    });

    // An Opinion piece
    await prisma.article.upsert({
      where: { slug: 'opinion-future-of-media' },
      update: {},
      create: {
        title: 'The Responsibility of Media in the Digital Age',
        slug: 'opinion-future-of-media',
        content: 'Editorial content...',
        contentType: ContentType.OPINION,
        excerpt: 'Why accountability matters more than speed...',
        authorId: eic.id,
        categoryId: politicsCat.id,
        status: ArticleStatus.PUBLISHED,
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
