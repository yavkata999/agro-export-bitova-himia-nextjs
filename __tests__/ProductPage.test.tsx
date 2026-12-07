import { render, screen } from '@testing-library/react';
import ProductDetail from '../pages/products/[slug]';

const product = {
    slug: 'test-product',
    name: 'Test B2B Product',
    category: 'Industrial',
    description: 'Highly effective cleaner.\n\n**Advantages:**\n- Fast',
    imageUrl: 'https://res.cloudinary.com/demo/image/upload/v1/test.png',
    price: '3 евро с ДДС',
    priceNote: 'Note one',
    safetyDataSheetUrl: 'https://example.com/sds.pdf',
};

describe('Product page', () => {
    it('renders product information with formatted description', () => {
        render(<ProductDetail product={product} categorySlug={null} related={[]} />);
        expect(screen.getByRole('heading', { level: 1, name: 'Test B2B Product' })).toBeInTheDocument();
        expect(screen.getByText('Industrial')).toBeInTheDocument();
        expect(screen.getByText('Advantages:').tagName).toBe('STRONG');
        expect(screen.getByText('Fast').tagName).toBe('LI');
        expect(screen.getByText('3 евро с ДДС')).toBeInTheDocument();
        expect(screen.getByRole('link', { name: /ИЛБ/ })).toHaveAttribute('href', product.safetyDataSheetUrl);
    });

});

describe('Product page breadcrumbs', () => {
    it('links back to the brand page', () => {
        render(<ProductDetail product={product} categorySlug="industrial" related={[]} />);
        const nav = screen.getByRole('navigation', { name: 'Навигация' });
        expect(nav.querySelector('a[href="/brands/industrial"]')).toHaveTextContent('Industrial');
    });
});
