import { Head, Link } from '@inertiajs/react';
import { Droplets, ShieldCheck, Leaf, Globe, Heart, Recycle, X, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import MarketingNavbar from '@/components/marketing-navbar';

export default function InfinityPads() {
    const [activeImage, setActiveImage] = useState('/images/infinity-pads/hero.jpeg');

    const gallery = [
        '/images/infinity-pads/hero.jpeg',
        '/images/infinity-pads/product-1.jpeg',
        '/images/infinity-pads/product-2.jpeg',
        '/images/infinity-pads/product-3.jpeg',
    ];

    return (
        <div className="min-h-screen bg-white text-neutral-900 dark:bg-[#0a0a0a] dark:text-[#EDEDEC]">
            <Head title="Infinity Reusable Pads - Sustainable Hygiene" />
            
            <MarketingNavbar />

            <main className="mx-auto max-w-7xl px-6 py-32">
                <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
                    <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-brand-moss/10 px-4 py-1.5 text-sm font-medium text-brand-moss dark:bg-brand-mint/10 dark:text-brand-mint">
                            <Leaf className="h-4 w-4" />
                            Eco-Friendly Innovation
                        </div>
                        <h1 className="text-5xl font-extrabold mb-6">Infinity Pads: <span className="text-brand-moss dark:text-brand-mint">Sustainable Protection.</span></h1>
                        <p className="text-xl opacity-70 mb-8 leading-relaxed">
                            Crafted from banana fibers, plastic waste, and fabric scraps. A cost-effective solution that addresses menstrual poverty while cleaning the environment.
                        </p>
                        
                        <div className="space-y-4 mb-10">
                            {[
                                "100% Biodegradable Core - Zero plastic waste",
                                "Cost Effective - Lasts for 2+ years",
                                "High Absorbency - For all-day confidence",
                                "Empowering Girls - Reducing absenteeism"
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-moss/10 dark:bg-brand-mint/10">
                                        <ShieldCheck className="h-4 w-4 text-brand-moss dark:text-brand-mint" />
                                    </div>
                                    <span className="font-medium">{item}</span>
                                </div>
                            ))}
                        </div>

                        <button className="rounded-full bg-brand-moss px-8 py-4 text-lg font-bold text-white shadow-lg shadow-brand-moss/20 transition-transform hover:scale-105 active:scale-95 dark:bg-brand-mint dark:text-black">
                            Shop Now
                        </button>
                    </motion.div>

                    <div className="space-y-6">
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="relative"
                        >
                            <div className="aspect-square rounded-[3rem] overflow-hidden bg-neutral-100 dark:bg-neutral-900 shadow-2xl border border-neutral-100 dark:border-neutral-800">
                                <AnimatePresence mode="wait">
                                    <motion.img 
                                        key={activeImage}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        src={activeImage} 
                                        alt="Infinity Pads" 
                                        className="h-full w-full object-cover" 
                                    />
                                </AnimatePresence>
                            </div>
                        </motion.div>

                        <div className="flex gap-4 overflow-x-auto pb-4">
                            {gallery.map((url, i) => (
                                <button
                                    key={i}
                                    onClick={() => setActiveImage(url)}
                                    className={`relative h-24 w-24 shrink-0 rounded-2xl overflow-hidden border-2 transition-all ${
                                        activeImage === url 
                                            ? 'border-brand-moss ring-4 ring-brand-moss/10 dark:border-brand-mint dark:ring-brand-mint/10' 
                                            : 'border-transparent hover:border-neutral-200'
                                    }`}
                                >
                                    <img src={url} className="h-full w-full object-cover" />
                                    {activeImage === url && (
                                        <div className="absolute inset-0 bg-brand-moss/10 dark:bg-brand-mint/10 flex items-center justify-center">
                                            <div className="bg-brand-moss dark:bg-brand-mint text-white dark:text-black p-1 rounded-full">
                                                <CheckCircle2 className="h-3 w-3" />
                                            </div>
                                        </div>
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="grid md:grid-cols-3 gap-8 mb-24">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="p-8 rounded-3xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800"
                    >
                        <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-moss/10 text-brand-moss dark:bg-brand-mint/10 dark:text-brand-mint">
                            <Recycle className="h-5 w-5" />
                        </div>
                        <h3 className="text-xl font-bold mb-4">Sustainable Loop</h3>
                        <p className="opacity-70 leading-relaxed">
                            Our pads are part of a circular economy. By upcycling agricultural waste like banana fibers and post-consumer plastic, we create high-quality hygiene products that divert waste from landfills and oceans.
                        </p>
                    </motion.div>
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="p-8 rounded-3xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800"
                    >
                        <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-moss/10 text-brand-moss dark:bg-brand-mint/10 dark:text-brand-mint">
                            <Heart className="h-5 w-5" />
                        </div>
                        <h3 className="text-xl font-bold mb-4">Social Impact</h3>
                        <p className="opacity-70 leading-relaxed">
                            Menstrual poverty forces many girls to miss school. Our reusable solution provides a reliable, long-term alternative to expensive disposables, ensuring dignity and uninterrupted education for every girl.
                        </p>
                    </motion.div>
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="p-8 rounded-3xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800"
                    >
                        <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-moss/10 text-brand-moss dark:bg-brand-mint/10 dark:text-brand-mint">
                            <Globe className="h-5 w-5" />
                        </div>
                        <h3 className="text-xl font-bold mb-4">Environmental Footprint</h3>
                        <p className="opacity-70 leading-relaxed">
                            Every reusable pad replaces hundreds of disposable ones. This significantly reduces plastic waste and environmental pollution, aligning with our mission of pioneering sustainable health solutions across Africa.
                        </p>
                    </motion.div>
                </div>

                <div className="rounded-[3rem] bg-brand-moss py-20 px-12 text-white relative overflow-hidden dark:bg-brand-mint dark:text-black">
                    <div className="max-w-3xl relative z-10">
                        <h2 className="text-4xl font-bold mb-8">Why it Matters</h2>
                        <div className="grid sm:grid-cols-2 gap-12">
                            <div className="space-y-6">
                                <h4 className="text-lg font-bold opacity-60 uppercase tracking-widest">The Problem</h4>
                                <ul className="space-y-4">
                                    <li className="flex gap-3">
                                        <X className="h-5 w-5 shrink-0 text-red-400 dark:text-red-900" />
                                        <span>Disposable pads cost money every single month.</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <X className="h-5 w-5 shrink-0 text-red-400 dark:text-red-900" />
                                        <span>Sanitary waste fills landfills and clogs drainage systems.</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <X className="h-5 w-5 shrink-0 text-red-400 dark:text-red-900" />
                                        <span>Period poverty leads to school absenteeism.</span>
                                    </li>
                                </ul>
                            </div>
                            <div className="space-y-6">
                                <h4 className="text-lg font-bold opacity-60 uppercase tracking-widest">The Infinity Solution</h4>
                                <ul className="space-y-4 font-medium">
                                    <li className="flex gap-3">
                                        <CheckCircle2 className="h-5 w-5 shrink-0" />
                                        <span>One-time cost for 2+ years of reliable protection.</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <CheckCircle2 className="h-5 w-5 shrink-0" />
                                        <span>Zero-waste production and biodegradable core.</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <CheckCircle2 className="h-5 w-5 shrink-0" />
                                        <span>Empowering girls to stay in school and reach their potential.</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <Droplets className="absolute -bottom-20 -right-20 h-96 w-96 opacity-10 rotate-12" />
                </div>
            </main>
        </div>
    );
}
