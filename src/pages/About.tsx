import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, ShieldCheck, Users } from 'lucide-react';

const About: React.FC = () => {
    return (
        <div className="pb-20">
            {/* Hero Section */}
            <section className="relative h-[60vh] flex items-center justify-center overflow-hidden bg-slate-900">
                <img
                    src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2000&auto=format&fit=crop"
                    alt="Nagu Saabsan"
                    className="absolute inset-0 w-full h-full object-cover opacity-60"
                />
                <div className="relative z-10 text-center text-white px-4">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-7xl font-display font-bold mb-6"
                    >
                        Sheekadeena
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl md:text-2xl text-slate-200 max-w-2xl mx-auto"
                    >
                        Awoodsiinta haweenka iyada oo loo marayo qurux iyo kalsooni tan iyo 2018.
                    </motion.p>
                </div>
            </section>

            {/* Mission Section */}
            <section className="py-24 container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl font-display font-bold mb-8">Sameynta Quruxda, Dhiirigelinta Kalsoonida</h2>
                        <p className="text-lg text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                            Bahja Collection waxaa lagu aasaasay aaminsanaanta ah in agabku uusan ahayn kaliya wax lagu daro dharka—ee ay yihiin dareen dhab ah iyo xusuusin ku saabsan qiimaha qofka.
                        </p>
                        <p className="text-lg text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                            Annagoo ku bilaabanay dukaan yar, waxaan u kornay goob ay u soo hillaabaan haweenka jecel waxyaabaha tayada leh. Saacadahayaga iyo muraayadahayaga waxaa loo xushay si taxadar leh marka loo eego tayada, naqshadda, iyo sheekada ay xanbaarsan yihiin.
                        </p>
                        <div className="grid grid-cols-2 gap-8 mt-12">
                            <div className="flex flex-col items-center p-6 bg-slate-50 dark:bg-slate-900 rounded-[2rem]">
                                <Heart className="text-brand-pink mb-4" size={32} />
                                <span className="font-bold">Rabitaan</span>
                            </div>
                            <div className="flex flex-col items-center p-6 bg-slate-50 dark:bg-slate-900 rounded-[2rem]">
                                <Sparkles className="text-brand-purple mb-4" size={32} />
                                <span className="font-bold">Qurux</span>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <img
                            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1000&auto=format&fit=crop"
                            alt="Kooxda"
                            className="rounded-[3rem] shadow-2xl shadow-brand-pink/20"
                        />
                        <div className="absolute -bottom-10 -right-10 hidden md:block w-64 h-64 bg-brand-pink/10 rounded-full -z-10"></div>
                    </motion.div>
                </div>
            </section>

            {/* Values Section */}
            <section className="py-24 bg-slate-50 dark:bg-slate-950">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-4xl font-display font-bold mb-6">Qiimahayaga Muhiimka ah</h2>
                        <p className="text-slate-600 dark:text-slate-400">Mabaadi'da haga wax kasta oo aan ka qabano Bahja Collection.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="p-10 card text-center">
                            <ShieldCheck size={48} className="text-brand-pink mx-auto mb-6" />
                            <h3 className="text-xl font-bold mb-4">Tayo aan lagu gorgortamin</h3>
                            <p className="text-slate-600 dark:text-slate-400">Waxaan si toos ah ula shaqaynaa farsamada yaqaannada si aan u hubinno in qayb kasta ay buuxisay heerarkayaga adag.</p>
                        </div>
                        <div className="p-10 card text-center">
                            <Users size={48} className="text-brand-purple mx-auto mb-6" />
                            <h3 className="text-xl font-bold mb-4">Awoodsiinta</h3>
                            <p className="text-slate-600 dark:text-slate-400">Waxaan u dabbaaldegnaa xoogga iyo quruxda haweenka meel kasta, annagoo taageerayna wax kasta oo kor u qaadaya oo dhiirigelinaya.</p>
                        </div>
                        <div className="p-10 card text-center">
                            <Heart size={48} className="text-brand-rose mx-auto mb-6" />
                            <h3 className="text-xl font-bold mb-4">Kalsoonida Macmiilka</h3>
                            <p className="text-slate-600 dark:text-slate-400">Ku qanacsanaantaada ayaa noo ah mudnaanta koowaad. Waxaan kuu fidineynaa taageero gaar ah iyo waayo-aragnimo iibsasho oo fudud.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
