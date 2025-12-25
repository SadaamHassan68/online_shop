import React from 'react';
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter, MessageCircle, Send } from 'lucide-react';
import { motion } from 'framer-motion';

const Contact: React.FC = () => {
    return (
        <div className="container mx-auto px-4 md:px-6 py-12">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">Nala Soo Xiriir</h1>
                <p className="text-lg text-slate-600 dark:text-slate-400">
                    Ma qabtaa su'aal mise waxaad rabtaa inaad nala hadasho? Waxaan jeclaan lahayn inaan maqalo fikradaada.
                    Kooxdayadu waxay diyaar u yihiin inay kaa caawiyaan helitaanka agabka kugu habboon.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Contact Info */}
                <div className="lg:col-span-1 space-y-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-8 card"
                    >
                        <div className="flex items-center space-x-4 mb-6">
                            <div className="w-12 h-12 rounded-2xl bg-brand-pink/10 flex items-center justify-center text-brand-pink">
                                <Mail size={24} />
                            </div>
                            <div>
                                <h4 className="font-bold">Iimayl Noo Soo Dir</h4>
                                <p className="text-slate-500 text-sm">info@bahjacollection.com</p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-4 mb-6">
                            <div className="w-12 h-12 rounded-2xl bg-brand-purple/10 flex items-center justify-center text-brand-purple">
                                <Phone size={24} />
                            </div>
                            <div>
                                <h4 className="font-bold">Na Soo Wac</h4>
                                <p className="text-slate-500 text-sm">+252 61 9779941</p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 rounded-2xl bg-brand-rose/10 flex items-center justify-center text-brand-rose">
                                <MapPin size={24} />
                            </div>
                            <div>
                                <h4 className="font-bold">Na Soo Booqo</h4>
                                <p className="text-slate-500 text-sm">Mogadishu, Somalia</p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="p-8 card bg-gradient-to-br from-brand-pink to-brand-purple text-white"
                    >
                        <h4 className="text-xl font-bold mb-4">La Soco Safarkayaga</h4>
                        <p className="text-white/80 mb-6">Ka la soco agabkayadii ugu dambeeyay iyo talooyinka dharka baraha bulshada.</p>
                        <div className="flex space-x-4">
                            <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:scale-110 transition-transform">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:scale-110 transition-transform">
                                <Facebook size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:scale-110 transition-transform">
                                <Twitter size={20} />
                            </a>
                            <a href="https://wa.me/252619779941" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:scale-110 transition-transform">
                                <MessageCircle size={20} />
                            </a>
                        </div>
                    </motion.div>
                </div>

                {/* Contact Form */}
                <div className="lg:col-span-2">
                    <motion.form
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="p-10 card"
                    >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Magaca</label>
                                <input type="text" placeholder="Magacaaga oo buuxa" className="w-full p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border-none focus:ring-2 focus:ring-brand-pink text-slate-950 dark:text-white" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Iimayl</label>
                                <input type="email" placeholder="Cinwaankaaga iimaylka" className="w-full p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border-none focus:ring-2 focus:ring-brand-pink text-slate-950 dark:text-white" />
                            </div>
                        </div>
                        <div className="space-y-2 mb-6">
                            <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Mowduuca</label>
                            <input type="text" placeholder="Maxaan kaa caawin karnaa?" className="w-full p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border-none focus:ring-2 focus:ring-brand-pink text-slate-950 dark:text-white" />
                        </div>
                        <div className="space-y-2 mb-8">
                            <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Fariinta</label>
                            <textarea placeholder="Halkan ku qor fariintaada..." rows={6} className="w-full p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border-none focus:ring-2 focus:ring-brand-pink resize-none text-slate-950 dark:text-white"></textarea>
                        </div>
                        <button type="submit" className="btn-primary w-full md:w-auto px-12 py-4 flex items-center justify-center space-x-2 text-white">
                            <span>Dir Fariinta</span>
                            <Send size={18} />
                        </button>
                    </motion.form>
                </div>
            </div>
        </div>
    );
};

export default Contact;
