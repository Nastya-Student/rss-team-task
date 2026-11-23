import { renderAboutPage } from './pages/about';
import { renderMainPage } from './pages/mainPage';
import './style.css';

document.addEventListener('DOMContentLoaded', () => {
    renderMainPage();
    renderAboutPage();
});
