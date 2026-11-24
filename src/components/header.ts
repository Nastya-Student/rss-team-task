import { createLink } from './link';

export const createHeader = (): HTMLElement => {
    const header = document.createElement('header');

    const logo = document.createElement('div');
    logo.id = 'logo';
    const nav = document.createElement('nav');
    const buttons = document.createElement('div');
    buttons.id = 'header-buttons';
    const icons = document.createElement('div');
    icons.id = 'header-icons';

    const beads = createLink('/beads', 'Beads', ['nav-link', 'nav-buttons']);
    const charms = createLink('/charms', 'Charms', ['nav-link', 'nav-buttons']);
    const bracelets = createLink('/bracelets', 'Bracelets', ['nav-link', 'nav-buttons']);
    const sets = createLink('/sets', 'Sets', ['nav-link', 'nav-buttons']);
    const about = createLink('/about', 'About', ['nav-link', 'nav-buttons']);

    buttons.append(beads, charms, bracelets, sets, about);
    nav.append(buttons, icons);

    header.append(logo, nav);
    return header;
};
