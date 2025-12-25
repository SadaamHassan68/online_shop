import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';

const Cart: React.FC = () => {
    const { cart, removeFromCart, updateQuantity, cartTotal } = useApp();

    if (cart.length === 0) {
        return (
            <div className="container mx-auto px-4 py-24 text-center">
                <div className="inline-flex items-center justify-center w-24 h-24 bg-slate-100 dark:bg-slate-900 rounded-full mb-8">
                    <ShoppingBag size={40} className="text-slate-400" />
                </div>
                <h2 className="text-3xl font-display font-bold mb-4">Kiishkaaga adeeggu waa madhan yahay</h2>
                <p className="text-slate-500 mb-8 max-w-md mx-auto">
                    Waxay u muuqataa in aadan wali waxba ku darin kiishkaaga. Aan kuu helno wax qurux badan!
                </p>
                <Link to="/shop" className="btn-primary inline-flex items-center text-white">
                    Bilow Adeegsiga <ArrowRight size={20} className="ml-2" />
                </Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 md:px-6 py-12">
            <h1 className="text-4xl font-display font-bold mb-12">Kiishka Adeegga</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Cart Items */}
                <div className="lg:col-span-2 space-y-6">
                    <AnimatePresence>
                        {cart.map(item => (
                            <motion.div
                                key={item.id}
                                layout
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, x: -100 }}
                                className="flex flex-col sm:flex-row items-center bg-white dark:bg-slate-900 p-6 rounded-[2rem] shadow-sm border border-slate-100 dark:border-slate-800"
                            >
                                <div className="w-24 h-24 rounded-2xl overflow-hidden bg-slate-50 mb-4 sm:mb-0">
                                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                </div>

                                <div className="sm:ml-6 flex-grow text-center sm:text-left">
                                    <div className="flex flex-col sm:flex-row justify-between mb-2">
                                        <h3 className="font-bold text-lg">{item.name}</h3>
                                        <span className="font-bold text-brand-pink">${item.price}</span>
                                    </div>
                                    <p className="text-xs text-slate-500 mb-4 uppercase tracking-wider">{item.category}</p>

                                    <div className="flex items-center justify-center sm:justify-start space-x-4">
                                        <div className="flex items-center bg-slate-100 dark:bg-slate-800 rounded-lg">
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                className="p-2 hover:text-brand-pink"
                                            >
                                                <Minus size={16} />
                                            </button>
                                            <span className="w-8 text-center font-bold">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                className="p-2 hover:text-brand-pink"
                                            >
                                                <Plus size={16} />
                                            </button>
                                        </div>
                                        <button
                                            onClick={() => removeFromCart(item.id)}
                                            className="text-slate-400 hover:text-red-500 transition-colors"
                                        >
                                            <Trash2 size={20} />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                {/* Order Summary */}
                <div className="lg:col-span-1">
                    <div className="bg-slate-50 dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-200 dark:border-slate-800 sticky top-24">
                        <h3 className="text-2xl font-display font-bold mb-8">Warbixinta Dalabka</h3>

                        <div className="space-y-4 mb-8">
                            <div className="flex justify-between">
                                <span className="text-slate-600">Isu-geyn</span>
                                <span className="font-bold">${cartTotal}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-slate-600">Rarista</span>
                                <span className="font-bold text-green-500">Bilaash</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-slate-600">Canshuurta</span>
                                <span className="font-bold">$0.00</span>
                            </div>
                            <div className="border-t border-slate-200 dark:border-slate-800 pt-4 flex justify-between">
                                <span className="text-lg font-bold">Warta Guud</span>
                                <span className="text-2xl font-bold gradient-text">${cartTotal}</span>
                            </div>
                        </div>

                        <Link to="/checkout" className="btn-primary w-full inline-flex justify-center items-center text-white">
                            Hadda Dhammaystir <ArrowRight size={20} className="ml-2" />
                        </Link>

                        <div className="mt-8">
                            <p className="text-xs text-slate-500 text-center flex items-center justify-center">
                                Dalab toos ah oo loo marayo WhatsApp-ka rasmiga ah ee Bahja Collection
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
