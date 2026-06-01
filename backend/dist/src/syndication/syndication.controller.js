"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SyndicationController = void 0;
const common_1 = require("@nestjs/common");
const syndication_service_1 = require("./syndication.service");
let SyndicationController = class SyndicationController {
    syndicationService;
    constructor(syndicationService) {
        this.syndicationService = syndicationService;
    }
    async getRss(res) {
        const feed = await this.syndicationService.generateRssFeed();
        return res.send(feed.rss2());
    }
    async getAtom(res) {
        const feed = await this.syndicationService.generateRssFeed();
        return res.send(feed.atom1());
    }
    async getSitemap(res) {
        const sitemap = await this.syndicationService.generateSitemap();
        return res.send(sitemap);
    }
};
exports.SyndicationController = SyndicationController;
__decorate([
    (0, common_1.Get)('rss'),
    (0, common_1.Header)('Content-Type', 'application/xml'),
    __param(0, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SyndicationController.prototype, "getRss", null);
__decorate([
    (0, common_1.Get)('atom'),
    (0, common_1.Header)('Content-Type', 'application/xml'),
    __param(0, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SyndicationController.prototype, "getAtom", null);
__decorate([
    (0, common_1.Get)('sitemap.xml'),
    (0, common_1.Header)('Content-Type', 'application/xml'),
    __param(0, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SyndicationController.prototype, "getSitemap", null);
exports.SyndicationController = SyndicationController = __decorate([
    (0, common_1.Controller)('feeds'),
    __metadata("design:paramtypes", [syndication_service_1.SyndicationService])
], SyndicationController);
//# sourceMappingURL=syndication.controller.js.map