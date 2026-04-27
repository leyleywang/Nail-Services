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
exports.NailArtistController = void 0;
const common_1 = require("@nestjs/common");
const nail_artist_service_1 = require("./nail-artist.service");
let NailArtistController = class NailArtistController {
    constructor(nailArtistService) {
        this.nailArtistService = nailArtistService;
    }
    findAll(style, maxDistance) {
        return this.nailArtistService.findAll(style, maxDistance);
    }
    findOne(id) {
        return this.nailArtistService.findOne(id);
    }
    getPortfolios(id) {
        return this.nailArtistService.getPortfolios(id);
    }
    getReviews(id) {
        return this.nailArtistService.getReviews(id);
    }
    initMockData() {
        return this.nailArtistService.createMockData();
    }
};
exports.NailArtistController = NailArtistController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('style')),
    __param(1, (0, common_1.Query)('maxDistance')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Number]),
    __metadata("design:returntype", Promise)
], NailArtistController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], NailArtistController.prototype, "findOne", null);
__decorate([
    (0, common_1.Get)(':id/portfolios'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], NailArtistController.prototype, "getPortfolios", null);
__decorate([
    (0, common_1.Get)(':id/reviews'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], NailArtistController.prototype, "getReviews", null);
__decorate([
    (0, common_1.Post)('init-mock'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], NailArtistController.prototype, "initMockData", null);
exports.NailArtistController = NailArtistController = __decorate([
    (0, common_1.Controller)('nail-artists'),
    __metadata("design:paramtypes", [nail_artist_service_1.NailArtistService])
], NailArtistController);
//# sourceMappingURL=nail-artist.controller.js.map