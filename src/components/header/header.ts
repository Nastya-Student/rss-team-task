import { createElement } from '../createElement';
import { createLink } from '../link';
import './header.style.css';
import { getTotalAmount } from '../../utils/localstorage/productCart';

export const createHeader = (): HTMLElement => {
    const header = document.createElement('header');

    const logo = createElement({
        tag: 'div',
        children: [
            {
                tag: 'img',
                attrs: { src: './icons/logo.png' },
            },
        ],
        attrs: { id: 'logo' },
    });
    const nav = document.createElement('nav');
    const buttons = document.createElement('div');
    buttons.id = 'header-buttons';
    const icons = document.createElement('div');
    icons.id = 'header-icons';

    const beads = createLink('/beads', 'Beads', ['nav-link', 'nav-buttons']);
    const charms = createLink('/charms', 'Charms', ['nav-link', 'nav-buttons']);
    const bracelets = createLink('/bracelets', 'Bracelets', ['nav-link', 'nav-buttons']);
    const sets = createLink('/sets', 'Sets', ['nav-link', 'nav-buttons']);
    const about = createLink('/about', 'About', ['nav-link', 'nav-buttons']);

    const search = createElement({
        tag: 'div',
        classes: ['nav-icons'],
        children: [
            {
                tag: 'input',
                classes: ['inactive-item'],
                attrs: { id: 'nav-search-input', type: 'search' },
            },
            {
                tag: 'img',
                classes: ['nav-link-img'],
                attrs: { src: './icons/search.png', id: 'nav-search-icon' },
            },
        ],
        attrs: { id: 'search-container' },
    });

    const favorites = createElement({
        tag: 'a',
        classes: ['nav-link', 'nav-icons'],
        children: [
            {
                tag: 'img',
                classes: ['nav-link-img'],
                attrs: { src: './icons/favorites.png' },
            },
        ],
        attrs: { href: '/favorites' },
    });

    const cart = createElement({
        tag: 'a',
        classes: ['nav-link', 'nav-icons'],
        children: [
            {
                tag: 'img',
                classes: ['nav-link-img'],
                attrs: { src: './icons/cart.png' },
            },
            {
                tag: 'div',
                text: `(${getTotalAmount()})`,
                classes: ['nav-link-amount'],
                attrs: { id: 'header-cart-amount' },
            },
        ],
        attrs: { href: '/cart', id: 'header-cart' },
    });

    buttons.append(beads, charms, bracelets, sets, about);
    icons.append(search, favorites, cart);

    nav.append(buttons, icons);

    header.append(logo, nav);
    return header;
};

export const updateHeaderCart = (): void => {
    const headerCart = document.querySelector('#header-cart-amount');
    if (!headerCart) {
        return;
    }
    headerCart.textContent = `(${String(getTotalAmount())})`;
};
