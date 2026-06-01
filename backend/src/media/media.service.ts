import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class MediaService {
    constructor(private prisma: PrismaService) { }

    async findAll() {
        return this.prisma.media.findMany({
            orderBy: { createdAt: 'desc' },
        });
    }

    async findOne(id: string) {
        return this.prisma.media.findUnique({
            where: { id },
        });
    }

    async create(data: { url: string; caption?: string; attribution?: string; type: string }) {
        return this.prisma.media.create({
            data,
        });
    }

    async remove(id: string) {
        return this.prisma.media.delete({
            where: { id },
        });
    }
}
