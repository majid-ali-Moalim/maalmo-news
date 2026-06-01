import { Module } from '@nestjs/common';
import { ArticlesService } from './articles.service';
import { ArticlesController } from './articles.controller';
import { SearchService } from './search.service';

import { PrismaModule } from '../prisma/prisma.module';
import { WorkflowModule } from '../workflow/workflow.module';

import { RevisionService } from './revision.service';

@Module({
  imports: [PrismaModule, WorkflowModule],
  providers: [ArticlesService, SearchService, RevisionService],
  controllers: [ArticlesController],
  exports: [ArticlesService, SearchService, RevisionService],
})
export class ArticlesModule { }
