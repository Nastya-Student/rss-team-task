import { handleNavLinks } from './components/link';
import { renderMainPage } from './pages/mainPage';
import { renderPages } from './routing';
import './style.css';

document.addEventListener('DOMContentLoaded', () => {
    renderMainPage();
    renderPages();
    handleNavLinks();
});
