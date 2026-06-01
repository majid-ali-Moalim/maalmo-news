"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorkflowService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
let WorkflowService = class WorkflowService {
    canTransition(role, current, next) {
        if (role === client_1.Role.TECH_ADMIN) {
            return false;
        }
        if (role === client_1.Role.EDITOR_IN_CHIEF) {
            if (next === client_1.ArticleStatus.PUBLISHED) {
                return current === client_1.ArticleStatus.APPROVED;
            }
            return true;
        }
        if (role === client_1.Role.JOURNALIST) {
            if (current === client_1.ArticleStatus.IDEA && next === client_1.ArticleStatus.DRAFT)
                return true;
            if (current === client_1.ArticleStatus.DRAFT && next === client_1.ArticleStatus.IN_REVIEW)
                return true;
            return false;
        }
        if (role === client_1.Role.EDITOR) {
            if (current === client_1.ArticleStatus.IN_REVIEW && next === client_1.ArticleStatus.APPROVED)
                return true;
            if (current === client_1.ArticleStatus.IN_REVIEW && next === client_1.ArticleStatus.DRAFT)
                return true;
            return false;
        }
        return false;
    }
    canPublish(role) {
        return role === client_1.Role.EDITOR_IN_CHIEF;
    }
};
exports.WorkflowService = WorkflowService;
exports.WorkflowService = WorkflowService = __decorate([
    (0, common_1.Injectable)()
], WorkflowService);
//# sourceMappingURL=workflow.service.js.map