import { createElement } from './createElement';
import type { Product } from '../state/types';

// interface Product {
//     id: string;
//     title: string;
//     image: string;
//     material: string;
//     subcategory: string;
//     category: string;
//     price: number;
//     rating: number;
// }

export function renderCard(product: Product): HTMLElement {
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
                        tag: 'button',
                        classes: ['product-card__btn'],
                        text: '+ Add to cart',
                        attrs: { 'data-id': String(product.id) },
                    }),
                ],
            }),
        ],
    });
}
