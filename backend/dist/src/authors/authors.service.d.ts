import { PrismaService } from '../prisma/prisma.service';
import { Author, Prisma } from '@prisma/client';
export declare class AuthorsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(data: Prisma.AuthorUncheckedCreateInput): Promise<Author>;
    findAll(): Promise<Author[]>;
    findOne(id: string): Promise<Author>;
    update(id: string, data: Prisma.AuthorUncheckedUpdateInput): Promise<Author>;
}
