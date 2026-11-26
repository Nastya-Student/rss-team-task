import { activePage } from '../routing';
import { PAGE } from './pages';

export const renderFavoritesPage = (): void => {
    const container = document.querySelector(`#${PAGE.FAVORITES}-container`);
    if (!container) {
        return;
    }

    container.classList.toggle('active-page', container.id === activePage);

    if (container.hasChildNodes()) {
        return;
    }

    const title = document.createElement('h1');
    title.textContent = `${container.id} page`;
    container.append(title);
};
