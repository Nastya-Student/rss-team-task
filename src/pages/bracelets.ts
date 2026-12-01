import { createElement } from '../components/createElement.ts';
import { renderCard } from '../components/renderCard.ts';
import { filtersPanel } from '../components/filter.ts';
import { filterProducts } from '../utils/filterUtils.ts';
import products from '../data/products.json' with { type: 'json' };
import { activePage } from '../routing';
import { PAGE } from './pages';
import type { FilterState, Product } from '../types/types.ts';

export const renderBraceletsPage = () => {
    const container = document.querySelector(`#${PAGE.BRACELETS}-container`);
    if (!container) {
        return;
    }
    container.classList.toggle('active-page', container.id === activePage);

    if (container.hasChildNodes()) {
        updateBraceletData();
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
    // const filter = createElement({
    //     classes: ['filter'],
    //     children: [{ tag: 'p', text: 'Filter', classes: ['filter-title'] }],
    // });
    const toolbar = createElement({ classes: ['toolbar'] });
    const productGrid = createElement({ classes: ['product-grid'] });
    const rightSide = createElement({ classes: ['right-side'] });
    const content = createElement({ classes: ['main-content'] });
    rightSide.append(toolbar, productGrid);
    content.append(filtersPanel, rightSide);
    container.append(introduction, content);
    products.forEach((element) => {
        productGrid.append(renderCard(element));
    });

    updateBraceletData();
};

function getChecked(name: string): string[] {
    return Array.from(filtersPanel.querySelectorAll<HTMLInputElement>(`input[name="${name}"]:checked`)).map(
        (el) => el.value
    );
}

function readFilters(): FilterState {
    return {
        subcategories: getChecked('subcategory'),
        materials: getChecked('material'),
        colors: getChecked('color'),
        priceRange: {
            min: Math.min(1, 50),
            max: Math.max(2, 50),
        },
    };
}

export const updateBraceletData = (items: Product[] = products): void => {
    const productGrid = document.querySelector('.product-grid');
    if (!productGrid) return;
    productGrid.replaceChildren();
    items.forEach((item) => {
        productGrid.append(renderCard(item));
    });
};
const btnApply = filtersPanel.querySelector('.btn-apply') as HTMLButtonElement;

btnApply.addEventListener('click', () => {
    const filters = readFilters();

    const result = filterProducts(products, filters);

    updateBraceletData(result);
});
