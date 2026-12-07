import productsData from '@/data/products.json';
import categoriesData from '@/data/categories.json';
import type { Category, CategoryWithProducts, Product, ProductSummary } from '@/types';

const products = productsData as Product[];
const categories = categoriesData as Category[];

export const getAllProducts = (): Product[] => products;

export const getProductBySlug = (slug: string): Product | undefined =>
    products.find((p) => p.slug === slug);

/** Categories in the order they appear in data/categories.json. */
export const getCategories = (): Category[] => categories;

/** Only the fields a product card needs, so listing pages stay small. */
export const toSummary = (p: Product): ProductSummary => ({
    id: p.id,
    slug: p.slug,
    name: p.name,
    category: p.category,
    imageUrl: p.imageUrl,
    summary: p.shortDescription || p.seoDescription || p.description.slice(0, 160),
});

/** Every category (in display order) with its products. Empty categories are left out. */
export const getCatalog = (): CategoryWithProducts[] =>
    categories
        .map((c) => ({
            ...c,
            products: products.filter((p) => p.category === c.name).map(toSummary),
        }))
        .filter((c) => c.products.length > 0);

/**
 * One product per category for the home page.
 * Uses the product marked `"featured": true`, otherwise the first one in the category.
 */
export const getFeaturedProducts = (): ProductSummary[] =>
    categories.flatMap((c) => {
        const inCategory = products.filter((p) => p.category === c.name);
        const pick = inCategory.find((p) => p.featured) ?? inCategory[0];
        return pick ? [toSummary(pick)] : [];
    });

export const getCategoryBySlug = (slug: string): Category | undefined =>
    categories.find((c) => c.slug === slug);

export const getCategoryByName = (name: string): Category | undefined =>
    categories.find((c) => c.name === name);

/** Up to `limit` other products from the same category, for "related products". */
export const getRelatedProducts = (product: Product, limit = 4): ProductSummary[] =>
    products
        .filter((p) => p.category === product.category && p.slug !== product.slug)
        .slice(0, limit)
        .map(toSummary);

/** "7,50 евро с ДДС" -> "7.50". Returns undefined when the text has no euro amount. */
export function parseEuroPrice(price?: string): string | undefined {
    const match = price?.match(/(\d+(?:[.,]\d{1,2})?)\s*(?:евро|eur|€)/i) ?? price?.match(/€\s*(\d+(?:[.,]\d{1,2})?)/);
    return match ? Number(match[1].replace(',', '.')).toFixed(2) : undefined;
}
