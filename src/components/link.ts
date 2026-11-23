import { handleNavLinkClick } from '../routing';

export const createLink = (href: string, text: string, classList: string[]): HTMLElement => {
    const link = document.createElement('a');
    link.href = href;
    link.textContent = text;
    link.classList.add(...classList);
    link.addEventListener('click', (e: MouseEvent) => {
        e.preventDefault();
        handleNavLinkClick(href);
    });
    return link;
};
