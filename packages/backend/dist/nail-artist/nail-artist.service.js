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
exports.NailArtistService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const nail_artist_entity_1 = require("./nail-artist.entity");
const portfolio_entity_1 = require("./portfolio.entity");
const review_entity_1 = require("./review.entity");
let NailArtistService = class NailArtistService {
    constructor(nailArtistRepository, portfolioRepository, reviewRepository) {
        this.nailArtistRepository = nailArtistRepository;
        this.portfolioRepository = portfolioRepository;
        this.reviewRepository = reviewRepository;
    }
    async findAll(style, maxDistance) {
        const query = this.nailArtistRepository
            .createQueryBuilder('nailArtist')
            .leftJoinAndSelect('nailArtist.portfolios', 'portfolios')
            .leftJoinAndSelect('nailArtist.reviews', 'reviews')
            .orderBy('nailArtist.distance', 'ASC');
        if (style) {
            query.andWhere(':style = ANY(nailArtist.specialties)', { style });
        }
        if (maxDistance) {
            query.andWhere('nailArtist.distance <= :maxDistance', { maxDistance });
        }
        return query.getMany();
    }
    async findOne(id) {
        return this.nailArtistRepository.findOne({
            where: { id },
            relations: ['portfolios', 'reviews'],
        });
    }
    async getPortfolios(artistId) {
        return this.portfolioRepository.find({
            where: { nailArtistId: artistId },
        });
    }
    async getReviews(artistId) {
        return this.reviewRepository.find({
            where: { nailArtistId: artistId },
            order: { createdAt: 'DESC' },
        });
    }
    async createMockData() {
        const mockArtists = [
            {
                name: '小美',
                avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20female%20nail%20artist%20portrait%20friendly%20smile&image_size=square',
                specialties: ['niche', 'ancient'],
                experience: 5,
                rating: 5,
                reviewCount: 128,
                price: 298,
                distance: 1.2,
                status: 'available',
                description: '专注于小众创意美甲，擅长古风和特色款式设计',
                availableTimeSlots: ['09:00', '10:00', '14:00', '15:00', '16:00'],
            },
            {
                name: '阿琳',
                avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=young%20professional%20nail%20technician%20creative%20look&image_size=square',
                specialties: ['minimal', 'niche'],
                experience: 3,
                rating: 4,
                reviewCount: 86,
                price: 198,
                distance: 2.5,
                status: 'available',
                description: '简约风格专家，追求极致干净的美甲效果',
                availableTimeSlots: ['10:00', '11:00', '14:00', '15:00'],
            },
            {
                name: '娜娜',
                avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=experienced%20nail%20artist%20elegant%20portrait&image_size=square',
                specialties: ['ancient', 'niche', 'minimal'],
                experience: 8,
                rating: 5,
                reviewCount: 256,
                price: 398,
                distance: 3.1,
                status: 'busy',
                description: '全能美甲师，10年经验，擅长各类高端定制',
                availableTimeSlots: ['11:00', '15:00', '16:00'],
            },
            {
                name: '小晴',
                avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cheerful%20female%20nail%20artist%20portrait&image_size=square',
                specialties: ['niche'],
                experience: 2,
                rating: 4,
                reviewCount: 45,
                price: 158,
                distance: 0.8,
                status: 'available',
                description: '新锐美甲师，创意无限，性价比超高',
                availableTimeSlots: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'],
            },
        ];
        const savedArtists = [];
        for (const artistData of mockArtists) {
            const artist = this.nailArtistRepository.create(artistData);
            const saved = await this.nailArtistRepository.save(artist);
            const portfolios = this.createMockPortfolios(saved.id);
            for (const portfolio of portfolios) {
                const p = this.portfolioRepository.create(portfolio);
                await this.portfolioRepository.save(p);
            }
            const reviews = this.createMockReviews(saved.id);
            for (const review of reviews) {
                const r = this.reviewRepository.create(review);
                await this.reviewRepository.save(r);
            }
            savedArtists.push(saved);
        }
        return savedArtists;
    }
    createMockPortfolios(artistId) {
        return [
            {
                title: '星空渐变',
                imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=beautiful%20starry%20sky%20gradient%20nail%20art%20design&image_size=square',
                description: '蓝紫色渐变搭配星星装饰，梦幻感十足',
                styleType: 'niche',
                nailArtistId: artistId,
            },
            {
                title: '古风牡丹',
                imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=chinese%20ancient%20style%20peony%20flower%20nail%20art&image_size=square',
                description: '传统工笔牡丹，优雅大方',
                styleType: 'ancient',
                nailArtistId: artistId,
            },
            {
                title: '极简法式',
                imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=minimalist%20french%20tip%20nail%20design%20elegant&image_size=square',
                description: '经典法式，简约不简单',
                styleType: 'minimal',
                nailArtistId: artistId,
            },
        ];
    }
    createMockReviews(artistId) {
        return [
            {
                rating: 5,
                comment: '美甲师非常专业，款式做得很漂亮，服务也很周到！',
                userName: '小红',
                userAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20female%20user%20avatar%20icon&image_size=square',
                nailStyle: '星空渐变',
                nailArtistId: artistId,
            },
            {
                rating: 4,
                comment: '效果还不错，就是等待时间有点长。',
                userName: '阿华',
                userAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=friendly%20female%20profile%20picture&image_size=square',
                nailStyle: '古风牡丹',
                nailArtistId: artistId,
            },
        ];
    }
};
exports.NailArtistService = NailArtistService;
exports.NailArtistService = NailArtistService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(nail_artist_entity_1.NailArtist)),
    __param(1, (0, typeorm_1.InjectRepository)(portfolio_entity_1.Portfolio)),
    __param(2, (0, typeorm_1.InjectRepository)(review_entity_1.Review)),
    __metadata("design:paramtypes", [typeof (_a = typeof typeorm_2.Repository !== "undefined" && typeorm_2.Repository) === "function" ? _a : Object, typeof (_b = typeof typeorm_2.Repository !== "undefined" && typeorm_2.Repository) === "function" ? _b : Object, typeof (_c = typeof typeorm_2.Repository !== "undefined" && typeorm_2.Repository) === "function" ? _c : Object])
], NailArtistService);
//# sourceMappingURL=nail-artist.service.js.map