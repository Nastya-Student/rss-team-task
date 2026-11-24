import { renderAboutPage } from './pages/about';
import { renderBraceletsPage } from './pages/bracelets';
import { renderCartPage } from './pages/cart';
import { updateActivePage } from './pages/mainPage';

export const BASE_PATH = import.meta.env.BASE_URL.replace(/\/$/, '');

export const handleNavLinkClick = (href: string) => {
    navigate(href);
    updateActiveLink();
    renderPage();
};

export const updateActiveLink = () => {};

export const navigate = (href: string) => {
    window.history.pushState(null, '', BASE_PATH + href);
};

type RouteHandler = () => void;

export const routes: Record<string, RouteHandler> = {
    '/': renderBraceletsPage,
    '/bracelets': renderBraceletsPage,
    '/cart': renderCartPage,
    '/about': renderAboutPage,
};

export const renderPages = () => {
    renderAboutPage();
    renderBraceletsPage();
    renderCartPage();
};

export const renderPage = () => {
    const path = window.location.pathname.split('/').pop();

    // const handler = routes[`/${path}`];

    // if (handler) {
    updateActivePage(`${path}-container`);
    // handler();
    renderPages();
    // } else {
    //     updateActivePage(`error-container`);
    //     renderErrorPage();
    // }
};
