export const createLink = (href: string, text: string, classList: string[]): HTMLAnchorElement => {
    const link = document.createElement('a');
    link.href = href;
    link.textContent = text;
    link.classList.add(...classList);
    return link;
};
