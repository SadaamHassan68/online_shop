import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Clock, Sparkles, Star, Zap, Award } from 'lucide-react';
import { motion, type Variants } from 'framer-motion';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

const Home: React.FC = () => {
    const featuredProducts = products.filter(p => p.featured);

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 }
        }
    };

    const itemVariants: Variants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: "easeOut" }
        }
    };

    return (
        <div className="overflow-hidden">
            {/* Hero Section */}
            <section className="relative min-h-[95vh] flex items-center pt-20 overflow-hidden bg-white dark:bg-slate-950">
                {/* Decorative Elements */}
                <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-brand-pink/10 rounded-full blur-[120px] pointer-events-none"></div>
                <div className="absolute bottom-[-10%] right-[-5%] w-[30%] h-[30%] bg-brand-purple/10 rounded-full blur-[100px] pointer-events-none"></div>

                <div className="container mx-auto px-4 md:px-6 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial="hidden"
                            animate="visible"
                            variants={containerVariants}
                            className="text-left"
                        >
                            <motion.div variants={itemVariants} className="inline-flex items-center space-x-2 px-4 py-2 mb-8 text-sm font-bold tracking-wider text-brand-pink uppercase bg-brand-pink/5 border border-brand-pink/10 rounded-full">
                                <Sparkles size={16} />
                                <span>Ururinta Agabka Qaaliga ah ee 2025</span>
                            </motion.div>

                            <motion.h1 variants={itemVariants} className="text-6xl md:text-8xl font-display font-bold leading-[1.1] mb-8">
                                Hillaaca iyo Quruxdu <br />
                                <span className="gradient-text italic">waa Middaada</span>
                            </motion.h1>

                            <motion.p variants={itemVariants} className="text-xl text-slate-600 dark:text-slate-400 mb-12 max-w-xl leading-relaxed">
                                Ku raaxayso agabka ugu tayada sarreeya ee Bahja Collection. Saacadahayaga iyo muraayadahayaga waxaa loo nashqadeeyay inay kor u qaadaan quruxda haweenka casriga ah.
                            </motion.p>

                            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
                                <Link to="/shop" className="btn-primary !px-10 !py-4 shadow-2xl shadow-brand-pink/40 flex items-center justify-center text-lg text-white">
                                    Hadda Adeegso <ArrowRight size={20} className="ml-3 group-hover:translate-x-2 transition-transform" />
                                </Link>
                                <Link to="/about" className="glass !bg-transparent group px-10 py-4 rounded-full border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-white font-bold hover:bg-slate-50 dark:hover:bg-slate-900 transition-all text-center flex items-center justify-center">
                                    Sheekadeena
                                </Link>
                            </motion.div>

                            <motion.div variants={itemVariants} className="mt-16 flex items-center space-x-12">
                                <div className="text-center group cursor-default">
                                    <h4 className="text-3xl font-display font-bold group-hover:text-brand-pink transition-colors">15k+</h4>
                                    <p className="text-xs uppercase tracking-widest text-slate-500 font-bold">Macaamiisha Qaaliga ah</p>
                                </div>
                                <div className="w-px h-12 bg-slate-200 dark:bg-slate-800"></div>
                                <div className="text-center group cursor-default">
                                    <h4 className="text-3xl font-display font-bold group-hover:text-brand-purple transition-colors">4.9/5</h4>
                                    <div className="flex text-yellow-500 justify-center mt-1">
                                        <Star size={10} fill="currentColor" />
                                        <Star size={10} fill="currentColor" />
                                        <Star size={10} fill="currentColor" />
                                        <Star size={10} fill="currentColor" />
                                        <Star size={10} fill="currentColor" />
                                    </div>
                                    <p className="text-xs uppercase tracking-widest text-slate-500 font-bold mt-1">Qiimeynta</p>
                                </div>
                            </motion.div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, x: 50 }}
                            animate={{ opacity: 1, scale: 1, x: 0 }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className="relative flex justify-center lg:justify-end"
                        >
                            <div className="relative w-full max-w-[500px]">
                                {/* Main Image with Float Effect */}
                                <motion.div
                                    animate={{ y: [0, -20, 0] }}
                                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                                    className="relative z-10 rounded-[4rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(244,114,182,0.3)] aspect-[4/5]"
                                >
                                    <img
                                        src="https://m.media-amazon.com/images/I/71LJg-Kaz7L._AC_UY1000_.jpg"
                                        alt="Bahja Essence"
                                        className="w-full h-full object-cover"
                                    />
                                    {/* Glass Overlay on Image */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-brand-purple/20 to-transparent pointer-events-none"></div>
                                </motion.div>

                                {/* Floating Badge 1 */}
                                <motion.div
                                    animate={{ y: [0, 15, 0], x: [0, -10, 0] }}
                                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                                    className="absolute -bottom-10 -left-10 p-8 glass rounded-[2.5rem] shadow-2xl z-20 backdrop-blur-xl border-white/50 dark:border-white/10"
                                >
                                    <div className="flex items-center space-x-5">
                                        <div className="w-16 h-16 bg-brand-pink/20 rounded-2xl flex items-center justify-center text-brand-pink">
                                            <Award size={32} />
                                        </div>
                                        <div>
                                            <h5 className="font-bold text-lg">Ugu Cad-cad</h5>
                                            <p className="text-xs text-slate-500 font-medium">Ugu Iibiska Badnaa 2024</p>
                                        </div>
                                    </div>
                                </motion.div>

                                {/* Floating Badge 2 */}
                                <motion.div
                                    animate={{ y: [0, -15, 0], x: [0, 10, 0] }}
                                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                                    className="absolute -top-10 -right-5 p-6 glass rounded-full shadow-2xl z-20"
                                >
                                    <div className="w-20 h-20 bg-gradient-to-br from-brand-pink to-brand-purple rounded-full flex items-center justify-center text-white shadow-lg">
                                        <Zap size={32} />
                                    </div>
                                </motion.div>

                                {/* Added Secondary Floating Image */}
                                <motion.div
                                    animate={{ y: [0, 20, 0], scale: [1, 1.05, 1] }}
                                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                                    className="absolute top-1/4 -right-20 w-44 h-44 rounded-full border-8 border-white dark:border-slate-900 overflow-hidden shadow-2xl z-30 hidden xl:block"
                                >
                                    <img
                                        src="https://images.unsplash.com/photo-1576671084897-425110a24300?q=80&w=600&auto=format&fit=crop"
                                        alt="Lifestyle Jewelery"
                                        className="w-full h-full object-cover"
                                    />
                                </motion.div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Logo Marquee Section */}
            <section className="py-20 bg-slate-50 dark:bg-slate-900/50">
                <div className="container mx-auto px-4">
                    <p className="text-center text-xs uppercase tracking-[0.3em] font-black text-slate-400 mb-12">Waxaan kasoo muuqanay</p>
                    <div className="flex flex-wrap justify-center gap-12 md:gap-24 items-center opacity-40 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 duration-700">
                        <span className="font-display font-black text-3xl md:text-5xl">VOGUE</span>
                        <span className="font-display font-black text-3xl md:text-5xl">ELLE</span>
                        <span className="font-display font-black text-3xl md:text-5xl">BAZAAR</span>
                        <span className="font-display font-black text-3xl md:text-5xl">GLAMOUR</span>
                    </div>
                </div>
            </section>

            {/* Featured Products Collection */}
            <section className="py-32 relative">
                <div className="absolute top-0 right-0 w-[30%] h-[30%] bg-brand-pink/5 blur-[100px] rounded-full"></div>

                <div className="container mx-auto px-4 md:px-6 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="flex flex-col md:flex-row justify-between items-end mb-20 space-y-6 md:space-y-0"
                    >
                        <div className="max-w-2xl">
                            <h2 className="text-5xl md:text-6xl font-display font-bold mb-6">Agabka <span className="gradient-text italic">aan laga maarmin</span></h2>
                            <p className="text-lg text-slate-500 dark:text-slate-400 border-l-4 border-brand-pink pl-6">Sahmi agabka ay macaamiisheena ugu jecelyihiin hadda. Nashqado aan duugoobayn oo loogu talagalay qaab nololeedka casriga ah.</p>
                        </div>
                        <Link to="/shop" className="group text-brand-pink font-black uppercase text-sm tracking-widest flex items-center hover:scale-105 transition-transform">
                            Arag Dhammaan <ArrowRight size={20} className="ml-3 group-hover:translate-x-3 transition-transform" />
                        </Link>
                    </motion.div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                        {featuredProducts.map((product, index) => (
                            <motion.div
                                key={product.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <ProductCard product={product} />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Magazine Style Category Section */}
            <section className="py-32 bg-slate-950 text-white overflow-hidden">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                        {/* Watches Category */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="lg:col-span-7 relative group h-[600px] rounded-[4rem] overflow-hidden"
                        >
                            <img
                                src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1500&auto=format&fit=crop"
                                alt="Watches Collection"
                                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
                            <div className="absolute bottom-16 left-16 right-16">
                                <span className="inline-block px-4 py-1 bg-brand-pink text-xs font-black tracking-widest uppercase rounded-full mb-6">Kuwa Cusub</span>
                                <h3 className="text-5xl md:text-7xl font-display font-bold mb-6 leading-tight">Saacado <br />Casri ah</h3>
                                <p className="text-white/60 mb-10 max-w-md text-lg">Qurux ku wareegsan gacantaada. Soo hel saacadihii ugu dambeeyay ee aan soo saarnay.</p>
                                <Link to="/shop?category=watches" className="inline-flex items-center px-8 py-4 bg-white text-black font-black uppercase text-sm rounded-full hover:bg-brand-pink hover:text-white transition-all">
                                    Adeegso Saacadaha <ArrowRight size={18} className="ml-3" />
                                </Link>
                            </div>
                        </motion.div>

                        {/* Glasses Category */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="lg:col-span-5 relative group h-[600px] rounded-[4rem] overflow-hidden"
                        >
                            <img
                                src="https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=1500&auto=format&fit=crop"
                                alt="Glasses Collection"
                                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-brand-purple/90 via-brand-purple/20 to-transparent"></div>
                            <div className="absolute bottom-16 left-16 right-16">
                                <span className="inline-block px-4 py-1 bg-white text-black text-xs font-black tracking-widest uppercase rounded-full mb-6">Hagaha Qaabka</span>
                                <h3 className="text-5xl font-display font-bold mb-6">Muraayado <br />Naqshaysan</h3>
                                <p className="text-white/60 mb-10 text-lg">Dunida ku arag muraayado qaali ah.</p>
                                <Link to="/shop?category=glasses" className="inline-flex items-center px-8 py-4 bg-transparent border-2 border-white/30 text-white font-black uppercase text-sm rounded-full hover:bg-white hover:text-black transition-all">
                                    Adeegso Muraayadaha <ArrowRight size={18} className="ml-3" />
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Premium CTA Section */}
            <section className="py-32 relative">
                <div className="container mx-auto px-4 md:px-6">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="relative rounded-[5rem] overflow-hidden bg-slate-950 p-16 md:p-32 text-center shadow-[0_50px_100px_-20px_rgba(168,85,247,0.4)]"
                    >
                        {/* Animated Background for CTA */}
                        <div className="absolute inset-0">
                            <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-[radial-gradient(circle_at_center,rgba(244,114,182,0.15),transparent_40%)]"></div>
                        </div>

                        <div className="relative z-10 max-w-4xl mx-auto">
                            <motion.div
                                animate={{ rotate: [0, 360] }}
                                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                className="inline-block mb-10"
                            >
                                <Sparkles size={64} className="text-brand-pink opacity-50" />
                            </motion.div>

                            <h2 className="text-5xl md:text-8xl font-display font-bold text-white mb-10 leading-[1.1]">
                                Sarre u qaad <br />
                                <span className="gradient-text italic">Quruxdaada Dhabta ah</span>
                            </h2>

                            <p className="text-slate-400 mb-16 text-xl md:text-2xl leading-relaxed max-w-2xl mx-auto font-medium">
                                Ku soo biir macaamiisha <span className="text-white font-bold">Bahja Collection</span> oo noqo qofka ugu horreeya ee xirta agabka qaaliga ah.
                            </p>

                            <Link to="/shop" className="btn-primary !px-16 !py-6 text-xl shadow-2xl flex items-center justify-center w-full md:w-fit mx-auto text-white">
                                Hadda Nagu Soo Biir <ArrowRight size={24} className="ml-4" />
                            </Link>

                            <div className="mt-16 flex justify-center space-x-10 text-white/40">
                                <div className="flex items-center space-x-3">
                                    <ShieldCheck size={20} className="text-brand-pink" />
                                    <span className="text-xs uppercase font-black tracking-widest">Dhoofinta Caalamka</span>
                                </div>
                                <div className="flex items-center space-x-3">
                                    <Clock size={20} className="text-brand-purple" />
                                    <span className="text-xs uppercase font-black tracking-widest">Adeeg joogto ah</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Home;
