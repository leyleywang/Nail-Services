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
exports.UserController = void 0;
const common_1 = require("@nestjs/common");
const user_service_1 = require("./user.service");
let UserController = class UserController {
    constructor(userService) {
        this.userService = userService;
    }
    getProfile(userId) {
        return this.userService.findById(userId);
    }
    updateProfile(userId, data) {
        return this.userService.updateProfile(userId, data);
    }
    getVersion() {
        return {
            version: '1.0.0',
            buildDate: '2026-04-27',
            latestVersion: '1.0.0',
            updateAvailable: false,
        };
    }
    getCareTips() {
        return [
            {
                id: '1',
                title: '保持甲面干燥',
                icon: '💧',
                content: '做完美甲后24小时内避免长时间接触水，做家务时建议戴手套。',
            },
            {
                id: '2',
                title: '避免硬物碰撞',
                icon: '💅',
                content: '不要用指甲去开易拉罐、抠硬物，这样会导致美甲脱落或断裂。',
            },
            {
                id: '3',
                title: '定期涂营养油',
                icon: '✨',
                content: '每天在指甲边缘涂抹指缘油，能够滋养甲床，延长美甲保持时间。',
            },
            {
                id: '4',
                title: '正确卸除',
                icon: '🧴',
                content: '不要自行抠掉美甲，建议到店或使用专业卸甲产品，避免损伤真甲。',
            },
            {
                id: '5',
                title: '注意防晒',
                icon: '☀️',
                content: '部分光疗胶在强光下可能会轻微变色，注意做好手部防晒。',
            },
        ];
    }
    async initMockData() {
        const user = await this.userService.createMockData();
        return { message: 'Mock user created', userId: user.id };
    }
};
exports.UserController = UserController;
__decorate([
    (0, common_1.Get)('profile'),
    __param(0, (0, common_1.Query)('userId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], UserController.prototype, "getProfile", null);
__decorate([
    (0, common_1.Put)('profile'),
    __param(0, (0, common_1.Query)('userId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], UserController.prototype, "updateProfile", null);
__decorate([
    (0, common_1.Get)('version'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], UserController.prototype, "getVersion", null);
__decorate([
    (0, common_1.Get)('care-tips'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], UserController.prototype, "getCareTips", null);
__decorate([
    (0, common_1.Post)('init-mock'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], UserController.prototype, "initMockData", null);
exports.UserController = UserController = __decorate([
    (0, common_1.Controller)('users'),
    __metadata("design:paramtypes", [user_service_1.UserService])
], UserController);
//# sourceMappingURL=user.controller.js.map