import { activePage } from '../routing';
import { PAGE } from './pages';

type Developer = {
    image: string;
    name: string;
    github: string;
    description: string;
};

export const developers: Developer[] = [
    { image: '', name: 'Ayzana', github: 'https://github.com/ayzana', description: 'design, catalog' },
    {
        image: '',
        name: 'Nastya',
        github: 'https://github.com/nastya-student',
        description: 'architecture, cart, about page',
    },
];

export const renderAboutPage = (): void => {
    const container = document.querySelector(`#${PAGE.ABOUT}-container`);
    if (!container) {
        return;
    }

    container.classList.toggle('active-page', container.id === activePage);

    if (container.hasChildNodes()) {
        return;
    }

    const title = document.createElement('h2');
    title.textContent = 'About';
    container.append(title);

    developers.forEach((developer) => {
        const card = document.createElement('div');
        card.classList.add('developer-card');
        const title = document.createElement('h2');
        title.textContent = developer.name;
        const github = document.createElement('a');
        github.href = developer.github;
        github.textContent = 'github';
        const description = document.createElement('div');
        description.textContent = developer.description;
        card.append(title, github, description);
        container.append(card);
    });
};
