import type { Product } from '../types/types';
import products from '../data/products.json' with { type: 'json' };

export const searchBracelets = (text: string): Product[] => {
    return products.filter((item) => item.title.includes(text));
};
