import { renderAboutPage } from './pages/about/about';
import { renderBeadsPage } from './pages/beads';
import { renderBraceletsPage } from './pages/bracelets';
import { renderCartPage } from './pages/cart/cart';
import { renderCharmsPage } from './pages/charms';
import { renderDetailsPage } from './pages/details';
import { renderErrorPage } from './pages/error/errorPage';
import { renderFavoritesPage } from './pages/favorites';
import { PAGE } from './pages/pages';
import { renderSetsPage } from './pages/sets';

export const BASE_PATH = import.meta.env.BASE_URL.replace(/\/$/, '');

export let activePage = '';

export const updateActivePage = (id: string): void => {
    activePage = id;
};

export const handleNavLinkClick = (href: string) => {
    navigate(href);
    updatePage();
};

export const updatePage = () => {
    const path = checkPath(window.location.pathname.split('/').pop() || '');
    updateActivePage(`${path}-container`);
    updateActiveLink(path);
    renderPages();
};

const checkPath = (path: string): string => {
    if (path === '') {
        navigate(`/${PAGE.BRACELETS}`);
        return PAGE.BRACELETS;
    }
    if (
        path === PAGE.ABOUT ||
        path === PAGE.BEADS ||
        path === PAGE.BRACELETS ||
        path === PAGE.CART ||
        path === PAGE.CHARMS ||
        path === PAGE.DETAILS ||
        path === PAGE.FAVORITES ||
        path === PAGE.SETS
    ) {
        return path;
    }
    navigate(`/${PAGE.ERROR}`);
    return PAGE.ERROR;
};

export const navigate = (href: string) => {
    window.history.pushState(null, '', BASE_PATH + href);
};

export const updateActiveLink = (path: string) => {
    const links = document.querySelectorAll<HTMLLinkElement>('.nav-link');
    links.forEach((link) => {
        const linkPath = new URL(link.href).pathname;
        link.classList.toggle('active-link', linkPath === `/${path}`);
    });
};

// updates sections display and dynamic blocks
export const renderPages = () => {
    renderAboutPage();
    renderBraceletsPage();
    renderCartPage();
    renderBeadsPage();
    renderCharmsPage();
    renderDetailsPage();
    renderErrorPage();
    renderFavoritesPage();
    renderSetsPage();
};
