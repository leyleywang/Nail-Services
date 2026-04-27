import { Controller, Get, Put, Post, Body, Query } from '@nestjs/common';
import { UserService } from './user.service';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('profile')
  getProfile(@Query('userId') userId: string) {
    return this.userService.findById(userId);
  }

  @Put('profile')
  updateProfile(
    @Query('userId') userId: string,
    @Body() data: { username?: string; avatar?: string; email?: string; defaultAddress?: string; addressDetail?: string },
  ) {
    return this.userService.updateProfile(userId, data);
  }

  @Get('version')
  getVersion() {
    return {
      version: '1.0.0',
      buildDate: '2026-04-27',
      latestVersion: '1.0.0',
      updateAvailable: false,
    };
  }

  @Get('care-tips')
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

  @Post('init-mock')
  async initMockData() {
    const user = await this.userService.createMockData();
    return { message: 'Mock user created', userId: user.id };
  }
}
