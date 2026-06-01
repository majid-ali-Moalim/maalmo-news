import { Role, ArticleStatus } from '@prisma/client';
export declare class WorkflowService {
    canTransition(role: Role, current: ArticleStatus, next: ArticleStatus): boolean;
    canPublish(role: Role): boolean;
}
