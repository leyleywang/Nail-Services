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
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AfterSalesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const after_sales_entity_1 = require("./after-sales.entity");
let AfterSalesService = class AfterSalesService {
    constructor(afterSalesRepository) {
        this.afterSalesRepository = afterSalesRepository;
    }
    async create(dto, userId) {
        const afterSales = this.afterSalesRepository.create({
            ...dto,
            userId,
        });
        return this.afterSalesRepository.save(afterSales);
    }
    async findByUser(userId) {
        return this.afterSalesRepository.find({
            where: { userId },
            order: { createdAt: 'DESC' },
        });
    }
    async findOne(id) {
        const afterSales = await this.afterSalesRepository.findOne({ where: { id } });
        if (!afterSales) {
            throw new common_1.NotFoundException('AfterSales request not found');
        }
        return afterSales;
    }
    async updateStatus(id, status) {
        const afterSales = await this.findOne(id);
        afterSales.status = status;
        return this.afterSalesRepository.save(afterSales);
    }
    async scheduleRepair(id, date, time) {
        const afterSales = await this.findOne(id);
        afterSales.appointmentDate = date;
        afterSales.appointmentTime = time;
        afterSales.status = 'confirmed';
        return this.afterSalesRepository.save(afterSales);
    }
    getGuaranteeInfo() {
        return {
            warrantyPeriod: 7,
            warrantyUnit: '天',
            coveredIssues: [
                { type: 'peeling', name: '美甲脱落', description: '美甲边缘或整体脱落' },
                { type: 'uneven_color', name: '颜色不均', description: '颜色涂抹不均匀，出现色块' },
                { type: 'broken', name: '美甲断裂', description: '光疗胶或甲片断裂' },
                { type: 'other', name: '其他问题', description: '其他质量问题' },
            ],
            warrantyProcess: [
                { step: 1, title: '提交申请', description: '在7天内提交售后申请，上传问题照片' },
                { step: 2, title: '审核确认', description: '美甲师确认问题，安排补做时间' },
                { step: 3, title: '上门补做', description: '美甲师免费上门重新做美甲' },
                { step: 4, title: '完成服务', description: '补做完成，7天质保重新计算' },
            ],
        };
    }
};
exports.AfterSalesService = AfterSalesService;
exports.AfterSalesService = AfterSalesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(after_sales_entity_1.AfterSales)),
    __metadata("design:paramtypes", [typeof (_a = typeof typeorm_2.Repository !== "undefined" && typeorm_2.Repository) === "function" ? _a : Object])
], AfterSalesService);
//# sourceMappingURL=after-sales.service.js.map