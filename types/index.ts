export interface Product {
    id: string;
    slug: string;
    name: string;
    category: string;
    description: string;
    imageUrl: string;

    seoTitle?: string;
    seoDescription?: string;
    price?: string;
    priceNote?: string;
    priceNoteExtra?: string;
    shortDescription?: string;
    marketingDescription?: string;
    features?: string[];
    keyBenefits?: string[];
    usageInstructions?: string;
    targetClients?: string[];
    brand?: string;
    metaKeywords?: string[];

    safetyDataSheetUrl?: string;
}

export interface DataStore {
    products: Product[];
    categories: string[];
}