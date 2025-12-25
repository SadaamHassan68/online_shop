import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter } from 'lucide-react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import { motion, AnimatePresence } from 'framer-motion';

const Shop: React.FC = () => {
    const [searchParams] = useSearchParams();
    const categoryParam = searchParams.get('category');

    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState(categoryParam || 'all');
    const [priceRange, setPriceRange] = useState(250);
    const [sortBy, setSortBy] = useState('newest');

    const filteredProducts = useMemo(() => {
        return products.filter(product => {
            const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
            const matchesPrice = product.price <= priceRange;
            return matchesSearch && matchesCategory && matchesPrice;
        }).sort((a, b) => {
            if (sortBy === 'price-low') return a.price - b.price;
            if (sortBy === 'price-high') return b.price - a.price;
            if (sortBy === 'popular') return b.rating - a.rating;
            return 0; // newest/default
        });
    }, [searchQuery, selectedCategory, priceRange, sortBy]);

    const categories = [
        { id: 'all', name: 'Dhammaan' },
        { id: 'watches', name: 'Saacadaha' },
        { id: 'glasses', name: 'Muraayadaha' },
    ];

    return (
        <div className="container mx-auto px-4 md:px-6 py-12">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 space-y-6 md:space-y-0">
                <div>
                    <h1 className="text-4xl font-display font-bold mb-2">Adeegso Ururintayada</h1>
                    <p className="text-slate-600 dark:text-slate-400">Soo hel agabka aad ugu jeceshahay.</p>
                </div>

                <div className="relative w-full md:w-96">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                    <input
                        type="text"
                        placeholder="Raadi agabka..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 rounded-2xl bg-slate-100 dark:bg-slate-900 border-none focus:ring-2 focus:ring-brand-pink transition-all text-slate-950 dark:text-white"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
                {/* Sidebar Filters */}
                <aside className="lg:col-span-1 space-y-10">
                    <div>
                        <h3 className="font-bold text-lg mb-6 flex items-center">
                            <Filter size={18} className="mr-2" /> Qaybaha
                        </h3>
                        <div className="flex flex-col space-y-3">
                            {categories.map(cat => (
                                <button
                                    key={cat.id}
                                    onClick={() => setSelectedCategory(cat.id)}
                                    className={`text-left px-4 py-2 rounded-xl transition-all ${selectedCategory === cat.id
                                        ? 'bg-brand-pink text-white shadow-md'
                                        : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                                        }`}
                                >
                                    {cat.name}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="font-bold text-lg">Heerka Qiimaha</h3>
                            <span className="text-brand-pink font-bold">${priceRange}</span>
                        </div>
                        <input
                            type="range"
                            min="0"
                            max="250"
                            step="10"
                            value={priceRange}
                            onChange={(e) => setPriceRange(Number(e.target.value))}
                            className="w-full accent-brand-pink"
                        />
                        <div className="flex justify-between mt-2 text-xs text-slate-500">
                            <span>$0</span>
                            <span>$250</span>
                        </div>
                    </div>

                    <div>
                        <h3 className="font-bold text-lg mb-6">U kala saar</h3>
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="w-full p-3 rounded-xl bg-slate-100 dark:bg-slate-900 border-none focus:ring-2 focus:ring-brand-pink text-slate-950 dark:text-white"
                        >
                            <option value="newest">Kuwa Cusub</option>
                            <option value="price-low">Qiimaha: Hoose ilaa Sare</option>
                            <option value="price-high">Qiimaha: Sare ilaa Hoose</option>
                            <option value="popular">Kuwa loogu jecelyahay</option>
                        </select>
                    </div>
                </aside>

                {/* Product Grid */}
                <div className="lg:col-span-3">
                    <div className="flex justify-between items-center mb-8">
                        <p className="text-slate-500">Waxaa la helay {filteredProducts.length} agab ah</p>
                    </div>

                    {filteredProducts.length > 0 ? (
                        <motion.div
                            layout
                            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
                        >
                            <AnimatePresence>
                                {filteredProducts.map(product => (
                                    <motion.div
                                        key={product.id}
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <ProductCard product={product} />
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </motion.div>
                    ) : (
                        <div className="text-center py-20">
                            <div className="text-6xl mb-4">🔍</div>
                            <h3 className="text-2xl font-display font-bold mb-2">Waxba lama helin</h3>
                            <p className="text-slate-500">Isku day inaad bedesho shaandheynta ama kelmadaha aad raadinayso.</p>
                            <button
                                onClick={() => {
                                    setSearchQuery('');
                                    setSelectedCategory('all');
                                    setPriceRange(250);
                                }}
                                className="mt-6 text-brand-pink hover:underline font-semibold"
                            >
                                Masax dhammaan shaandhada
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Shop;
