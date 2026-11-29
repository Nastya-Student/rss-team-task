import { createElement } from '../components/createElement.ts';
import { renderCard } from '../components/renderCard.ts';
import products from '../data/products.json' with { type: 'json' };
import { activePage } from '../routing';
import type { Product } from '../types/types.ts';
import { handleAddToCartButtons } from '../utils/cartHandlers.ts';
import { PAGE } from './pages';

export const renderBraceletsPage = () => {
    const container = document.querySelector(`#${PAGE.BRACELETS}-container`);
    if (!container) {
        return;
    }
    container.classList.toggle('active-page', container.id === activePage);

    if (container.hasChildNodes()) {
        updateBraceletData(products);
        return;
    }

    const introduction = createElement({
        classes: ['introduction'],
        children: [
            {
                tag: 'h2',
                text: 'Bracelets',
                classes: ['introduction-title'],
            },
            {
                classes: ['introduction-info'],
                children: [
                    { tag: 'p', text: '124 items · handmade' },
                    { tag: 'p', text: 'Little details. Everyday meaning.' },
                ],
            },
        ],
    });
    const filter = createElement({
        classes: ['filter'],
        children: [{ tag: 'p', text: 'Filter', classes: ['filter-title'] }],
    });
    const toolbar = createElement({ classes: ['toolbar'] });
    const productGrid = createElement({ classes: ['product-grid'], attrs: { id: 'bracelet-products-container' } });
    const rightSide = createElement({ classes: ['right-side'] });
    const content = createElement({ classes: ['main-content'] });
    rightSide.append(toolbar, productGrid);
    content.append(filter, rightSide);
    container.append(introduction, content);

    updateBraceletData(products);
};

export const updateBraceletData = (products: Product[]): void => {
    const container = document.querySelector('#bracelet-products-container');
    if (!container) {
        return;
    }
    container.replaceChildren();
    products.forEach((element) => {
        container.append(renderCard(element));
    });
    handleAddToCartButtons();
};
