import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, MessageCircle } from 'lucide-react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 pt-16 pb-8">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-1">
                        <Link to="/" className="text-2xl font-display font-bold gradient-text mb-6 block">
                            Bahja Collection
                        </Link>
                        <p className="text-slate-600 dark:text-slate-400 mb-6 max-w-xs">
                            Quruxda faahfaahin kasta. Waxaan kor u qaadnaa kalsoonida haweenka annagoo siinayna agab tayo sare leh oo dhalaalaya.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="p-2 rounded-full bg-white dark:bg-slate-900 shadow-sm hover:text-brand-pink transition-colors">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="p-2 rounded-full bg-white dark:bg-slate-900 shadow-sm hover:text-brand-pink transition-colors">
                                <Facebook size={20} />
                            </a>
                            <a href="#" className="p-2 rounded-full bg-white dark:bg-slate-900 shadow-sm hover:text-brand-pink transition-colors">
                                <Twitter size={20} />
                            </a>
                            <a href="#" className="p-2 rounded-full bg-white dark:bg-slate-900 shadow-sm hover:text-brand-pink transition-colors">
                                <MessageCircle size={20} />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-display font-bold text-lg mb-6">Xiriirrada Degdegga ah</h4>
                        <ul className="space-y-4">
                            <li><Link to="/" className="text-slate-600 dark:text-slate-400 hover:text-brand-pink transition-colors">Hoyga</Link></li>
                            <li><Link to="/shop" className="text-slate-600 dark:text-slate-400 hover:text-brand-pink transition-colors">Dukaan</Link></li>
                            <li><Link to="/about" className="text-slate-600 dark:text-slate-400 hover:text-brand-pink transition-colors">Nagu Saabsan</Link></li>
                            <li><Link to="/contact" className="text-slate-600 dark:text-slate-400 hover:text-brand-pink transition-colors">Xiriir</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-display font-bold text-lg mb-6">Qaybaha</h4>
                        <ul className="space-y-4">
                            <li><Link to="/shop?category=watches" className="text-slate-600 dark:text-slate-400 hover:text-brand-pink transition-colors">Saacadaha</Link></li>
                            <li><Link to="/shop?category=glasses" className="text-slate-600 dark:text-slate-400 hover:text-brand-pink transition-colors">Muraayadaha</Link></li>
                            <li><Link to="/shop?category=featured" className="text-slate-600 dark:text-slate-400 hover:text-brand-pink transition-colors">Kuwa Cusub</Link></li>
                            <li><Link to="/shop?category=featured" className="text-slate-600 dark:text-slate-400 hover:text-brand-pink transition-colors">Kuwa loogu jecelyahay</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-display font-bold text-lg mb-6">Wargayska</h4>
                        <p className="text-slate-600 dark:text-slate-400 mb-4">
                            Is qor si aad u hesho dalabyo gaar ah iyo kuwa ugu horreeya ee ku cusub dukaanka.
                        </p>
                        <form className="flex flex-col space-y-2">
                            <input
                                type="email"
                                placeholder="Cinwaankaaga iimaylka"
                                className="px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-pink text-slate-950 dark:text-white"
                            />
                            <button type="submit" className="btn-primary w-full text-white">
                                Is Qor
                            </button>
                        </form>
                    </div>
                </div>

                <div className="border-t border-slate-200 dark:border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
                    <p>© 2025 Bahja Collection. Xuquuqda oo dhan waa la dhowray.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-brand-pink">Siyaasadda Khaaska ah</a>
                        <a href="#" className="hover:text-brand-pink">Shuruudaha Adeegga</a>
                        <a href="#" className="hover:text-brand-pink">Macluumaadka Rarista</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
