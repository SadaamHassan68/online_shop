export interface Product {
    id: string;
    name: string;
    category: 'watches' | 'glasses';
    price: number;
    description: string;
    image: string;
    colors: string[];
    rating: number;
    reviews: number;
    featured?: boolean;
}

export const products: Product[] = [
    {
        id: 'w1',
        name: 'Rose Gold Elegance',
        category: 'watches',
        price: 120,
        description: 'A timeless rose gold watch with a minimalist dial and mesh strap. Perfect for any occasion.',
        image: 'https://images.unsplash.com/photo-1524592091214-8c97af7c405a?q=80&w=1000&auto=format&fit=crop',
        colors: ['Rose Gold', 'Silver'],
        rating: 4.8,
        reviews: 124,
        featured: true
    },
    {
        id: 'w2',
        name: 'Stellar Night Watch',
        category: 'watches',
        price: 150,
        description: 'A deep blue dial watch with celestial details and a genuine leather strap.',
        image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1000&auto=format&fit=crop',
        colors: ['Navy', 'Black'],
        rating: 4.9,
        reviews: 89,
        featured: true
    },
    {
        id: 'g1',
        name: 'Vintage Cat-Eye',
        category: 'glasses',
        price: 85,
        description: 'Classic cat-eye sunglasses with a modern twist. UV400 protection and lightweight frame.',
        image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=1000&auto=format&fit=crop',
        colors: ['Tortoise', 'Black'],
        rating: 4.7,
        reviews: 56,
        featured: true
    },
    {
        id: 'g2',
        name: 'Modern Aviators',
        category: 'glasses',
        price: 95,
        description: 'Sleek aviator sunglasses with gradient lenses. Italian design and premium build.',
        image: 'https://images.unsplash.com/photo-1511499767390-a73359580ca4?q=80&w=1000&auto=format&fit=crop',
        colors: ['Gold', 'Silver'],
        rating: 4.6,
        reviews: 42
    },
    {
        id: 'w3',
        name: 'Pearl White Minimal',
        category: 'watches',
        price: 110,
        description: 'Clean white dial watch with a genuine white leather strap. Effortless beauty.',
        image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=1000&auto=format&fit=crop',
        colors: ['White'],
        rating: 4.5,
        reviews: 38
    },
    {
        id: 'g3',
        name: 'Pastel Dream Frames',
        category: 'glasses',
        price: 75,
        description: 'Soft pink transparent frames with matching lenses. Add a touch of color to your day.',
        image: 'https://images.unsplash.com/photo-1508296636969-cd3b138a0c4f?q=80&w=1000&auto=format&fit=crop',
        colors: ['Pink', 'Peach'],
        rating: 4.8,
        reviews: 29
    },
    {
        id: 'w4',
        name: 'Diamond Mesh Watch',
        category: 'watches',
        price: 195,
        description: 'Luxury watch featuring a diamond-studded bezel and premium steel mesh strap.',
        image: 'https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?q=80&w=1000&auto=format&fit=crop',
        colors: ['Gold', 'Silver'],
        rating: 5.0,
        reviews: 15
    },
    {
        id: 'g4',
        name: 'Retro Round Sunglasses',
        category: 'glasses',
        price: 80,
        description: 'Bohemian style round sunglasses with rose gold frames.',
        image: 'https://images.unsplash.com/photo-1577803645773-f96470509666?q=80&w=1000&auto=format&fit=crop',
        colors: ['Rose Gold', 'Gold'],
        rating: 4.7,
        reviews: 67
    }
];
