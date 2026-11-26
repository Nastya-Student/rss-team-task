interface CreateElementOptions {
    tag?: string;
    text?: string;
    classes?: string[];
    children?: Array<string | Node | CreateElementOptions>;
    attrs?: Record<string, string>;
}

export function createElement(options: CreateElementOptions = {}): HTMLElement {
    const { tag = 'div', text = '', children = [], classes = [], attrs = {} } = options;
    const element = document.createElement(tag);
    element.textContent = text;
    if (classes.length > 0) {
        element.classList.add(...classes);
    }

    Object.entries(attrs).forEach(([key, value]) => {
        element.setAttribute(key, value);
    });

    const childNodes = children.map((child) => {
        if (child instanceof Node) return child;
        if (typeof child === 'string') return document.createTextNode(child);
        return createElement(child);
    });

    element.append(...childNodes);

    return element;
}
