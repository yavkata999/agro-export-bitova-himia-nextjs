import { getAllProducts, getCatalog, getCategories, getFeaturedProducts, getProductBySlug, getRelatedProducts, parseEuroPrice } from '../lib/products';

describe('lib/products', () => {
    it('finds a product by slug', () => {
        const first = getAllProducts()[0];
        expect(getProductBySlug(first.slug)?.id).toBe(first.id);
        expect(getProductBySlug('does-not-exist')).toBeUndefined();
    });

    it('builds the catalog in categories.json order and includes every product', () => {
        const catalog = getCatalog();
        const order = getCategories().map((c) => c.name).filter((n) => catalog.some((c) => c.name === n));
        expect(catalog.map((c) => c.name)).toEqual(order);
        expect(catalog.reduce((n, c) => n + c.products.length, 0)).toBe(getAllProducts().length);
    });

    it('picks the same featured products on every build, one per category', () => {
        const a = getFeaturedProducts();
        expect(getFeaturedProducts()).toEqual(a);
        expect(new Set(a.map((p) => p.category)).size).toBe(a.length);
    });

    it('reads euro prices from the price text', () => {
        expect(parseEuroPrice('3 евро с ДДС')).toBe('3.00');
        expect(parseEuroPrice('7,50 евро с ДДС')).toBe('7.50');
        expect(parseEuroPrice('€1.98 с ДДС')).toBe('1.98');
        expect(parseEuroPrice('по запитване')).toBeUndefined();
        expect(parseEuroPrice(undefined)).toBeUndefined();
    });

    it('suggests related products from the same brand, never the product itself', () => {
        const p = getAllProducts()[0];
        const related = getRelatedProducts(p);
        expect(related.length).toBeGreaterThan(0);
        related.forEach((r) => {
            expect(r.category).toBe(p.category);
            expect(r.slug).not.toBe(p.slug);
        });
    });
});
