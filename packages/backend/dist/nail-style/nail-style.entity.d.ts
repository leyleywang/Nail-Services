export type StyleCategory = 'niche' | 'ancient' | 'minimal';
export declare class NailStyle {
    id: string;
    name: string;
    imageUrl: string;
    category: StyleCategory;
    price: number;
    duration: number;
    description: string;
    tags: string[];
    isPopular: boolean;
    isNew: boolean;
}
