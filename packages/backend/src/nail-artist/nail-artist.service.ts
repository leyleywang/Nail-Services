import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NailArtist, NailStyleType } from './nail-artist.entity';
import { Portfolio } from './portfolio.entity';
import { Review } from './review.entity';

@Injectable()
export class NailArtistService {
  constructor(
    @InjectRepository(NailArtist)
    private nailArtistRepository: Repository<NailArtist>,
    @InjectRepository(Portfolio)
    private portfolioRepository: Repository<Portfolio>,
    @InjectRepository(Review)
    private reviewRepository: Repository<Review>,
  ) {}

  async findAll(
    style?: NailStyleType,
    maxDistance?: number,
  ): Promise<NailArtist[]> {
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

  async findOne(id: string): Promise<NailArtist> {
    return this.nailArtistRepository.findOne({
      where: { id },
      relations: ['portfolios', 'reviews'],
    });
  }

  async getPortfolios(artistId: string): Promise<Portfolio[]> {
    return this.portfolioRepository.find({
      where: { nailArtistId: artistId },
    });
  }

  async getReviews(artistId: string): Promise<Review[]> {
    return this.reviewRepository.find({
      where: { nailArtistId: artistId },
      order: { createdAt: 'DESC' },
    });
  }

  async createMockData(): Promise<NailArtist[]> {
    const mockArtists: Partial<NailArtist>[] = [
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

  private createMockPortfolios(artistId: string): Partial<Portfolio>[] {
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

  private createMockReviews(artistId: string): Partial<Review>[] {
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
}
