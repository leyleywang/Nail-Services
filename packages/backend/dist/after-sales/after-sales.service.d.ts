import { Repository } from 'typeorm';
import { AfterSales, AfterSalesStatus, AfterSalesType } from './after-sales.entity';
import { CreateAfterSalesDto } from './dto/create-after-sales.dto';
export declare class AfterSalesService {
    private afterSalesRepository;
    constructor(afterSalesRepository: Repository<AfterSales>);
    create(dto: CreateAfterSalesDto, userId: string): Promise<AfterSales>;
    findByUser(userId: string): Promise<AfterSales[]>;
    findOne(id: string): Promise<AfterSales>;
    updateStatus(id: string, status: AfterSalesStatus): Promise<AfterSales>;
    scheduleRepair(id: string, date: string, time: string): Promise<AfterSales>;
    getGuaranteeInfo(): {
        warrantyPeriod: number;
        warrantyUnit: string;
        coveredIssues: {
            type: AfterSalesType;
            name: string;
            description: string;
        }[];
        warrantyProcess: {
            step: number;
            title: string;
            description: string;
        }[];
    };
}
