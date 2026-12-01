import { isProductArray } from '../../types/productGuard';
import type { ProductCartItem } from '../../types/types';

export const getProducts = (): ProductCartItem[] => {
    const products: unknown[] = JSON.parse(localStorage.getItem('products') ?? '[]');
    return isProductArray(products) ? products : [];
};

export const setProducts = (products: ProductCartItem[]): void => {
    localStorage.setItem('products', JSON.stringify(products));
};

export const getTotalAmount = (): number => {
    return Number(localStorage.getItem('total-amount'));
};
export const setTotalAmount = (amount: number): void => {
    localStorage.setItem('total-amount', String(amount));
};
