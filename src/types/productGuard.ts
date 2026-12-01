import type { Product, ProductCartItem } from './types';

export const isProduct = (obj: unknown): obj is Product => {
    if (typeof obj !== 'object') {
        return false;
    }
    if (obj === null) {
        return false;
    }

    const product = obj as Record<string, unknown>;

    const isProduct =
        (typeof product.id === 'string' || typeof product.id === 'number') &&
        typeof product.title === 'string' &&
        typeof product.category === 'string' &&
        typeof product.image === 'string' &&
        typeof product.material === 'string' &&
        typeof product.subcategory === 'string' &&
        typeof product.price === 'number' &&
        typeof product.rating === 'number' &&
        (typeof product.color === 'string' || typeof product.color === 'undefined') &&
        (typeof product.beadSize === 'string' || typeof product.beadSize === 'undefined');

    return isProduct;
};

export const isProductCartItem = (obj: unknown): obj is ProductCartItem => {
    if (typeof obj !== 'object' || obj === null) {
        return false;
    }

    const productCartItem = obj as Record<string, unknown>;

    return isProduct(productCartItem.product) && typeof productCartItem.amount === 'number';
};

export const isProductArray = (obj: unknown): obj is ProductCartItem[] => {
    return (
        typeof obj === 'object' && obj !== null && Array.isArray(obj) && obj.every((item) => isProductCartItem(item))
    );
};
