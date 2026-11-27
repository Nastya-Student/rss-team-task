import { handleNavLinkClick } from '../routing';

export const handleNavLinks = (): void => {
    const links = document.querySelectorAll<HTMLElement>('.nav-link');
    links.forEach((link) => {
        link.addEventListener('click', (e: MouseEvent) => {
            e.preventDefault();
            handleNavLinkClick(link.getAttribute('href') ?? '');
        });
    });

    handleNavSearchIcon();
};

export const handleNavSearchIcon = (): void => {
    const icon = document.querySelector('#nav-search-icon');
    const input = document.querySelector('#nav-search-input');
    icon?.addEventListener('click', () => {
        input?.classList.remove('inactive-item');
    });
    document.addEventListener('click', (event: MouseEvent) => {
        if (!input?.contains(event.target as Node) && !icon?.contains(event.target as Node)) {
            input?.classList.add('inactive-item');
        }
    });
};
