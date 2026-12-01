import { createElement } from './createElement';

interface CreateInputOptions {
    tag?: string;
    classes?: string[];
    attrs?: Record<string, string>;
    placeholder?: string;
    required?: boolean;
}

export const createInput = (options: CreateInputOptions = {}): HTMLInputElement => {
    const input: HTMLInputElement = createElement({
        tag: 'input',
        classes: options.classes,
        attrs: options.attrs,
    }) as HTMLInputElement;
    input.placeholder = options.placeholder ?? '';
    return input;
};
