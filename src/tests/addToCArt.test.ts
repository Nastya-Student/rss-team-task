import { describe, it, vi, expect, beforeEach } from 'vitest';
import { getProducts, setProducts } from '../utils/localstorage/productCart';
import { addToCart } from '../utils/cartUtils';
import type { ProductCartItem } from '../types/types';
const cart = [
    {
        product: {
            id: '1',
            title: 'Sandalwood serenity',
            category: 'bracelets',
            subcategory: 'beaded',
            material: 'wood',
            color: 'brown',
            beadSize: '6mm',
            price: 24,
            rating: 5,
            image: './sandalwood.png',
        },
        amount: 3,
    },
    {
        product: {
            id: '2',
            title: 'Rose Quartz ritual',
            category: 'bracelets',
            subcategory: 'beaded',
            material: 'stone',
            color: 'pink',
            beadSize: '10mm',
            price: 38,
            rating: 5,
            image: './rose_quartz.png',
        },
        amount: 1,
    },
    {
        product: {
            id: '3',
            title: 'Golden hour charm',
            category: 'bracelets',
            subcategory: 'charm',
            material: 'metal',
            color: 'beige',
            beadSize: '6mm',
            price: 42,
            rating: 4,
            image: './golden_hour_charm.png',
        },
        amount: 2,
    },
];

vi.mock('../utils/localstorage/productCart', () => ({
    getProducts: vi.fn(),
    setProducts: vi.fn(),
    getTotalAmount: vi.fn(),
    setTotalAmount: vi.fn(),
}));

describe('add to cart tets', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });
    it('add a new product to cart', () => {
        vi.mocked(getProducts).mockReturnValue([...cart]);
        addToCart('4');
        const newProduct: ProductCartItem = {
            product: {
                id: '4',
                title: 'Sea glass daydream',
                category: 'bracelets',
                subcategory: 'beaded',
                material: 'glass',
                color: 'green',
                beadSize: '8mm',
                price: 32,
                rating: 5,
                image: './sea_glass.png',
            },
            amount: 1,
        };
        expect(setProducts).toHaveBeenCalledWith([...cart, newProduct]);
    });
});
