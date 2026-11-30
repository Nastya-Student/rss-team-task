import { createElement } from '../components/createElement';
import { activePage } from '../routing';
import { PAGE } from './pages';

export const renderCharmsPage = (): void => {
    const container = document.querySelector(`#${PAGE.CHARMS}-container`);
    if (!container) {
        return;
    }

    container.classList.toggle('active-page', container.id === activePage);

    if (container.hasChildNodes()) {
        return;
    }

    const title = createElement({
        tag: 'h2',
        text: 'Charms',
    });
    container.append(title);
};
