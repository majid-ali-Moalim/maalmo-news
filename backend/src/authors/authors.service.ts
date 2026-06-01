import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Author, Prisma } from '@prisma/client';

@Injectable()
export class AuthorsService {
    constructor(private prisma: PrismaService) { }

    async create(data: Prisma.AuthorUncheckedCreateInput): Promise<Author> {
        return this.prisma.author.create({ data });
    }

    async findAll(): Promise<Author[]> {
        return this.prisma.author.findMany({
            include: { user: { select: { email: true, role: true } } }
        });
    }

    async findOne(id: string): Promise<Author> {
        const author = await this.prisma.author.findUnique({
            where: { id },
            include: { articles: { take: 5 } }
        });
        if (!author) throw new NotFoundException(`Author ${id} not found`);
        return author;
    }

    async update(id: string, data: Prisma.AuthorUncheckedUpdateInput): Promise<Author> {
        return this.prisma.author.update({ where: { id }, data });
    }
}
