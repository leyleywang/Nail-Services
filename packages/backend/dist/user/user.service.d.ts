import { Repository } from 'typeorm';
import { User } from './user.entity';
export declare class UserService {
    private userRepository;
    constructor(userRepository: Repository<User>);
    findOrCreate(phone: string): Promise<User>;
    findById(id: string): Promise<User>;
    updateProfile(id: string, data: Partial<User>): Promise<User>;
    createMockData(): Promise<User>;
}
