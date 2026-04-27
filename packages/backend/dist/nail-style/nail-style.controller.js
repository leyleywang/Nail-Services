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
exports.NailStyleController = void 0;
const common_1 = require("@nestjs/common");
const nail_style_service_1 = require("./nail-style.service");
let NailStyleController = class NailStyleController {
    constructor(nailStyleService) {
        this.nailStyleService = nailStyleService;
    }
    findAll(category) {
        return this.nailStyleService.findAll(category);
    }
    getPopularStyles() {
        return this.nailStyleService.getPopularStyles();
    }
    getNewStyles() {
        return this.nailStyleService.getNewStyles();
    }
    getColors() {
        return this.nailStyleService.getColors();
    }
    getAccessories() {
        return this.nailStyleService.getAccessories();
    }
    findOne(id) {
        return this.nailStyleService.findOne(id);
    }
    async initMockData() {
        await this.nailStyleService.createMockData();
        return { message: 'Mock data created successfully' };
    }
};
exports.NailStyleController = NailStyleController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('category')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], NailStyleController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('popular'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], NailStyleController.prototype, "getPopularStyles", null);
__decorate([
    (0, common_1.Get)('new'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], NailStyleController.prototype, "getNewStyles", null);
__decorate([
    (0, common_1.Get)('colors'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], NailStyleController.prototype, "getColors", null);
__decorate([
    (0, common_1.Get)('accessories'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], NailStyleController.prototype, "getAccessories", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], NailStyleController.prototype, "findOne", null);
__decorate([
    (0, common_1.Post)('init-mock'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], NailStyleController.prototype, "initMockData", null);
exports.NailStyleController = NailStyleController = __decorate([
    (0, common_1.Controller)('nail-styles'),
    __metadata("design:paramtypes", [nail_style_service_1.NailStyleService])
], NailStyleController);
//# sourceMappingURL=nail-style.controller.js.map