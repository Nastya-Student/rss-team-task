import type { Product } from '../types/types';

export const searchBracelet = (text: string): Product | null => {
    return null;
};

export const addToCart = (bracelet: Product): void => {};

export const removeFromCart = (id: string | number): void => {};

export const increaseProductsInCart = (id: string | number): void => {};

export const decreaseProductsInCart = (id: string | number): void => {};
