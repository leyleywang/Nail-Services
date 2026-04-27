import { AfterSalesService } from './after-sales.service';
import { CreateAfterSalesDto } from './dto/create-after-sales.dto';
import { AfterSalesStatus } from './after-sales.entity';
export declare class AfterSalesController {
    private readonly afterSalesService;
    constructor(afterSalesService: AfterSalesService);
    create(dto: CreateAfterSalesDto, userId?: string): Promise<import("./after-sales.entity").AfterSales>;
    findByUser(userId?: string): Promise<import("./after-sales.entity").AfterSales[]>;
    getGuaranteeInfo(): {
        warrantyPeriod: number;
        warrantyUnit: string;
        coveredIssues: {
            type: import("./after-sales.entity").AfterSalesType;
            name: string;
            description: string;
        }[];
        warrantyProcess: {
            step: number;
            title: string;
            description: string;
        }[];
    };
    findOne(id: string): Promise<import("./after-sales.entity").AfterSales>;
    updateStatus(id: string, status: AfterSalesStatus): Promise<import("./after-sales.entity").AfterSales>;
    scheduleRepair(id: string, appointmentDate: string, appointmentTime: string): Promise<import("./after-sales.entity").AfterSales>;
}
