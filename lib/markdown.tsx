import { Fragment, type ReactNode } from 'react';

/** Renders **bold** inside a line of text. */
function inline(text: string): ReactNode[] {
    return text.split(/(\*\*[^*]+\*\*)/g).filter(Boolean).map((part, i) =>
        part.startsWith('**') && part.endsWith('**')
            ? <strong key={i}>{part.slice(2, -2)}</strong>
            : <Fragment key={i}>{part}</Fragment>
    );
}

/**
 * A deliberately tiny Markdown renderer for product descriptions.
 * Supports: paragraphs (blank line), "- " bullet lists and **bold**.
 * It never injects raw HTML, so text in products.json cannot break the page.
 */
export function Markdown({ text, className }: { text: string; className?: string }) {
    const blocks: ReactNode[] = [];
    let list: string[] = [];
    let para: string[] = [];

    const flushList = () => {
        if (list.length) {
            blocks.push(<ul key={blocks.length}>{list.map((li, i) => <li key={i}>{inline(li)}</li>)}</ul>);
            list = [];
        }
    };
    const flushPara = () => {
        if (para.length) {
            blocks.push(
                <p key={blocks.length}>
                    {para.map((line, i) => <Fragment key={i}>{i > 0 && <br />}{inline(line)}</Fragment>)}
                </p>
            );
            para = [];
        }
    };

    for (const raw of text.split('\n')) {
        const line = raw.trim();
        if (/^[-•*]\s+/.test(line)) {
            flushPara();
            list.push(line.replace(/^[-•*]\s+/, ''));
        } else if (line === '') {
            flushPara();
            flushList();
        } else {
            flushList();
            para.push(line);
        }
    }
    flushPara();
    flushList();

    return <div className={className}>{blocks}</div>;
}
