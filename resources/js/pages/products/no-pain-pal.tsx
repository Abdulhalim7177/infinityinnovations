import { Head, Link } from '@inertiajs/react';
import { Activity, Zap, CheckCircle2, Clock, ShieldAlert, Play } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import MarketingNavbar from '@/components/marketing-navbar';

export default function NoPainPal() {
    const [activeMedia, setActiveMedia] = useState({ type: 'image', url: '/images/no-pain-pal/hero.png' });
    const [isPlayingDemo, setIsPlayingDemo] = useState(false);

    const gallery = [
        { type: 'image', url: '/images/no-pain-pal/hero.png' },
        { type: 'image', url: '/images/no-pain-pal/product-1.jpeg' },
        { type: 'image', url: '/images/no-pain-pal/product-2.jpeg' },
        { type: 'image', url: '/images/no-pain-pal/logo.png' },
    ];

    const handlePlayDemo = () => {
        setIsPlayingDemo(true);
        setActiveMedia({ type: 'video', url: '/images/no-pain-pal/demo.mp4' });
    };

    return (
        <div className="min-h-screen bg-white text-neutral-900 dark:bg-[#0a0a0a] dark:text-[#EDEDEC]">
            <Head title="No Pain Pal - Instant Pain Relief" />
            
            <MarketingNavbar />

            <main className="mx-auto max-w-7xl px-6 py-32">
                <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
                    <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-brand-blue/10 px-4 py-1.5 text-sm font-medium text-brand-blue dark:bg-brand-blue/20">
                            <Activity className="h-4 w-4" />
                            Clinical Safety
                        </div>
                        <h1 className="text-5xl font-extrabold mb-6">No Pain Pal: <span className="text-gradient-painpal">No More Injection Fear.</span></h1>
                        <p className="text-xl opacity-70 mb-8 leading-relaxed">
                            A small, handheld medical device that takes away the pain of injections and cannulation using cold, vibration, and light pressure.
                        </p>
                        
                        <div className="space-y-4 mb-10">
                            {[
                                "Instant Pain Relief - Works in seconds",
                                "Drug-Free Technology - No side effects",
                                "Reusable & Safe for all ages",
                                "Perfect for clinics and home use"
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-blue/10 dark:bg-brand-sky/20">
                                        <Zap className="h-4 w-4 text-brand-blue" />
                                    </div>
                                    <span className="font-medium">{item}</span>
                                </div>
                            ))}
                        </div>

                        <div className="flex flex-wrap gap-4">
                            <button className="rounded-full bg-gradient-painpal px-8 py-4 text-lg font-bold text-white shadow-lg shadow-brand-blue/20 transition-transform hover:scale-105 active:scale-95">
                                Order Now
                            </button>
                            <button 
                                onClick={handlePlayDemo}
                                className="flex items-center gap-2 rounded-full border-2 border-brand-blue px-8 py-4 text-lg font-bold text-brand-blue transition-all hover:bg-brand-blue hover:text-white active:scale-95 dark:border-brand-sky dark:text-brand-sky dark:hover:bg-brand-sky dark:hover:text-black"
                            >
                                <Play className="h-5 w-5" />
                                Watch Demo
                            </button>
                        </div>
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
                                    {activeMedia.type === 'video' ? (
                                        <motion.video 
                                            key="video"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                            src={activeMedia.url} 
                                            controls 
                                            autoPlay 
                                            className="h-full w-full object-cover"
                                        />
                                    ) : (
                                        <motion.img 
                                            key={activeMedia.url}
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                            src={activeMedia.url} 
                                            alt="No Pain Pal" 
                                            className="h-full w-full object-cover" 
                                        />
                                    )}
                                </AnimatePresence>
                            </div>
                        </motion.div>

                        <div className="flex gap-4 overflow-x-auto pb-4">
                            {gallery.map((item, i) => (
                                <button
                                    key={i}
                                    onClick={() => {
                                        setActiveMedia(item);
                                        setIsPlayingDemo(false);
                                    }}
                                    className={`relative h-24 w-24 shrink-0 rounded-2xl overflow-hidden border-2 transition-all ${
                                        activeMedia.url === item.url 
                                            ? 'border-brand-blue ring-4 ring-brand-blue/10 dark:border-brand-sky dark:ring-brand-sky/10' 
                                            : 'border-transparent hover:border-neutral-200'
                                    }`}
                                >
                                    <img src={item.url} className="h-full w-full object-cover" />
                                    {activeMedia.url === item.url && (
                                        <div className="absolute inset-0 bg-brand-blue/10 dark:bg-brand-sky/10 flex items-center justify-center">
                                            <div className="bg-brand-blue dark:bg-brand-sky text-white dark:text-black p-1 rounded-full">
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
                        <h3 className="text-xl font-bold mb-4">How it Works</h3>
                        <p className="opacity-70 leading-relaxed">
                            Your brain can only focus on so many feelings at once. No Pain Pal floods the brain with harmless sensations of cold, vibration, and pressure, effectively "blocking" the needle prick. It's like a friendly distraction for your nerves.
                        </p>
                    </motion.div>
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="p-8 rounded-3xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800"
                    >
                        <h3 className="text-xl font-bold mb-4">Who it's For</h3>
                        <ul className="space-y-2 opacity-70">
                            <li className="flex gap-2"><span>•</span> Children who fear needles</li>
                            <li className="flex gap-2"><span>•</span> Adults with needle phobia</li>
                            <li className="flex gap-2"><span>•</span> Parents and Caregivers</li>
                            <li className="flex gap-2"><span>•</span> Medical Professionals</li>
                        </ul>
                    </motion.div>
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="p-8 rounded-3xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800"
                    >
                        <h3 className="text-xl font-bold mb-4">The Advantage</h3>
                        <p className="opacity-70 leading-relaxed">
                            Unlike numbing creams that take 30-60 minutes, No Pain Pal works instantly. It's drug-free, reusable, and allows procedures to go faster and calmer for everyone involved.
                        </p>
                    </motion.div>
                </div>

                <div className="rounded-[3rem] bg-gradient-painpal py-20 px-12 text-white relative overflow-hidden">
                    <div className="max-w-2xl relative z-10">
                        <h2 className="text-3xl font-bold mb-6">Better than Current Methods</h2>
                        <div className="grid sm:grid-cols-2 gap-8">
                            <div className="space-y-4">
                                <div className="flex items-center gap-2 text-white/60 font-bold uppercase tracking-widest text-sm">
                                    <ShieldAlert className="h-5 w-5" />
                                    Current Methods
                                </div>
                                <ul className="space-y-3 opacity-70 text-sm">
                                    <li className="flex gap-2 font-medium"><Clock className="h-4 w-4 shrink-0" /> Numbing creams: 30–60 min wait time</li>
                                    <li className="flex gap-2 font-medium"><Zap className="h-4 w-4 shrink-0" /> "Just be brave": Doesn't stop pain</li>
                                </ul>
                            </div>
                            <div className="space-y-4">
                                <div className="flex items-center gap-2 text-white font-bold">
                                    <CheckCircle2 className="h-5 w-5" />
                                    No Pain Pal
                                    <span className="text-[10px] bg-white text-brand-blue px-2 py-0.5 rounded-full uppercase tracking-tighter">Recommended</span>
                                </div>
                                <ul className="space-y-3 opacity-90 text-sm">
                                    <li className="flex gap-2 font-medium underline underline-offset-4 decoration-white/30">Works instantly on application</li>
                                    <li className="flex gap-2 font-medium underline underline-offset-4 decoration-white/30">100% drug-free and safe</li>
                                    <li className="flex gap-2 font-medium underline underline-offset-4 decoration-white/30">Reduces clinic procedure time</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <Activity className="absolute -bottom-20 -right-20 h-96 w-96 text-white/10 rotate-12" />
                </div>
            </main>
        </div>
    );
}
