import { createElement } from '../createElement';
import './footer.style.css';

export const createFooter = (): HTMLElement => {
    const footer = createElement({
        tag: 'footer',
        children: [
            { tag: 'div', text: 'Made slowly. Worn with love.', attrs: { id: 'footer-right' } },
            { tag: 'div', text: 'Thoughtfully sourced · Carefully handcrafted', attrs: { id: 'footer-left' } },
        ],
    });

    return footer;
};
