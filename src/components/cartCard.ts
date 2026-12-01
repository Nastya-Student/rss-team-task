import type { ProductCartItem } from '../types/types';
import { createElement } from './createElement';

export function renderCartCard(item: ProductCartItem): HTMLElement {
    const product = item.product;
    return createElement({
        tag: 'article',
        classes: ['product-card'],
        children: [
            createElement({
                tag: 'img',
                classes: ['product-card__image'],
                attrs: {
                    src: product.image,
                    alt: product.title,
                },
            }),
            createElement({
                tag: 'div',
                classes: ['product-card__content'],
                children: [
                    createElement({
                        tag: 'div',
                        classes: ['product-card__categories'],
                        text: product.material + ' • ' + product.subcategory,
                    }),
                    createElement({
                        tag: 'div',
                        classes: ['product-card__title-wrapper'],
                        children: [
                            createElement({
                                tag: 'h3',
                                classes: ['product-card__title'],
                                text: product.title,
                            }),
                            createElement({
                                tag: 'div',
                                classes: ['product-card__rating'],
                                text: '★'.repeat(product.rating) + '☆'.repeat(5 - product.rating),
                            }),
                        ],
                    }),
                    createElement({
                        tag: 'p',
                        classes: ['product-card__price'],
                        text: `$${product.price}`,
                    }),

                    createElement({
                        tag: 'div',
                        classes: ['product-card__btn', 'cart-item-buttons'],
                        children: [
                            {
                                tag: 'button',
                                classes: ['increase-product__btn'],
                                text: '+',
                                attrs: { 'data-id': String(product.id) },
                            },
                            { tag: 'div', text: `${item.amount}`, attrs: { id: `${product.id}` } },
                            {
                                tag: 'button',
                                classes: ['decrease-product__btn'],
                                text: '-',
                                attrs: { 'data-id': String(product.id) },
                            },
                        ],
                    }),
                ],
            }),
        ],
    });
}
