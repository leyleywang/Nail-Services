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
exports.BookingService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const booking_entity_1 = require("./booking.entity");
let BookingService = class BookingService {
    constructor(bookingRepository) {
        this.bookingRepository = bookingRepository;
    }
    async create(dto, userId) {
        const appointmentDateTime = new Date(`${dto.appointmentDate}T${dto.appointmentTime}`);
        const now = new Date();
        const hoursDiff = (appointmentDateTime.getTime() - now.getTime()) / (1000 * 60 * 60);
        const booking = this.bookingRepository.create({
            ...dto,
            userId,
            canModify: hoursDiff > 12,
        });
        return this.bookingRepository.save(booking);
    }
    async findByUser(userId) {
        return this.bookingRepository.find({
            where: { userId },
            order: { createdAt: 'DESC' },
        });
    }
    async findOne(id) {
        const booking = await this.bookingRepository.findOne({ where: { id } });
        if (!booking) {
            throw new common_1.NotFoundException('Booking not found');
        }
        return booking;
    }
    async updateStatus(id, status) {
        const booking = await this.findOne(id);
        booking.status = status;
        return this.bookingRepository.save(booking);
    }
    async modifyTime(id, newDate, newTime) {
        const booking = await this.findOne(id);
        if (!booking.canModify) {
            throw new common_1.BadRequestException('Cannot modify booking within 12 hours of appointment');
        }
        const appointmentDateTime = new Date(`${newDate}T${newTime}`);
        const now = new Date();
        const hoursDiff = (appointmentDateTime.getTime() - now.getTime()) / (1000 * 60 * 60);
        booking.appointmentDate = newDate;
        booking.appointmentTime = newTime;
        booking.canModify = hoursDiff > 12;
        return this.bookingRepository.save(booking);
    }
    async cancel(id) {
        return this.updateStatus(id, 'cancelled');
    }
};
exports.BookingService = BookingService;
exports.BookingService = BookingService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(booking_entity_1.Booking)),
    __metadata("design:paramtypes", [typeof (_a = typeof typeorm_2.Repository !== "undefined" && typeorm_2.Repository) === "function" ? _a : Object])
], BookingService);
//# sourceMappingURL=booking.service.js.map