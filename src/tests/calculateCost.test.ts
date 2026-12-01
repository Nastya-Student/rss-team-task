import { describe, it, vi, expect, beforeEach } from 'vitest';
import { getProducts } from '../utils/localstorage/productCart';
import { calculateCost } from '../utils/cartUtils';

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
}));

describe('total cost calculation', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('total cost with no promo code', () => {
        vi.mocked(getProducts).mockReturnValue(cart);
        expect(calculateCost()).toBe(194);
    });

    it('total cost with promo code', () => {
        vi.mocked(getProducts).mockReturnValue(cart);
        expect(calculateCost(true)).toBe(174.6);
    });

    it('total cost of empty cart', () => {
        vi.mocked(getProducts).mockReturnValue([]);
        expect(calculateCost(true)).toBe(0);
    });
});
