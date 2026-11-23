import { createFooter } from '../components/footer';
import { createHeader } from '../components/header';

export const renderMainPage = () => {
    const container = document.querySelector('#app');
    if (!container) {
        return;
    }
    const header = createHeader();
    const main = document.createElement('main');
    main.id = 'main';
    const about = document.createElement('section');
    about.id = 'about-container';
    about.style.display = 'none';
    const bracelets = document.createElement('section');
    bracelets.id = 'bracelets-container';
    const cart = document.createElement('section');
    cart.id = 'cart-container';
    cart.style.display = 'none';
    main.append(about, bracelets, cart);

    const footer = createFooter();
    container.append(header, main, footer);
};
