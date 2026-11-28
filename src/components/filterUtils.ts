import type { Product, FilterState } from '../state/types';

export function filterProducts(products: Product[], filters: FilterState): Product[] {
    return products.filter((product) => {
        if (filters.subcategories.length > 0) {
            if (!filters.subcategories.includes(product.subcategory)) {
                return false;
            }
        }

        if (filters.materials.length > 0) {
            const productMaterial = product.material.toLowerCase();
            if (!filters.materials.includes(productMaterial)) {
                return false;
            }
        }

        if (product.price < filters.priceRange.min || product.price > filters.priceRange.max) {
            return false;
        }

        if (filters.colors.length > 0) {
            const productColor = product.color.toLowerCase();
            if (!filters.colors.includes(productColor)) {
                return false;
            }
        }

        return true;
    });
}
