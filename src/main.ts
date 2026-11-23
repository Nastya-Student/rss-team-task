import './style.css';
import { createElement } from './components/createElement.js';
import { renderCard } from './components/renderCard.js';
import products from './data/products.json' with { type: 'json' };

const container = createElement({ classes: ['container'] });
const main = createElement({ classes: ['main'] });
const mainContent = createElement({ classes: ['main-content'] });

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
const rightSide = createElement({ classes: ['right-side'] });
const toolbar = createElement({ classes: ['toolbar'] });
const productGrid = createElement({ classes: ['product-grid'] });
const filter = createElement({
    classes: ['filter'],
    children: [{ tag: 'p', text: 'Filter', classes: ['filter-title'] }],
});

document.body.append(container);
container.append(main);
main.append(introduction, mainContent);
mainContent.append(filter, rightSide);
rightSide.append(toolbar, productGrid);

products.forEach((element) => {
    productGrid.append(renderCard(element));
});

document.addEventListener('DOMContentLoaded', () => {});
