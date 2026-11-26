import { handleNavLinkClick } from '../routing';

export const createLink = (href: string, text: string, classList: string[]): HTMLElement => {
    const link = document.createElement('a');
    link.href = href;
    link.textContent = text;
    link.classList.add(...classList);
    return link;
};

export const handleNavLinks = () => {
    const links = document.querySelectorAll<HTMLElement>('.nav-link');
    links.forEach((link) => {
        link.addEventListener('click', (e: MouseEvent) => {
            e.preventDefault();
            handleNavLinkClick(link.getAttribute('href') ?? '');
        });
    });
};
