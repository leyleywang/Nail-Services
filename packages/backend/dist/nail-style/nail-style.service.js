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
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", { value: true });
exports.NailStyleService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const nail_style_entity_1 = require("./nail-style.entity");
const nail_color_entity_1 = require("./nail-color.entity");
const nail_accessory_entity_1 = require("./nail-accessory.entity");
let NailStyleService = class NailStyleService {
    constructor(nailStyleRepository, nailColorRepository, nailAccessoryRepository) {
        this.nailStyleRepository = nailStyleRepository;
        this.nailColorRepository = nailColorRepository;
        this.nailAccessoryRepository = nailAccessoryRepository;
    }
    async findAll(category) {
        const query = this.nailStyleRepository.createQueryBuilder('style');
        if (category) {
            query.where('style.category = :category', { category });
        }
        query.orderBy('style.isPopular', 'DESC').addOrderBy('style.isNew', 'DESC');
        return query.getMany();
    }
    async findOne(id) {
        return this.nailStyleRepository.findOne({ where: { id } });
    }
    async getPopularStyles() {
        return this.nailStyleRepository.find({
            where: { isPopular: true },
            order: { id: 'DESC' },
            take: 10,
        });
    }
    async getNewStyles() {
        return this.nailStyleRepository.find({
            where: { isNew: true },
            order: { id: 'DESC' },
            take: 10,
        });
    }
    async getColors() {
        return this.nailColorRepository.find({
            order: { isPopular: 'DESC' },
        });
    }
    async getAccessories() {
        return this.nailAccessoryRepository.find();
    }
    async createMockData() {
        const styles = [
            { name: '星空银河', imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=galaxy%20starry%20sky%20nail%20art%20purple%20blue%20gradient&image_size=square', category: 'niche', price: 268, duration: 90, description: '梦幻星空渐变，点缀银箔碎钻', tags: ['渐变', '星空', '碎钻'], isPopular: true, isNew: false },
            { name: '霓虹波点', imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=neon%20polka%20dot%20nail%20art%20pop%20art%20style&image_size=square', category: 'niche', price: 238, duration: 75, description: '荧光波普风，大胆撞色', tags: ['波普', '撞色', '荧光'], isPopular: true, isNew: true },
            { name: '敦煌飞天', imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=chinese%20dunhuang%20flying%20apsaras%20nail%20art%20gold%20red&image_size=square', category: 'ancient', price: 328, duration: 120, description: '敦煌壁画风格，金线勾勒飞天', tags: ['古风', '敦煌', '金线'], isPopular: false, isNew: false },
            { name: '青花瓷', imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=chinese%20blue%20and%20white%20porcelain%20nail%20art%20traditional&image_size=square', category: 'ancient', price: 298, duration: 100, description: '经典青花纹样，东方韵味', tags: ['古风', '青花', '优雅'], isPopular: true, isNew: false },
            { name: '极简裸色', imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=minimalist%20nude%20color%20nail%20art%20clean%20simple&image_size=square', category: 'minimal', price: 168, duration: 60, description: '气质裸色，百搭款', tags: ['简约', '裸色', '百搭'], isPopular: true, isNew: false },
            { name: '哑光法式', imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=matte%20french%20tip%20nail%20art%20elegant%20minimalist&image_size=square', category: 'minimal', price: 198, duration: 70, description: '高级哑光感法式', tags: ['法式', '哑光', '高级'], isPopular: false, isNew: true },
            { name: '赛博朋克', imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cyberpunk%20style%20nail%20art%20neon%20glow%20futuristic&image_size=square', category: 'niche', price: 358, duration: 110, description: '未来科技感，夜光效果', tags: ['赛博', '夜光', '未来'], isPopular: false, isNew: true },
            { name: '水墨山水', imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=chinese%20ink%20wash%20painting%20landscape%20nail%20art&image_size=square', category: 'ancient', price: 318, duration: 115, description: '水墨晕染，意境深远', tags: ['古风', '水墨', '意境'], isPopular: false, isNew: false },
        ];
        for (const style of styles) {
            const s = this.nailStyleRepository.create(style);
            await this.nailStyleRepository.save(s);
        }
        const colors = [
            { name: '奶茶裸', hex: '#D4C4B0', category: '裸色', isPopular: true },
            { name: '蜜桃粉', hex: '#FFB5C5', category: '粉色', isPopular: true },
            { name: '正红色', hex: '#E63946', category: '红色', isPopular: true },
            { name: '雾霾蓝', hex: '#6B8E9F', category: '蓝色', isPopular: true },
            { name: '香芋紫', hex: '#9B7BB6', category: '紫色', isPopular: false },
            { name: '抹茶绿', hex: '#7BA05B', category: '绿色', isPopular: false },
            { name: '焦糖棕', hex: '#A67B5B', category: '棕色', isPopular: true },
            { name: '经典黑', hex: '#1A1A1A', category: '黑色', isPopular: false },
            { name: '奶白色', hex: '#F5F5DC', category: '白色', isPopular: false },
            { name: '柠檬黄', hex: '#FFE066', category: '黄色', isPopular: false },
        ];
        for (const color of colors) {
            const c = this.nailColorRepository.create(color);
            await this.nailColorRepository.save(c);
        }
        const accessories = [
            { name: '小碎钻', imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=small%20crystal%20rhinestones%20for%20nail%20art%20close%20up&image_size=square', price: 28, description: '闪亮小钻，单颗价格', category: '钻饰' },
            { name: '金箔纸', imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=gold%20foil%20leaf%20for%20nail%20art%20luxury&image_size=square', price: 38, description: '奢华金箔，整指贴', category: '箔纸' },
            { name: '珍珠', imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=white%20pearls%20for%20nail%20decoration%20elegant&image_size=square', price: 18, description: '优雅珍珠，单颗', category: '珍珠' },
            { name: '银丝线', imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=silver%20thread%20line%20for%20nail%20art%20detail&image_size=square', price: 15, description: '纤细银线，装饰用', category: '线条' },
            { name: '蝴蝶结', imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20bow%20knot%20charm%20for%20nail%20art&image_size=square', price: 25, description: '立体蝴蝶结', category: '立体' },
            { name: '月亮贴纸', imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=crescent%20moon%20nail%20sticker%20art&image_size=square', price: 10, description: '星月系列贴纸', category: '贴纸' },
        ];
        for (const accessory of accessories) {
            const a = this.nailAccessoryRepository.create(accessory);
            await this.nailAccessoryRepository.save(a);
        }
    }
};
exports.NailStyleService = NailStyleService;
exports.NailStyleService = NailStyleService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(nail_style_entity_1.NailStyle)),
    __param(1, (0, typeorm_1.InjectRepository)(nail_color_entity_1.NailColor)),
    __param(2, (0, typeorm_1.InjectRepository)(nail_accessory_entity_1.NailAccessory)),
    __metadata("design:paramtypes", [typeof (_a = typeof typeorm_2.Repository !== "undefined" && typeorm_2.Repository) === "function" ? _a : Object, typeof (_b = typeof typeorm_2.Repository !== "undefined" && typeorm_2.Repository) === "function" ? _b : Object, typeof (_c = typeof typeorm_2.Repository !== "undefined" && typeorm_2.Repository) === "function" ? _c : Object])
], NailStyleService);
//# sourceMappingURL=nail-style.service.js.map