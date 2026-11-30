import { createFooter } from '../components/footer/footer';
import { createHeader } from '../components/header/header';
import { createSection } from '../components/section';
import { PAGE } from './pages';

export const renderMainPage = () => {
    const container = document.querySelector('#app');
    if (!container) {
        return;
    }
    const header = createHeader();
    const main = document.createElement('main');
    main.id = 'main';

    const pages = [
        PAGE.ABOUT,
        PAGE.BEADS,
        PAGE.BRACELETS,
        PAGE.CART,
        PAGE.CHARMS,
        PAGE.DETAILS,
        PAGE.FAVORITES,
        PAGE.SETS,
        PAGE.ERROR,
    ];

    pages.forEach((page) => {
        const section = createSection(page);
        main.append(section);
    });

    const footer = createFooter();
    container.append(header, main, footer);
};
