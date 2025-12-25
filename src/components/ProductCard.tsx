import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { type Product } from '../data/products';
import { useApp } from '../context/AppContext';

interface ProductCardProps {
    product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
    const { addToCart, toggleWishlist, isInWishlist } = useApp();

    return (
        <motion.div
            whileHover={{ y: -10 }}
            className="card group"
        >
            <div className="relative aspect-square overflow-hidden bg-slate-100 dark:bg-slate-800">
                <Link to={`/product/${product.id}`}>
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                </Link>
                <button
                    onClick={() => toggleWishlist(product)}
                    className="absolute top-4 right-4 p-2 rounded-full glass hover:bg-white dark:hover:bg-slate-900 transition-colors shadow-sm"
                >
                    <Heart
                        size={18}
                        className={isInWishlist(product.id) ? 'fill-brand-pink text-brand-pink' : 'text-slate-600'}
                    />
                </button>
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <button
                        onClick={() => addToCart(product)}
                        className="w-full btn-primary !py-2 flex items-center justify-center space-x-2"
                    >
                        <ShoppingCart size={16} />
                        <span>Ku dar Kiishka</span>
                    </button>
                </div>
            </div>

            <div className="p-4">
                <div className="flex justify-between items-start mb-1">
                    <Link to={`/product/${product.id}`}>
                        <h3 className="font-display font-bold text-lg hover:text-brand-pink transition-colors line-clamp-1">
                            {product.name}
                        </h3>
                    </Link>
                    <span className="font-bold text-slate-800 dark:text-white">${product.price}</span>
                </div>
                <div className="flex items-center space-x-1 mb-2">
                    <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                            <Star
                                key={i}
                                size={14}
                                fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'}
                                className={i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-slate-300'}
                            />
                        ))}
                    </div>
                    <span className="text-xs text-slate-500">({product.reviews})</span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                    {product.description}
                </p>
            </div>
        </motion.div>
    );
};

export default ProductCard;
