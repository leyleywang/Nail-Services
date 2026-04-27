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
exports.AfterSalesController = void 0;
const common_1 = require("@nestjs/common");
const after_sales_service_1 = require("./after-sales.service");
const create_after_sales_dto_1 = require("./dto/create-after-sales.dto");
let AfterSalesController = class AfterSalesController {
    constructor(afterSalesService) {
        this.afterSalesService = afterSalesService;
    }
    create(dto, userId = 'user-001') {
        return this.afterSalesService.create(dto, userId);
    }
    findByUser(userId = 'user-001') {
        return this.afterSalesService.findByUser(userId);
    }
    getGuaranteeInfo() {
        return this.afterSalesService.getGuaranteeInfo();
    }
    findOne(id) {
        return this.afterSalesService.findOne(id);
    }
    updateStatus(id, status) {
        return this.afterSalesService.updateStatus(id, status);
    }
    scheduleRepair(id, appointmentDate, appointmentTime) {
        return this.afterSalesService.scheduleRepair(id, appointmentDate, appointmentTime);
    }
};
exports.AfterSalesController = AfterSalesController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Query)('userId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_after_sales_dto_1.CreateAfterSalesDto, String]),
    __metadata("design:returntype", void 0)
], AfterSalesController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('userId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AfterSalesController.prototype, "findByUser", null);
__decorate([
    (0, common_1.Get)('guarantee-info'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AfterSalesController.prototype, "getGuaranteeInfo", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AfterSalesController.prototype, "findOne", null);
__decorate([
    (0, common_1.Put)(':id/status'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)('status')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], AfterSalesController.prototype, "updateStatus", null);
__decorate([
    (0, common_1.Put)(':id/schedule'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)('appointmentDate')),
    __param(2, (0, common_1.Body)('appointmentTime')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", void 0)
], AfterSalesController.prototype, "scheduleRepair", null);
exports.AfterSalesController = AfterSalesController = __decorate([
    (0, common_1.Controller)('after-sales'),
    __metadata("design:paramtypes", [after_sales_service_1.AfterSalesService])
], AfterSalesController);
//# sourceMappingURL=after-sales.controller.js.map