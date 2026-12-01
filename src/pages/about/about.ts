import { createElement } from '../../components/createElement';
import { activePage } from '../../routing';
import { PAGE } from '../pages';
import './about.style.css';

type Developer = {
    name: string;
    github: string;
    description: string;
};

export const developers: Developer[] = [
    {
        name: 'Ayzana',
        github: 'https://github.com/ayzana',
        description: 'UX/UI design, catalog (bracelets), product cards, filter block',
    },
    {
        name: 'Nastya',
        github: 'https://github.com/nastya-student',
        description: 'cart, about page, search bracelets functionality, header, routing, deployment, project configs',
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

    const aboutContent = createElement({
        tag: 'div',
        children: [
            {
                tag: 'h2',
                text: 'About',
            },
            {
                tag: 'div',
                children: [
                    {
                        tag: 'p',
                        text: 'The application is an online store for bracelets, allowing you to browse and select items based on category, material, price, overall color, and bead size. ',
                    },
                    {
                        tag: 'p',
                        text: 'You can add selected products to your cart, adjust quantities, apply promo codes, and calculate the total cost. For testing purposes use SALE10 promo code.',
                    },
                    {
                        tag: 'p',
                        text: 'Future plans include adding catalogs of bracelet components and implementing a custom-design feature, enabling you to create a piece with specific, meaningful attributes - or simply a beautiful accessory.',
                    },
                ],
                attrs: { id: 'about-description' },
            },
            {
                tag: 'div',
                children: [
                    {
                        tag: 'h2',
                        text: 'Developers:',
                    },
                    {
                        tag: 'div',
                        attrs: { id: 'about-developers' },
                        children: developers.map((developer) => {
                            return {
                                tag: 'div',
                                classes: ['developer-card'],
                                children: [
                                    {
                                        tag: 'h3',
                                        text: developer.name,
                                        children: [
                                            {
                                                tag: 'a',
                                                children: [
                                                    {
                                                        tag: 'img',
                                                        classes: ['about-icon'],
                                                        attrs: { src: './icons/github.png' },
                                                    },
                                                ],
                                                attrs: { href: developer.github },
                                            },
                                        ],
                                    },

                                    {
                                        tag: 'div',
                                        classes: ['developer-description'],
                                        text: developer.description,
                                    },
                                ],
                            };
                        }),
                    },
                ],
            },
        ],
        attrs: { id: 'about-content' },
    });

    container.append(aboutContent);
};
