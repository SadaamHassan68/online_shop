import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Truck, CheckCircle2, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const Checkout: React.FC = () => {
    const { cart, cartTotal, clearCart } = useApp();
    const navigate = useNavigate();
    const [isProcessing, setIsProcessing] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        address: '',
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsProcessing(true);

        // Format WhatsApp Message
        const adminPhone = "252619779941"; // Updated admin number
        const itemsList = cart.map(item => `- ${item.name} (x${item.quantity}) - $${item.price * item.quantity}`).join('%0A');
        const message = `*Dalab Cusub oo ka yimid Bahja Collection*%0A%0A` +
            `*Faahfaahinta Macmiilka:*%0A` +
            `- Magaca: ${formData.name}%0A` +
            `- Taleefanka: ${formData.phone}%0A` +
            `- Cinwaanka: ${formData.address}%0A%0A` +
            `*Agabka:*%0A${itemsList}%0A%0A` +
            `*Warta Guud:* $${cartTotal}%0A%0A` +
            `Fadlan la xiriir macmiilka si loo geeyo dalabka.`;

        const whatsappUrl = `https://wa.me/${adminPhone}?text=${message}`;

        // Simulate small delay then redirect
        setTimeout(() => {
            window.open(whatsappUrl, '_blank');
            setIsProcessing(false);
            setIsSuccess(true);
            clearCart();
        }, 1500);
    };

    if (isSuccess) {
        return (
            <div className="container mx-auto px-4 py-24 text-center">
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="inline-flex items-center justify-center w-24 h-24 bg-green-100 dark:bg-green-900/30 text-green-500 rounded-full mb-8"
                >
                    <CheckCircle2 size={48} />
                </motion.div>
                <h2 className="text-4xl font-display font-bold mb-4">Dalabkii waa la diray!</h2>
                <p className="text-slate-500 mb-8 max-w-md mx-auto">
                    Faahfaahinta dalabkaaga waxaa loo diray kooxdayada iyada oo la raacayo WhatsApp. Waxaan kula soo xiriiri doonaa dhowaan si aan u xaqiijino oo aan u qabanqaabino dhalmada.
                </p>
                <button
                    onClick={() => navigate('/')}
                    className="btn-primary text-white"
                >
                    Ku laabo Hoyga
                </button>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 md:px-6 py-12">
            <h1 className="text-4xl font-display font-bold mb-12">Dhammaystirka</h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                <form onSubmit={handleSubmit} className="space-y-10">
                    <div>
                        <h3 className="text-xl font-bold mb-6 flex items-center">
                            <Truck size={20} className="mr-2 text-brand-pink" /> Macluumaadka Rarista
                        </h3>
                        <div className="grid grid-cols-1 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Magacaaga oo Buuxa</label>
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Ku qor magacaaga oo buuxa"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full p-4 rounded-xl bg-slate-100 dark:bg-slate-900 border-none focus:ring-2 focus:ring-brand-pink text-slate-950 dark:text-white"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Lambarka Telefoonka</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    placeholder="Ku qor lambarkaaga WhatsApp"
                                    value={formData.phone}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full p-4 rounded-xl bg-slate-100 dark:bg-slate-900 border-none focus:ring-2 focus:ring-brand-pink text-slate-950 dark:text-white"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Cinwaanka Rarista</label>
                                <textarea
                                    name="address"
                                    placeholder="Magaca jidka, dhismaha, guriga, magaalada"
                                    value={formData.address}
                                    onChange={handleInputChange}
                                    required
                                    rows={3}
                                    className="w-full p-4 rounded-xl bg-slate-100 dark:bg-slate-900 border-none focus:ring-2 focus:ring-brand-pink resize-none text-slate-950 dark:text-white"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="p-6 rounded-2xl bg-brand-pink/5 border border-brand-pink/20">
                        <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 italic text-center">
                            Dalabkaaga waxaa loo diri doonaa maamulkayaga iyada oo la raacayo WhatsApp. Lacag bixinta waxaa lagu heshiin doonaa xilliga dhalmada.
                        </p>
                        <button
                            type="submit"
                            disabled={isProcessing}
                            className={`w-full py-4 rounded-full bg-slate-900 dark:bg-white dark:text-slate-900 text-white font-bold text-lg transition-all flex items-center justify-center space-x-3 ${isProcessing ? 'opacity-70 cursor-not-allowed' : 'hover:scale-105 active:scale-95'}`}
                        >
                            <MessageCircle size={22} />
                            <span>{isProcessing ? 'Lagugu wareejinayaa...' : 'Dalabka ku dir WhatsApp'}</span>
                        </button>
                    </div>
                </form>

                <div className="bg-slate-50 dark:bg-slate-900 p-10 rounded-[2.5rem] h-fit">
                    <h3 className="text-2xl font-display font-bold mb-8">Warbixinta Dalabka</h3>
                    <div className="space-y-6 mb-8 max-h-96 overflow-y-auto pr-4">
                        {cart.map(item => (
                            <div key={item.id} className="flex justify-between items-center">
                                <div className="flex items-center space-x-4">
                                    <div className="w-16 h-16 rounded-xl overflow-hidden bg-white">
                                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold">{item.name}</h4>
                                        <p className="text-xs text-slate-500">Cadadka: {item.quantity}</p>
                                    </div>
                                </div>
                                <span className="font-bold">${item.price * item.quantity}</span>
                            </div>
                        ))}
                    </div>
                    <div className="border-t border-slate-200 dark:border-slate-800 pt-6 space-y-2">
                        <div className="flex justify-between font-bold text-xl pt-4">
                            <span>Warta Guud</span>
                            <span className="gradient-text">${cartTotal}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
