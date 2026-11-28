import { updateHeaderCart } from '../components/header';
import { updateBraceletData } from '../pages/bracelets';
import { handleNavLinkClick } from '../routing';
import { addToCart } from './cartActions';
import { debounce } from './debounce';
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

export const addToCartButtonsHandler = (): void => {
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
