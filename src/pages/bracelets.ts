import { createElement } from '../components/createElement.ts';
import { renderCard } from '../components/renderCard.ts';
import products from '../data/products.json' with { type: 'json' };

export const renderBraceletsPage = () => {
    const section = document.querySelector<HTMLElement>('#bracelets-container');
    if (!section) return;
    section.replaceChildren();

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
    const productGrid = createElement({ classes: ['product-grid'] });
    const rightSide = createElement({ classes: ['right-side'] });
    section.append(introduction);
    const content = createElement({ classes: ['main-content'] });

    content.append(filter, toolbar, productGrid);
    section.append(introduction, content);
    content.append(filter, rightSide);
    rightSide.append(toolbar, productGrid);
    section.append(content);

    products.forEach((element) => {
        productGrid.append(renderCard(element));
    });
};
