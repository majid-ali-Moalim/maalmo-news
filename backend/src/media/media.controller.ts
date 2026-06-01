import { Controller, Get, Post, Body, Param, Delete, UseGuards } from '@nestjs/common';
import { MediaService } from './media.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('media')
export class MediaController {
    constructor(private readonly mediaService: MediaService) { }

    @Get()
    findAll() {
        return this.mediaService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.mediaService.findOne(id);
    }

    @Post()
    @UseGuards(JwtAuthGuard)
    create(@Body() data: { url: string; caption?: string; attribution?: string; type: string }) {
        return this.mediaService.create(data);
    }

    @Delete(':id')
    @UseGuards(JwtAuthGuard)
    remove(@Param('id') id: string) {
        return this.mediaService.remove(id);
    }
}
