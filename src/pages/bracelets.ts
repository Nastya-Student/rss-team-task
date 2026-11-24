import { activePage } from './mainPage';

export const renderBraceletsPage = () => {
    const container = document.querySelector('#bracelets-container');
    if (!container) {
        return;
    }
    container.classList.toggle('activePage', container.id === activePage);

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
