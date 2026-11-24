import { handleNavLinks } from './components/link';
import { renderMainPage } from './pages/mainPage';
import { updatePage } from './routing';
import './style.css';

document.addEventListener('DOMContentLoaded', () => {
    renderMainPage();
    updatePage();
    handleNavLinks();
});

window.addEventListener('popstate', () => {
    updatePage();
});
