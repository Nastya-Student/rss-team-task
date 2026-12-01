export interface Bracelet extends Product {
    category: 'bracelets';
}

export interface Product {
    id: string | number;
    title: string;
    category: string;
    image: string;
    material: string;
    subcategory: string;
    price: number;
    rating: number;
    color: string;
    beadSize?: string;
}
export interface FilterState {
    subcategories: string[];
    materials: string[];
    colors: string[];
    priceRange: {
        min: number;
        max: number;
    };
}
export interface ProductCartItem {
    product: Product;
    amount: number;
}

// export interface Beads extends Product{}

// export interface charms extends Product{}
