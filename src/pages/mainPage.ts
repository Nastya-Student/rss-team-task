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

    const about = createSection(PAGE.ABOUT);
    const bracelets = createSection(PAGE.BRACELETS);
    const cart = createSection(PAGE.CART);
    const beads = createSection(PAGE.BEADS);
    const charms = createSection(PAGE.CHARMS);
    const details = createSection(PAGE.DETAILS);
    const favorites = createSection(PAGE.FAVORITES);
    const sets = createSection(PAGE.SETS);
    const errorPage = createSection(PAGE.ERROR);

    main.append(about, bracelets, cart, beads, details, charms, favorites, sets, errorPage);

    const footer = createFooter();
    container.append(header, main, footer);
};
