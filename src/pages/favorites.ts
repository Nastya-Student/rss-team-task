import { createElement } from '../components/createElement';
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

    const title = createElement({
        tag: 'h2',
        text: 'Favorites',
    });
    container.append(title);
};
