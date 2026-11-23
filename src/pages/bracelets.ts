export const renderBraceletsPage = () => {
    const main = document.querySelector('#main');
    if (!main) {
        return;
    }
    main.replaceChildren();
};
