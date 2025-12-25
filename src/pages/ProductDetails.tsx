import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { useApp } from '../context/AppContext';
import { Star, Heart, ShoppingCart, ArrowLeft, Truck, ShieldCheck, RefreshCcw } from 'lucide-react';
import { motion } from 'framer-motion';

const ProductDetails: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const product = products.find(p => p.id === id);
    const { addToCart, toggleWishlist, isInWishlist } = useApp();
    const [selectedColor, setSelectedColor] = useState(product?.colors[0] || '');

    if (!product) {
        return (
            <div className="container mx-auto px-4 py-20 text-center">
                <h2 className="text-3xl font-display font-bold">Agabka lama helin</h2>
                <Link to="/shop" className="text-brand-pink hover:underline mt-4 block">Ku laabo Dukaanka</Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 md:px-6 py-12">
            <Link to="/shop" className="inline-flex items-center text-slate-500 hover:text-brand-pink mb-12 transition-colors">
                <ArrowLeft size={18} className="mr-2" /> Ku laabo Ururinta
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                {/* Product Images */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-4"
                >
                    <div className="aspect-square rounded-[2rem] overflow-hidden bg-slate-100 dark:bg-slate-900">
                        <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="grid grid-cols-4 gap-4">
                        {[...Array(4)].map((_, i) => (
                            <div key={i} className="aspect-square rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-900 border-2 border-transparent hover:border-brand-pink cursor-pointer transition-all">
                                <img src={product.image} alt={product.name} className="w-full h-full object-cover opacity-60 hover:opacity-100" />
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Product Info */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex flex-col"
                >
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <span className="text-sm font-semibold uppercase tracking-widest text-slate-400 mb-2 block">
                                {product.category === 'watches' ? 'Saacadaha' : 'Muraayadaha'}
                            </span>
                            <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">{product.name}</h1>
                        </div>
                        <button
                            onClick={() => toggleWishlist(product)}
                            className="p-3 rounded-full glass hover:bg-white dark:hover:bg-slate-800 transition-colors"
                        >
                            <Heart
                                size={24}
                                className={isInWishlist(product.id) ? 'fill-brand-pink text-brand-pink' : 'text-slate-600'}
                            />
                        </button>
                    </div>

                    <div className="flex items-center space-x-2 mb-6">
                        <div className="flex text-yellow-400">
                            {[...Array(5)].map((_, i) => (
                                <Star
                                    key={i}
                                    size={20}
                                    fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'}
                                    className={i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-slate-300'}
                                />
                            ))}
                        </div>
                        <span className="text-slate-500 font-medium">{product.rating} ({product.reviews} qiimeynta macmiisha)</span>
                    </div>

                    <div className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-pink to-brand-purple mb-8">
                        ${product.price}
                    </div>

                    <p className="text-lg text-slate-600 dark:text-slate-400 mb-10 leading-relaxed">
                        {product.description}
                    </p>

                    <div className="mb-10">
                        <h4 className="font-bold mb-4">Midabada la heli karo</h4>
                        <div className="flex space-x-4">
                            {product.colors.map(color => (
                                <button
                                    key={color}
                                    onClick={() => setSelectedColor(color)}
                                    className={`px-4 py-2 rounded-xl border-2 transition-all ${selectedColor === color
                                        ? 'border-brand-pink bg-brand-pink/5 text-brand-pink'
                                        : 'border-slate-200 dark:border-slate-800 hover:border-slate-300'
                                        }`}
                                >
                                    {color}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mb-12">
                        <button
                            onClick={() => addToCart(product)}
                            className="flex-1 btn-primary py-4 flex items-center justify-center space-x-3 text-lg text-white"
                        >
                            <ShoppingCart size={24} />
                            <span>Ku dar Kiishka Adeegga</span>
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-10 border-t border-slate-100 dark:border-slate-800">
                        <div className="flex items-center space-x-3">
                            <Truck size={24} className="text-brand-pink" />
                            <div>
                                <h5 className="font-bold text-sm">Geeynta Bilaashka ah</h5>
                                <p className="text-xs text-slate-500">Dalabyada ka sarreeya $50</p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-3">
                            <ShieldCheck size={24} className="text-brand-pink" />
                            <div>
                                <h5 className="font-bold text-sm">Damaanad 2 Sano ah</h5>
                                <p className="text-xs text-slate-500">Tayo dhab ah</p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-3">
                            <RefreshCcw size={24} className="text-brand-pink" />
                            <div>
                                <h5 className="font-bold text-sm">Soo celinta 30 Bari</h5>
                                <p className="text-xs text-slate-500">Soo celin fudud</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default ProductDetails;
