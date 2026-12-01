import { createElement } from './createElement';
export const filtersPanel = createElement({
    tag: 'div',
    classes: ['filters-panel'],
    children: [
        // --- Заголовок ---
        createElement({
            tag: 'div',
            classes: ['filters-header'],
            children: [
                createElement({ tag: 'span', text: 'Filters', classes: ['filters-title'] }),
                createElement({ tag: 'button', text: 'Clear all', classes: ['btn-clear'], attrs: { type: 'button' } }),
            ],
        }),

        // --- Категория ---
        createElement({
            tag: 'div',
            classes: ['filter-group'],
            children: [
                createElement({
                    tag: 'div',
                    classes: ['filter-group-header'],
                    children: [
                        createElement({ tag: 'span', text: 'Category' }),
                        createElement({ tag: 'span', text: '−', classes: ['toggle-icon'] }),
                    ],
                }),
                // Список чекбоксов
                createElement({
                    tag: 'div',
                    classes: ['filter-options'],
                    children: [
                        // All bracelets (checked)
                        createElement({
                            tag: 'label',
                            classes: ['filter-option'],
                            children: [
                                createElement({
                                    tag: 'input',
                                    attrs: { type: 'checkbox', checked: 'true' },
                                }),
                                createElement({ tag: 'span', text: 'All bracelets', classes: ['option-text'] }),
                                createElement({ tag: 'span', text: '124', classes: ['option-count'] }),
                            ],
                        }),
                        // Beaded bracelets
                        createElement({
                            tag: 'label',
                            classes: ['filter-option'],
                            children: [
                                createElement({
                                    tag: 'input',
                                    attrs: { type: 'checkbox', name: 'subcategory', value: 'beaded' },
                                }),
                                createElement({ tag: 'span', text: 'Beaded bracelets', classes: ['option-text'] }),
                                createElement({ tag: 'span', text: '68', classes: ['option-count'] }),
                            ],
                        }),
                        // Charm bracelets
                        createElement({
                            tag: 'label',
                            classes: ['filter-option'],
                            children: [
                                createElement({
                                    tag: 'input',
                                    attrs: { type: 'checkbox', name: 'subcategory', value: 'charm' },
                                }),
                                createElement({ tag: 'span', text: 'Charm bracelets', classes: ['option-text'] }),
                                createElement({ tag: 'span', text: '32', classes: ['option-count'] }),
                            ],
                        }),
                        // Cuff & chain bracelets
                        createElement({
                            tag: 'label',
                            classes: ['filter-option'],
                            children: [
                                createElement({
                                    tag: 'input',
                                    attrs: { type: 'checkbox', name: 'subcategory', value: 'cuff' },
                                }),
                                createElement({
                                    tag: 'span',
                                    text: 'Cuff & chain bracelets',
                                    classes: ['option-text'],
                                }),
                                createElement({ tag: 'span', text: '24', classes: ['option-count'] }),
                            ],
                        }),
                    ],
                }),
            ],
        }),

        // --- Материал ---
        createElement({
            tag: 'div',
            classes: ['filter-group'],
            children: [
                createElement({
                    tag: 'div',
                    classes: ['filter-group-header'],
                    children: [
                        createElement({ tag: 'span', text: 'Material' }),
                        createElement({ tag: 'span', text: '−', classes: ['toggle-icon'] }),
                    ],
                }),
                createElement({
                    tag: 'div',
                    classes: ['filter-options'],
                    children: [
                        // Wood
                        createElement({
                            tag: 'label',
                            classes: ['filter-option'],
                            children: [
                                createElement({
                                    tag: 'input',
                                    attrs: { type: 'checkbox', name: 'material', value: 'wood' },
                                }),
                                createElement({ tag: 'span', text: 'Wood', classes: ['option-text'] }),
                                createElement({ tag: 'span', text: '28', classes: ['option-count'] }),
                            ],
                        }),
                        // Glass
                        createElement({
                            tag: 'label',
                            classes: ['filter-option'],
                            children: [
                                createElement({
                                    tag: 'input',
                                    attrs: { type: 'checkbox', name: 'material', value: 'glass' },
                                }),
                                createElement({ tag: 'span', text: 'Glass', classes: ['option-text'] }),
                                createElement({ tag: 'span', text: '36', classes: ['option-count'] }),
                            ],
                        }),
                        // Natural stone
                        createElement({
                            tag: 'label',
                            classes: ['filter-option'],
                            children: [
                                createElement({
                                    tag: 'input',
                                    attrs: { type: 'checkbox', name: 'material', value: 'stone' },
                                }),
                                createElement({ tag: 'span', text: 'Natural stone', classes: ['option-text'] }),
                                createElement({ tag: 'span', text: '42', classes: ['option-count'] }),
                            ],
                        }),
                        // Metal
                        createElement({
                            tag: 'label',
                            classes: ['filter-option'],
                            children: [
                                createElement({
                                    tag: 'input',
                                    attrs: { type: 'checkbox', name: 'material', value: 'metal' },
                                }),
                                createElement({ tag: 'span', text: 'Metal', classes: ['option-text'] }),
                                createElement({ tag: 'span', text: '18', classes: ['option-count'] }),
                            ],
                        }),
                    ],
                }),
            ],
        }),

        // --- Цена ---
        createElement({
            tag: 'div',
            classes: ['filter-group'],
            children: [
                createElement({
                    tag: 'div',
                    classes: ['filter-group-header'],
                    children: [
                        createElement({ tag: 'span', text: 'Price range' }),
                        createElement({ tag: 'span', text: '−', classes: ['toggle-icon'] }),
                    ],
                }),
                // Ползунок (упрощенный вариант)
                createElement({
                    tag: 'div',
                    classes: ['price-slider'],
                    children: [
                        createElement({ tag: 'div', classes: ['slider-track'] }),
                        createElement({ tag: 'div', classes: ['slider-handle', 'left'] }),
                        createElement({ tag: 'div', classes: ['slider-handle', 'right'] }),
                    ],
                }),
                // Поля ввода
                createElement({
                    tag: 'div',
                    classes: ['price-inputs'],
                    children: [
                        createElement({
                            tag: 'div',
                            classes: ['price-input-wrapper'],
                            children: [
                                createElement({ tag: 'span', text: '$', classes: ['currency-symbol'] }),
                                createElement({ tag: 'input', attrs: { type: 'text', value: '0' } }),
                            ],
                        }),
                        createElement({ tag: 'span', text: '—', classes: ['separator'] }),
                        createElement({
                            tag: 'div',
                            classes: ['price-input-wrapper'],
                            children: [
                                createElement({ tag: 'span', text: '$', classes: ['currency-symbol'] }),
                                createElement({ tag: 'input', attrs: { type: 'text', value: '100' } }),
                            ],
                        }),
                    ],
                }),
            ],
        }),

        // --- Цвет ---
        createElement({
            tag: 'div',
            classes: ['filter-group'],
            children: [
                createElement({
                    tag: 'div',
                    classes: ['filter-group-header'],
                    children: [
                        createElement({ tag: 'span', text: 'Color' }),
                        createElement({ tag: 'span', text: '−', classes: ['toggle-icon'] }),
                    ],
                }),
                createElement({
                    tag: 'div',
                    classes: ['color-options'],
                    children: [
                        // Создаем кружки цветов
                        ...['#d4c0a1', '#a67c52', '#c4b5a5', '#7d9b8a', '#e8c5c8', '#2c2c2c'].map((color) =>
                            createElement({
                                tag: 'div',
                                classes: ['color-circle'],
                                attrs: { style: `background-color: ${color};` },
                            })
                        ),
                    ],
                }),
            ],
        }),

        // --- Размер бусины ---
        createElement({
            tag: 'div',
            classes: ['filter-group'],
            children: [
                createElement({
                    tag: 'div',
                    classes: ['filter-group-header'],
                    children: [
                        createElement({ tag: 'span', text: 'Bead size' }),
                        createElement({ tag: 'span', text: '−', classes: ['toggle-icon'] }),
                    ],
                }),
                createElement({
                    tag: 'div',
                    classes: ['size-options'],
                    children: [
                        createElement({ tag: 'button', text: '4mm', classes: ['size-btn'] }),
                        createElement({ tag: 'button', text: '6mm', classes: ['size-btn', 'active'] }),
                        createElement({ tag: 'button', text: '8mm', classes: ['size-btn'] }),
                        createElement({ tag: 'button', text: '10mm', classes: ['size-btn'] }),
                    ],
                }),
            ],
        }),

        // --- В наличии ---
        createElement({
            tag: 'div',
            classes: ['filter-group', 'inline-group'],
            children: [
                createElement({ tag: 'span', text: 'In stock only' }),
                createElement({
                    tag: 'div',
                    classes: ['toggle-switch'],
                    children: [createElement({ tag: 'div', classes: ['toggle-knob'] })],
                }),
            ],
        }),

        // --- Кнопки действий ---
        createElement({
            tag: 'div',
            classes: ['filter-actions'],
            children: [
                createElement({
                    tag: 'button',
                    text: 'Apply filters',
                    classes: ['btn-apply'],
                    attrs: { type: 'button' },
                }),
                createElement({ tag: 'button', text: 'Reset', classes: ['btn-reset'], attrs: { type: 'button' } }),
            ],
        }),
    ],
});
