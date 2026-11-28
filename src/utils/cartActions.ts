/* eslint-disable @typescript-eslint/no-unused-vars */
import { getProducts, getTotalAmount, setProducts, setTotalAmount } from './localstorage/productCart';
import products from '../data/products.json' with { type: 'json' };
import { isProduct } from '../types/productGuard';
import type { ProductCartItem } from '../types/types';

export const addToCart = (id: string): void => {
    const cartProducts = getProducts();
    const productItem = cartProducts.find((item) => item.product.id === id);
    if (productItem) {
        productItem.amount += 1;
        setProducts(cartProducts);
    } else {
        const product = products.find((item) => item.id === id);
        if (isProduct(product)) {
            const newProductItem: ProductCartItem = { product: product, amount: 1 };
            cartProducts.push(newProductItem);
            setProducts(cartProducts);
        }
    }
    const totalAmount = getTotalAmount();
    setTotalAmount(totalAmount + 1);
};

export const removeFromCart = (id: string | number): void => {};

export const increaseProductsInCart = (id: string | number): void => {
    const cartProducts = getProducts();
    const productItem = cartProducts.find((item) => item.product.id === id);
    if (productItem) {
        productItem.amount += 1;
        setProducts(cartProducts);
        const totalAmount = getTotalAmount();
        setTotalAmount(totalAmount + 1);
    }
};

export const decreaseProductsInCart = (id: string | number): void => {
    const cartProducts = getProducts();
    const productItem = cartProducts.find((item) => item.product.id === id);
    if (productItem) {
        productItem.amount -= 1;
        if (productItem.amount <= 0) {
            productItem.amount = 0;
        }
        setProducts(cartProducts);
        const totalAmount = getTotalAmount();
        setTotalAmount(totalAmount - 1);
    }
};

export const calculateCost = (): number => {
    const cartItems = getProducts();
    return cartItems.reduce((acc, currentValue) => {
        return acc + currentValue.product.price * currentValue.amount;
    }, 0);
};
