"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SyndicationModule = void 0;
const common_1 = require("@nestjs/common");
const syndication_service_1 = require("./syndication.service");
const newsletter_service_1 = require("./newsletter.service");
const syndication_controller_1 = require("./syndication.controller");
const prisma_module_1 = require("../prisma/prisma.module");
let SyndicationModule = class SyndicationModule {
};
exports.SyndicationModule = SyndicationModule;
exports.SyndicationModule = SyndicationModule = __decorate([
    (0, common_1.Module)({
        imports: [prisma_module_1.PrismaModule],
        providers: [syndication_service_1.SyndicationService, newsletter_service_1.NewsletterService],
        controllers: [syndication_controller_1.SyndicationController],
        exports: [syndication_service_1.SyndicationService, newsletter_service_1.NewsletterService],
    })
], SyndicationModule);
//# sourceMappingURL=syndication.module.js.map