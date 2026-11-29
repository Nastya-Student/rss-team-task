import { createElement } from '../../components/createElement';
import { activePage } from '../../routing';
import { PAGE } from '../pages';
import './error.style.css';

export const renderErrorPage = (): void => {
    const container = document.querySelector(`#${PAGE.ERROR}-container`);
    if (!container) {
        return;
    }

    container.classList.toggle('active-page', container.id === activePage);

    if (container.hasChildNodes()) {
        return;
    }

    const title = document.createElement('h2');
    title.textContent = `${container.id.split('-')[0]} page`;

    const errorContent = createElement({
        tag: 'div',
        text: 'Something went wrong. Please, try again.',
        attrs: { id: 'error-content' },
    });
    container.append(title, errorContent);
};
