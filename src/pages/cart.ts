import { activePage } from '../routing';
import { PAGE } from './pages';

export const renderCartPage = (): void => {
    const container = document.querySelector(`#${PAGE.CART}-container`);
    if (!container) {
        return;
    }
    container.classList.toggle('active-page', container.id === activePage);

    if (container.hasChildNodes()) {
        updateCart();
        return;
    }

    const title = document.createElement('h1');
    title.textContent = `${container.id} page`;
    container.append(title);

    updateCart();
};
export const updateCart = () => {};
