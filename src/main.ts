import { handleAddToCartButtons, handleClearCart, handleNavLinks } from './utils/cartHandlers';
import { renderMainPage } from './pages/mainPage';
import { updatePage } from './routing';
import './style.css';

document.addEventListener('DOMContentLoaded', () => {
    renderMainPage();
    updatePage();
    handleNavLinks();
    handleAddToCartButtons();
    handleClearCart();
});

window.addEventListener('popstate', () => {
    updatePage();
});
