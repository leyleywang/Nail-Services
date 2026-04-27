import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  async findOrCreate(phone: string): Promise<User> {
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

  async findById(id: string): Promise<User> {
    return this.userRepository.findOne({ where: { id } });
  }

  async updateProfile(id: string, data: Partial<User>): Promise<User> {
    await this.userRepository.update(id, data);
    return this.userRepository.findOne({ where: { id } });
  }

  async createMockData(): Promise<User> {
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
}
