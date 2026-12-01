import { createElement } from '../../components/createElement';
import { activePage } from '../../routing';
import type { ProductCartItem } from '../../types/types';
import { PAGE } from '../pages';
import './cart.style.css';
import { renderCartCard } from '../../components/cartCard';
import { getProducts, getTotalAmount } from '../../utils/localstorage/productCart';
import { calculateCost } from '../../utils/cartUtils';
import { handleDecreaseButtons, handleIncreaseButtons, handlePromocodeForm } from '../../utils/cartHandlers';

export const renderCartPage = (): void => {
    const container = document.querySelector(`#${PAGE.CART}-container`);
    if (!container) {
        return;
    }
    container.classList.toggle('active-page', container.id === activePage);

    if (container.hasChildNodes()) {
        updateCart(getProducts());
        return;
    }

    const introduction = createElement({
        classes: ['introduction'],
        children: [
            {
                tag: 'h2',
                text: 'Cart',
                classes: ['introduction-title'],
            },
            {
                classes: ['introduction-info'],
                children: [
                    { tag: 'p', text: `${getTotalAmount()} items`, attrs: { id: 'introduction-total-items' } },
                    { tag: 'p', text: 'Your wonderful choice.' },
                ],
            },
        ],
    });

    const content = createElement({ classes: ['cart-main-content'] });

    const totalAmountContainer = createElement({
        classes: ['cart-amount-container'],
        children: [
            {
                tag: 'form',
                classes: ['promocode'],
                children: [
                    {
                        tag: 'input',
                        attrs: { id: 'promocode-input' },
                    },
                    {
                        tag: 'button',
                        text: 'Apply',
                        attrs: { id: 'promocode-button' },
                    },
                ],
                attrs: { id: 'promocode-form' },
            },
            {
                tag: 'div',
                text: `Total cost: ${calculateCost()}`,
                classes: ['total-cost'],
                attrs: { id: 'total-cost' },
            },
            {
                tag: 'button',
                text: 'Clear cart',
                attrs: { id: 'clear-cart-button' },
            },
        ],
        attrs: { id: 'cart-amount-container' },
    });

    const productGrid = createElement({ classes: ['product-grid'], attrs: { id: 'cart-products-container' } });

    content.append(totalAmountContainer, productGrid);
    container.append(introduction, content);

    const input = document.querySelector<HTMLInputElement>('#promocode-input');
    if (input) {
        input.placeholder = 'promo code';
        input.name = 'promocode';
    }

    updateCart(getProducts());
};

export const updateCart = (products: ProductCartItem[]) => {
    const container = document.querySelector('#cart-products-container');
    if (!container) {
        return;
    }
    container.replaceChildren();
    products.forEach((element) => {
        container.append(renderCartCard(element));
    });

    updateTotalCost();

    const items = document.querySelector('#introduction-total-items');
    if (!items) {
        return;
    }
    items.textContent = `${getTotalAmount()} items`;
    handleIncreaseButtons();
    handleDecreaseButtons();
    handlePromocodeForm();
};

export const updateTotalCost = (promocode: boolean = false): void => {
    const cost = document.querySelector('#total-cost');
    if (!cost) {
        return;
    }
    cost.textContent = `Total cost: ${calculateCost(promocode)}`;
};
