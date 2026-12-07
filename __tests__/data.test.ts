/**
 * Sanity checks for data/products.json and data/categories.json.
 * Run `npm test` after editing products - it catches the usual copy-paste mistakes.
 */
import products from '../data/products.json';
import categories from '../data/categories.json';
import type { Category, Product } from '../types';

const allProducts = products as Product[];
const allCategories = categories as Category[];
const categoryNames = allCategories.map((c) => c.name);

describe('products.json', () => {
    it('has products', () => {
        expect(allProducts.length).toBeGreaterThan(0);
    });

    it.each(allProducts.map((p) => [p.slug || `(id ${p.id})`, p]))('%s has the required fields', (_, p) => {
        const product = p as Product;
        for (const field of ['id', 'slug', 'name', 'category', 'description', 'imageUrl'] as const) {
            expect(typeof product[field]).toBe('string');
            expect(product[field].trim()).not.toBe('');
        }
        expect(product.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
        expect(product.imageUrl).toMatch(/^https:\/\//);
        expect(categoryNames).toContain(product.category);
        if (product.safetyDataSheetUrl) expect(product.safetyDataSheetUrl).toMatch(/^https:\/\//);
    });

    it('has unique slugs and ids', () => {
        const dup = (xs: string[]) => xs.filter((x, i) => xs.indexOf(x) !== i);
        expect(dup(allProducts.map((p) => p.slug))).toEqual([]);
        expect(dup(allProducts.map((p) => p.id))).toEqual([]);
    });
});

describe('categories.json', () => {
    it('has unique names and slugs, with descriptions', () => {
        expect(new Set(categoryNames).size).toBe(categoryNames.length);
        expect(new Set(allCategories.map((c) => c.slug)).size).toBe(allCategories.length);
        allCategories.forEach((c) => {
            expect(c.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
            expect(c.description.trim()).not.toBe('');
        });
    });

    it('keeps search titles and descriptions within what Google shows', () => {
        allCategories.forEach((c) => {
            if (c.seoTitle) expect(c.seoTitle.length).toBeLessThanOrEqual(60);
            if (c.seoDescription) expect(c.seoDescription.length).toBeLessThanOrEqual(160);
        });
    });
});
