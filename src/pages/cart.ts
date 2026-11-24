import { activePage } from './mainPage';

export const renderCartPage = (): void => {
    const container = document.querySelector('#cart-container');
    if (!container) {
        return;
    }
    container.classList.toggle('activePage', container.id === activePage);

    if (container.hasChildNodes()) {
        updateCart();
        return;
    }
    updateCart();
};
export const updateCart = () => {};
