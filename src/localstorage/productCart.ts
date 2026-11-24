import { isProductArray } from '../state/productGuard';
import type { ProductCartItem } from '../state/types';

export const getProducts = (): ProductCartItem[] => {
    const products: unknown[] = JSON.parse(localStorage.getItem('products') ?? '[]');
    return isProductArray(products) ? products : [];
};

export const setProducts = (products: ProductCartItem[]): void => {
    localStorage.set('products', products);
};
