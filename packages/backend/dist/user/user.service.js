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
exports.UserService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const user_entity_1 = require("./user.entity");
let UserService = class UserService {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }
    async findOrCreate(phone) {
        let user = await this.userRepository.findOne({ where: { phone } });
        if (!user) {
            user = this.userRepository.create({
                phone,
                username: `用户${phone.slice(-4)}`,
                avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=default%20female%20user%20avatar%20profile%20icon&image_size=square',
            });
            user = await this.userRepository.save(user);
        }
        return user;
    }
    async findById(id) {
        return this.userRepository.findOne({ where: { id } });
    }
    async updateProfile(id, data) {
        await this.userRepository.update(id, data);
        return this.userRepository.findOne({ where: { id } });
    }
    async createMockData() {
        const user = this.userRepository.create({
            phone: '13800138000',
            username: '美甲爱好者',
            avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20young%20female%20user%20avatar%20smiling&image_size=square',
            email: 'nail@example.com',
            defaultAddress: '北京市朝阳区建国路88号',
            addressDetail: 'A座1201室',
        });
        return this.userRepository.save(user);
    }
};
exports.UserService = UserService;
exports.UserService = UserService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeof (_a = typeof typeorm_2.Repository !== "undefined" && typeorm_2.Repository) === "function" ? _a : Object])
], UserService);
//# sourceMappingURL=user.service.js.map