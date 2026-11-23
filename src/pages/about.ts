type Developer = {
    name: string;
    github: string;
    description: string;
};

export const developers: Developer[] = [
    { name: 'Ayzana', github: 'https://github.com/ayzana', description: 'design, catalog' },
    { name: 'Nastya', github: 'https://github.com/nastya-student', description: 'architecture, cart, about page' },
];

export const renderAboutPage = (): void => {
    const main = document.querySelector('#main');
    if (!main) {
        return;
    }
    main.replaceChildren();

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
        main.append(card);
    });
};
