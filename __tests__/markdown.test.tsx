import { render } from '@testing-library/react';
import { Markdown } from '../lib/markdown';

describe('Markdown', () => {
    it('renders paragraphs, bold text and bullet lists', () => {
        const { container } = render(
            <Markdown text={'Intro line.\n\n**Benefits:**\n- One\n- Two **strong**\n\nPack: 6'} />
        );
        expect(container.querySelectorAll('p')).toHaveLength(3);
        expect(container.querySelectorAll('li')).toHaveLength(2);
        expect(container.querySelector('p strong')?.textContent).toBe('Benefits:');
        expect(container.textContent).not.toContain('**');
    });

    it('never renders HTML from the text', () => {
        const { container } = render(<Markdown text={'<img src=x onerror=alert(1)>'} />);
        expect(container.querySelector('img')).toBeNull();
    });
});
