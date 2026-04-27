import { UserService } from './user.service';
export declare class UserController {
    private readonly userService;
    constructor(userService: UserService);
    getProfile(userId: string): Promise<import("./user.entity").User>;
    updateProfile(userId: string, data: {
        username?: string;
        avatar?: string;
        email?: string;
        defaultAddress?: string;
        addressDetail?: string;
    }): Promise<import("./user.entity").User>;
    getVersion(): {
        version: string;
        buildDate: string;
        latestVersion: string;
        updateAvailable: boolean;
    };
    getCareTips(): {
        id: string;
        title: string;
        icon: string;
        content: string;
    }[];
    initMockData(): Promise<{
        message: string;
        userId: string;
    }>;
}
