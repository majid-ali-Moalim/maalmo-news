import { Injectable, UnauthorizedException, ForbiddenException } from '@nestjs/common';
import { Role, ArticleStatus } from '@prisma/client';

@Injectable()
export class WorkflowService {
    /**
     * Validates if a user with a specific role can transition an article from current to next status.
     * STRICT ENFORCEMENT: Only Editor-in-Chief can publish.
     */
    canTransition(role: Role, current: ArticleStatus, next: ArticleStatus): boolean {
        // TECH_ADMIN has no publishing rights (technical only)
        if (role === Role.TECH_ADMIN) {
            return false; // Admin cannot change article states
        }

        // Editor-in-Chief can do anything EXCEPT publish from non-approved states
        if (role === Role.EDITOR_IN_CHIEF) {
            // Only can publish from APPROVED state
            if (next === ArticleStatus.PUBLISHED) {
                return current === ArticleStatus.APPROVED;
            }
            // Can transition to any other state
            return true;
        }

        // Rules for JOURNALIST
        if (role === Role.JOURNALIST) {
            if (current === ArticleStatus.IDEA && next === ArticleStatus.DRAFT) return true;
            if (current === ArticleStatus.DRAFT && next === ArticleStatus.IN_REVIEW) return true;
            return false;
        }

        // Rules for EDITOR
        if (role === Role.EDITOR) {
            // Can review and approve
            if (current === ArticleStatus.IN_REVIEW && next === ArticleStatus.APPROVED) return true;
            // Can send back to draft for revisions
            if (current === ArticleStatus.IN_REVIEW && next === ArticleStatus.DRAFT) return true;
            // Cannot publish - only Editor-in-Chief can
            return false;
        }

        return false;
    }

    /**
     * Check if a role can publish articles (ONLY Editor-in-Chief)
     */
    canPublish(role: Role): boolean {
        return role === Role.EDITOR_IN_CHIEF;
    }
}
