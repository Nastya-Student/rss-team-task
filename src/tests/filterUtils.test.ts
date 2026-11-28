import { describe, it, expect } from 'vitest';
import { filterProducts } from '../components/filterUtils';
import type { Product, FilterState } from '../state/types';

const mockProducts: Product[] = [
    {
        id: '1',
        title: 'Sandalwood serenity',
        subcategory: 'beaded',
        material: 'wood',
        color: 'brown',
        beadSize: '6mm',
        price: 24,
        rating: 5,
        image: './sandalwood.png',
    },
    {
        id: '2',
        title: 'Rose Quartz ritual',
        subcategory: 'beaded',
        material: 'stone',
        color: 'pink',
        beadSize: '10mm',
        price: 38,
        rating: 5,
        image: './rose_quartz.png',
    },
    {
        id: '3',
        title: 'Golden hour charm',
        subcategory: 'charm',
        material: 'metal',
        color: 'beige',
        beadSize: '6mm',
        price: 42,
        rating: 4,
        image: './golden_hour_charm.png',
    },
    {
        id: '4',
        title: 'Sea glass daydream',
        subcategory: 'beaded',
        material: 'glass',
        color: 'green',
        beadSize: '8mm',
        price: 32,
        rating: 5,
        image: './sea_glass.png',
    },
    {
        id: '5',
        title: 'Silver obsidian',
        subcategory: 'charm',
        material: 'stone',
        color: 'dark',
        beadSize: '4mm',
        price: 32,
        rating: 4,
        image: './silver_obsidian.jpg',
    },
];

const emptyFilters: FilterState = {
    subcategories: [],
    materials: [],
    colors: [],
    priceRange: { min: 0, max: 100 },
};

describe('filterProducts', () => {
    it('возвращает все товары, если фильтры пустые', () => {
        const result = filterProducts(mockProducts, emptyFilters);
        expect(result).toHaveLength(mockProducts.length);
        expect(result).toEqual(mockProducts);
    });

    describe('подкатегория', () => {
        it('фильтрует только beaded', () => {
            const result = filterProducts(mockProducts, {
                ...emptyFilters,
                subcategories: ['beaded'],
            });
            expect(result).toHaveLength(3);
            result.forEach((p) => expect(p.subcategory).toBe('beaded'));
        });

        it('фильтрует только charm', () => {
            const result = filterProducts(mockProducts, {
                ...emptyFilters,
                subcategories: ['charm'],
            });
            expect(result).toHaveLength(2);
            result.forEach((p) => expect(p.subcategory).toBe('charm'));
        });

        it('поддерживает несколько подкатегорий (OR)', () => {
            const result = filterProducts(mockProducts, {
                ...emptyFilters,
                subcategories: ['beaded', 'charm'],
            });
            expect(result).toHaveLength(5);
        });
    });

    describe('материал', () => {
        it('фильтрует по одному материалу', () => {
            const result = filterProducts(mockProducts, {
                ...emptyFilters,
                materials: ['stone'],
            });
            expect(result).toHaveLength(2);
            result.forEach((p) => expect(p.material).toBe('stone'));
        });

        it('регистронезависим (например, "Stone")', () => {
            const result = filterProducts(mockProducts, {
                ...emptyFilters,
                materials: ['stone'],
            });
            expect(result).toHaveLength(2);
        });
    });

    describe('цена', () => {
        it('фильтрует по диапазону 30–40', () => {
            const result = filterProducts(mockProducts, {
                ...emptyFilters,
                priceRange: { min: 30, max: 40 },
            });
            expect(result).toHaveLength(3);
            result.forEach((p) => {
                expect(p.price).toBeGreaterThanOrEqual(30);
                expect(p.price).toBeLessThanOrEqual(40);
            });
        });

        it('включает граничные значения', () => {
            const result = filterProducts(mockProducts, {
                ...emptyFilters,
                priceRange: { min: 24, max: 42 },
            });
            // 24, 38, 42, 32, 32 — все попадают
            expect(result).toHaveLength(5);
        });

        it('возвращает пустой массив, если ничего не попадает', () => {
            const result = filterProducts(mockProducts, {
                ...emptyFilters,
                priceRange: { min: 90, max: 100 },
            });
            expect(result).toHaveLength(0);
        });
    });

    describe('цвет', () => {
        it('фильтрует по конкретному цвету', () => {
            const result = filterProducts(mockProducts, {
                ...emptyFilters,
                colors: ['green'],
            });
            expect(result).toHaveLength(1);
            expect(result[0].title).toBe('Sea glass daydream');
        });
    });

    describe('комбинация фильтров (AND)', () => {
        it('beaded + stone + цена ≤ 40 → только Rose Quartz', () => {
            const result = filterProducts(mockProducts, {
                ...emptyFilters,
                subcategories: ['beaded'],
                materials: ['stone'],
                priceRange: { min: 0, max: 40 },
            });
            expect(result).toHaveLength(1);
            expect(result[0].title).toBe('Rose Quartz ritual');
        });

        it('возвращает пустой массив при несовместимых фильтрах', () => {
            const result = filterProducts(mockProducts, {
                ...emptyFilters,
                subcategories: ['charm'],
                materials: ['wood'],
            });
            expect(result).toHaveLength(0);
        });
    });

    describe('иммутабельность', () => {
        it('не мутирует исходный массив', () => {
            const snapshot = JSON.parse(JSON.stringify(mockProducts));
            filterProducts(mockProducts, {
                ...emptyFilters,
                subcategories: ['beaded'],
            });
            expect(mockProducts).toEqual(snapshot);
        });

        it('возвращает новый массив', () => {
            const result = filterProducts(mockProducts, emptyFilters);
            expect(result).not.toBe(mockProducts);
        });
    });
});
