import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AfterSales, AfterSalesStatus, AfterSalesType } from './after-sales.entity';
import { CreateAfterSalesDto } from './dto/create-after-sales.dto';

@Injectable()
export class AfterSalesService {
  constructor(
    @InjectRepository(AfterSales)
    private afterSalesRepository: Repository<AfterSales>,
  ) {}

  async create(dto: CreateAfterSalesDto, userId: string): Promise<AfterSales> {
    const afterSales = this.afterSalesRepository.create({
      ...dto,
      userId,
    });
    return this.afterSalesRepository.save(afterSales);
  }

  async findByUser(userId: string): Promise<AfterSales[]> {
    return this.afterSalesRepository.find({
      where: { userId },
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string): Promise<AfterSales> {
    const afterSales = await this.afterSalesRepository.findOne({ where: { id } });
    if (!afterSales) {
      throw new NotFoundException('AfterSales request not found');
    }
    return afterSales;
  }

  async updateStatus(id: string, status: AfterSalesStatus): Promise<AfterSales> {
    const afterSales = await this.findOne(id);
    afterSales.status = status;
    return this.afterSalesRepository.save(afterSales);
  }

  async scheduleRepair(id: string, date: string, time: string): Promise<AfterSales> {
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
        { type: 'peeling' as AfterSalesType, name: '美甲脱落', description: '美甲边缘或整体脱落' },
        { type: 'uneven_color' as AfterSalesType, name: '颜色不均', description: '颜色涂抹不均匀，出现色块' },
        { type: 'broken' as AfterSalesType, name: '美甲断裂', description: '光疗胶或甲片断裂' },
        { type: 'other' as AfterSalesType, name: '其他问题', description: '其他质量问题' },
      ],
      warrantyProcess: [
        { step: 1, title: '提交申请', description: '在7天内提交售后申请，上传问题照片' },
        { step: 2, title: '审核确认', description: '美甲师确认问题，安排补做时间' },
        { step: 3, title: '上门补做', description: '美甲师免费上门重新做美甲' },
        { step: 4, title: '完成服务', description: '补做完成，7天质保重新计算' },
      ],
    };
  }
}
