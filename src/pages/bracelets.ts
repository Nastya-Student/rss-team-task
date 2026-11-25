import { activePage } from '../routing';
import { PAGE } from './pages';

export const renderBraceletsPage = () => {
    const container = document.querySelector(`#${PAGE.BRACELETS}-container`);
    if (!container) {
        return;
    }
    container.classList.toggle('active-page', container.id === activePage);

    if (container.hasChildNodes()) {
        updateBraceletData();
        return;
    }

    // статическая часть страницы

    updateBraceletData();
};

export const updateBraceletData = () => {
    // изменяемые данные
};
