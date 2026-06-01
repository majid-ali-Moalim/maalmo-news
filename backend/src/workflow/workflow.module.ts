import { Module } from '@nestjs/common';
import { WorkflowService } from './workflow.service';
import { AuditService } from './audit.service';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
    imports: [PrismaModule],
    providers: [WorkflowService, AuditService],
    exports: [WorkflowService, AuditService],
})
export class WorkflowModule { }
