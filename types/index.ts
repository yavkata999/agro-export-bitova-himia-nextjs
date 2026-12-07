/** One entry in data/products.json. */
export interface Product {
    id: string;
    slug: string;
    name: string;
    /** Must match a `name` in data/categories.json. */
    category: string;
    /** Shown on the product page. Supports **bold**, "- " bullet lists and blank-line paragraphs. */
    description: string;
    imageUrl: string;

    seoTitle?: string;
    seoDescription?: string;
    /** Shown on product cards and under the product title. */
    shortDescription?: string;
    brand?: string;
    keyBenefits?: string[];
    features?: string[];
    usageInstructions?: string;
    safetyDataSheetUrl?: string;

    price?: string;
    priceNote?: string;
    priceNoteExtra?: string;

    /** Set to true to show this product in "Популярни продукти" on the home page. */
    featured?: boolean;

    // Kept in the data for reference; not shown on the site.
    marketingDescription?: string;
    targetClients?: string[];
    metaKeywords?: string[];
}

/** The small slice of a product that a card in a grid needs. */
export type ProductSummary = Pick<Product, 'id' | 'slug' | 'name' | 'category' | 'imageUrl'> & {
    summary: string;
};

/** One entry in data/categories.json. The order of the file is the order on the site. */
export interface Category {
    name: string;
    /** URL of the brand page: /brands/<slug> (lowercase latin, numbers, dashes). */
    slug: string;
    /** One or two sentences, shown on the catalog and the brand page. */
    description: string;
    seoTitle?: string;
    seoDescription?: string;
    /** Longer text for the brand page (same formatting as product descriptions). 150-300 words helps Google. */
    intro?: string;
}

export interface CategoryWithProducts extends Category {
    products: ProductSummary[];
}
