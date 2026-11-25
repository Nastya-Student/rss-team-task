export const createSection = (id: string): HTMLElement => {
    const section = document.createElement('section');
    section.id = `${id}-container`;
    return section;
};
