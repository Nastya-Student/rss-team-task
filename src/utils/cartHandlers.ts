import { updateHeaderCart } from '../components/header/header';
import { updateBraceletData } from '../pages/bracelets';
import { updateCart, updateTotalCost } from '../pages/cart/cart';
import { handleNavLinkClick } from '../routing';
import { addToCart, clearCart, decreaseProductsInCart, increaseProductsInCart } from './cartUtils';
import { debounce } from './debounce';
import { getProducts } from './localstorage/productCart';
import { searchBracelets } from './searchBracelets';

export const handleNavLinks = (): void => {
    const links = document.querySelectorAll<HTMLElement>('.nav-link');
    links.forEach((link) => {
        link.addEventListener('click', (e: MouseEvent) => {
            e.preventDefault();
            handleNavLinkClick(link.getAttribute('href') ?? '');
        });
    });

    handleNavSearchIcon();
    handleNavSearch();
};

export const handleNavSearchIcon = (): void => {
    const icon = document.querySelector('#nav-search-icon');
    const input = document.querySelector<HTMLInputElement>('#nav-search-input');
    if (!icon || !input) {
        return;
    }
    icon.addEventListener('click', () => {
        input.classList.remove('inactive-item');
    });
    document.addEventListener('click', (event: MouseEvent) => {
        if (!input.contains(event.target as Node) && !icon?.contains(event.target as Node)) {
            input.value = '';
            input.classList.add('inactive-item');
        }
    });
};

const handleNavSearch = (): void => {
    const input = document.querySelector<HTMLInputElement>('#nav-search-input');
    if (!input) {
        return;
    }

    const debouncedSearch = debounce((value: string) => {
        const products = searchBracelets(value);
        updateBraceletData(products);
    }, 3000);

    input.addEventListener('input', () => {
        debouncedSearch(input.value);
    });
};

export const handleAddToCartButtons = (): void => {
    const buttons = document.querySelectorAll<HTMLButtonElement>('.product-card__btn');
    buttons.forEach((button) => {
        button.addEventListener('click', () => {
            const productId = button.dataset.id;
            if (productId) {
                addToCart(productId);
                updateHeaderCart();
            }
        });
    });
};

export const handleIncreaseButtons = (): void => {
    const buttons = document.querySelectorAll<HTMLButtonElement>('.increase-product__btn');
    buttons.forEach((button) => {
        button.addEventListener('click', () => {
            const productId = button.dataset.id;
            if (productId) {
                increaseProductsInCart(productId);
                updateHeaderCart();
                updateCart(getProducts());
            }
        });
    });
};

export const handleDecreaseButtons = (): void => {
    const buttons = document.querySelectorAll<HTMLButtonElement>('.decrease-product__btn');
    buttons.forEach((button) => {
        button.addEventListener('click', () => {
            const productId = button.dataset.id;
            if (productId) {
                decreaseProductsInCart(productId);
                updateHeaderCart();
                updateCart(getProducts());
            }
        });
    });
};

export const handleClearCart = (): void => {
    const clearButton = document.querySelector<HTMLButtonElement>('#clear-cart-button');
    if (!clearButton) {
        return;
    }
    clearButton.addEventListener('click', () => {
        clearCart();
        updateHeaderCart();
        updateCart(getProducts());
    });
};

export const handlePromocodeForm = (): void => {
    const form = document.querySelector<HTMLFormElement>('#promocode-form');
    if (!form) {
        return;
    }
    form.addEventListener('submit', (event: SubmitEvent) => {
        event.preventDefault();
        const formData = new FormData(form);
        const value = formData.get('promocode') as string;
        updateTotalCost(checkPromocode(value));
    });
};

const checkPromocode = (promocode: string): boolean => {
    return promocode === 'SALE10';
};
