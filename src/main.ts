import { handleAddToCartButtons, handleDecreaseButtons, handleIncreaseButtons, handleNavLinks } from './utils/handlers';
import { renderMainPage } from './pages/mainPage';
import { updatePage } from './routing';
import './style.css';

document.addEventListener('DOMContentLoaded', () => {
    renderMainPage();
    updatePage();
    handleNavLinks();
    handleAddToCartButtons();
    handleIncreaseButtons();
    handleDecreaseButtons();
});

window.addEventListener('popstate', () => {
    updatePage();
});
