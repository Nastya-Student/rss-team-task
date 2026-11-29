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
        if (!isProduct(product)) {
            return;
        }
        const newProductItem: ProductCartItem = { product: product, amount: 1 };
        cartProducts.push(newProductItem);
        setProducts(cartProducts);
    }
    const totalAmount = getTotalAmount();
    setTotalAmount(totalAmount + 1);
};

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
        const totalAmount = getTotalAmount();
        if (productItem.amount > 0) {
            setTotalAmount(totalAmount - 1);
        }
        productItem.amount -= 1;
        if (productItem.amount <= 0) {
            productItem.amount = 0;
        }
        setProducts(cartProducts);
    }
};

export const calculateCost = (promocode: boolean = false): number => {
    const cartItems = getProducts();
    let fullCost = cartItems.reduce((acc, currentValue) => {
        return acc + currentValue.product.price * currentValue.amount;
    }, 0);
    if (promocode) {
        fullCost = fullCost - fullCost * 0.1;
    }
    return fullCost;
};

export const clearCart = (): void => {
    setProducts([]);
    setTotalAmount(0);
};
