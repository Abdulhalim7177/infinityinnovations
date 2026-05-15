import { Head, Link, usePage, router } from '@inertiajs/react';
import { dashboard, login, register } from '@/routes';
import { 
    ArrowRight, 
    Leaf, 
    ShieldCheck, 
    Zap, 
    Globe, 
    Heart, 
    Droplets,
    Activity,
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import MarketingNavbar from '@/components/marketing-navbar';
import AppLogoIcon from '@/components/app-logo-icon';

export default function Welcome({
    canRegister = true,
}: {
    canRegister?: boolean;
}) {
    const { auth } = usePage().props;
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Impact', href: '#impact' },
        { name: 'Mission', href: '#mission' },
    ];

    const products = [
        { name: 'No Pain Pal', href: '/nopainpal', icon: Activity, color: 'text-brand-blue' },
        { name: 'Infinity Pads', href: '/infinitypads', icon: Droplets, color: 'text-brand-pink' },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <div className="min-h-screen bg-white text-[#1b1b18] selection:bg-brand-moss selection:text-white dark:bg-[#0a0a0a] dark:text-[#EDEDEC]">
            <Head title="Sustainable Health Solutions" />

            <MarketingNavbar />

            {/* Hero Section */}
            <section className="relative flex min-h-screen items-center justify-center overflow-hidden pt-20">
                <div className="absolute top-0 left-1/2 -z-10 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-brand-moss/5 blur-[120px] dark:bg-brand-mint/5" />
                
                <motion.div 
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={containerVariants}
                    className="mx-auto max-w-7xl px-6 text-center"
                >
                    <motion.div 
                        variants={itemVariants}
                        className="mb-6 inline-flex items-center gap-2 rounded-full bg-brand-moss/10 px-4 py-1.5 text-sm font-medium text-brand-moss dark:bg-brand-mint/10 dark:text-brand-mint"
                    >
                        <Leaf className="h-4 w-4" />
                        Eco-Friendly Health Innovation
                    </motion.div>
                    <motion.h1 
                        variants={itemVariants}
                        className="mb-6 text-5xl font-extrabold tracking-tight sm:text-7xl lg:text-8xl"
                    >
                        Sustainable Health, <br />
                        <span className="text-brand-moss dark:text-brand-mint">Redefined for Africa.</span>
                    </motion.h1>
                    <motion.p 
                        variants={itemVariants}
                        className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed opacity-70 sm:text-xl"
                    >
                        Pioneering eco-friendly menstrual hygiene and pain relief solutions with a focus on community empowerment and environmental sustainability.
                    </motion.p>
                    <motion.div 
                        variants={itemVariants}
                        className="flex flex-col items-center justify-center gap-4 sm:flex-row"
                    >
                        <a 
                            href="#products" 
                            className="group flex items-center gap-2 rounded-full bg-brand-moss px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-brand-moss/20 transition-all hover:scale-105 hover:shadow-xl active:scale-95 dark:bg-brand-mint dark:text-black"
                        >
                            Discover Our Products
                            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                        </a>
                        <a 
                            href="#mission" 
                            className="rounded-full border border-neutral-200 bg-white/50 px-8 py-4 text-lg font-semibold backdrop-blur-sm transition-all hover:bg-white active:scale-95 dark:border-neutral-800 dark:bg-black/50 dark:hover:bg-black"
                        >
                            Our Mission
                        </a>
                    </motion.div>
                </motion.div>
            </section>

            {/* Products Bento Grid */}
            <section id="products" className="py-24 lg:py-32">
                <div className="mx-auto max-w-7xl px-6">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-16 text-center"
                    >
                        <h2 className="mb-4 text-3xl font-bold sm:text-4xl">Flagship Innovations</h2>
                        <p className="mx-auto max-w-xl opacity-60">Technologically advanced, environmentally conscious health solutions for a better tomorrow.</p>
                    </motion.div>

                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
                        {/* Infinity Reusable Pad */}
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            onClick={() => router.visit('/infinitypads')}
                            className="group relative overflow-hidden rounded-3xl bg-white shadow-sm transition-all hover:shadow-xl dark:bg-[#161615] cursor-pointer"
                        >
                            <div className="aspect-video w-full overflow-hidden bg-neutral-100 dark:bg-neutral-900">
                                <img 
                                    src="/images/infinity-pads/hero.jpeg" 
                                    alt="Infinity Reusable Pad" 
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                            </div>
                            <div className="p-8">
                                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-pink/10 text-brand-pink">
                                    <Droplets className="h-6 w-6" />
                                </div>
                                <h3 className="mb-4 text-2xl font-bold">Infinity Reusable Pad</h3>
                                <p className="mb-6 opacity-70">
                                    Crafted from banana fibers, plastic waste, and fabric scraps. A cost-effective, high-performance solution that addresses menstrual poverty while cleaning the environment.
                                </p>
                                <ul className="mb-8 grid gap-3 text-sm font-medium sm:grid-cols-2">
                                    <li className="flex items-center gap-2 text-brand-pink">
                                        <ShieldCheck className="h-4 w-4" />
                                        <span className="text-foreground">100% Biodegradable Core</span>
                                    </li>
                                    <li className="flex items-center gap-2 text-brand-pink">
                                        <ShieldCheck className="h-4 w-4" />
                                        <span className="text-foreground">Plastic-Neutral Production</span>
                                    </li>
                                    <li className="flex items-center gap-2 text-brand-pink">
                                        <ShieldCheck className="h-4 w-4" />
                                        <span className="text-foreground">High Absorbency Fiber</span>
                                    </li>
                                    <li className="flex items-center gap-2 text-brand-pink">
                                        <ShieldCheck className="h-4 w-4" />
                                        <span className="text-foreground">Reusable for 2+ Years</span>
                                    </li>
                                </ul>
                                <div className="flex gap-4">
                                    <img src="/images/infinity-pads/product-1.jpeg" alt="Detail 1" className="h-16 w-16 rounded-lg object-cover" />
                                    <img src="/images/infinity-pads/product-2.jpeg" alt="Detail 2" className="h-16 w-16 rounded-lg object-cover" />
                                    <img src="/images/infinity-pads/product-3.jpeg" alt="Detail 3" className="h-16 w-16 rounded-lg object-cover" />
                                </div>
                            </div>
                        </motion.div>

                        {/* No Pain Pal */}
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            onClick={() => router.visit('/nopainpal')}
                            className="group relative overflow-hidden rounded-3xl bg-white shadow-sm transition-all hover:shadow-xl dark:bg-[#161615] cursor-pointer"
                        >
                            <div className="aspect-video w-full overflow-hidden bg-neutral-100 dark:bg-neutral-900">
                                <img 
                                    src="/images/no-pain-pal/hero.png" 
                                    alt="No Pain Pal" 
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                            </div>
                            <div className="p-8">
                                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-blue/10 text-brand-blue">
                                    <Activity className="h-6 w-6" />
                                </div>
                                <h3 className="mb-4 text-2xl font-bold">No Pain Pal</h3>
                                <p className="mb-6 opacity-70">
                                    Innovative pain relief for injections. Uses cold, vibration, and pressure to block pain signals. Ideal for children and needle-phobic adults.
                                </p>
                                <ul className="mb-8 grid gap-3 text-sm font-medium sm:grid-cols-2">
                                    <li className="flex items-center gap-2 text-brand-blue">
                                        <Zap className="h-4 w-4" />
                                        <span className="text-foreground">Instant Pain Relief</span>
                                    </li>
                                    <li className="flex items-center gap-2 text-brand-blue">
                                        <Zap className="h-4 w-4" />
                                        <span className="text-foreground">Drug-Free Technology</span>
                                    </li>
                                    <li className="flex items-center gap-2 text-brand-blue">
                                        <Zap className="h-4 w-4" />
                                        <span className="text-foreground">Reusable & Safe</span>
                                    </li>
                                    <li className="flex items-center gap-2 text-brand-blue">
                                        <Zap className="h-4 w-4" />
                                        <span className="text-foreground">Clinically Effective</span>
                                    </li>
                                </ul>
                                <div className="flex gap-4">
                                    <img src="/images/no-pain-pal/product-1.jpeg" alt="Detail 1" className="h-16 w-16 rounded-lg object-cover" />
                                    <img src="/images/no-pain-pal/product-2.jpeg" alt="Detail 2" className="h-16 w-16 rounded-lg object-cover" />
                                    <img src="/images/no-pain-pal/logo.png" alt="Logo" className="h-16 w-16 rounded-lg object-contain bg-neutral-50" />
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Impact Section */}
            <section id="impact" className="bg-brand-moss py-24 text-white dark:bg-[#161615]">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
                        <div>
                            <h2 className="mb-6 text-3xl font-bold sm:text-4xl">Our Environmental & Social Footprint</h2>
                            <p className="mb-8 text-lg opacity-80 leading-relaxed">
                                We measure success not just in sales, but in lives empowered and ecosystems restored. Through circular economy practices, we're building a healthier future.
                            </p>
                            <div className="grid grid-cols-2 gap-8">
                                <div>
                                    <div className="mb-2 text-4xl font-extrabold text-brand-mint">150K+</div>
                                    <div className="text-sm font-medium uppercase tracking-wider opacity-60">Plastic Bottles Repurposed</div>
                                </div>
                                <div>
                                    <div className="mb-2 text-4xl font-extrabold text-brand-mint">50K+</div>
                                    <div className="text-sm font-medium uppercase tracking-wider opacity-60">Lives Impacted</div>
                                </div>
                                <div>
                                    <div className="mb-2 text-4xl font-extrabold text-brand-mint">98%</div>
                                    <div className="text-sm font-medium uppercase tracking-wider opacity-60">Waste Reduction</div>
                                </div>
                                <div>
                                    <div className="mb-2 text-4xl font-extrabold text-brand-mint">25+</div>
                                    <div className="text-sm font-medium uppercase tracking-wider opacity-60">Local Partnerships</div>
                                </div>
                            </div>
                        </div>
                        <div className="relative">
                            <div className="aspect-square overflow-hidden rounded-3xl bg-white/5 p-4 backdrop-blur-sm">
                                <div className="flex h-full flex-col items-center justify-center text-center">
                                    <Globe className="mb-6 h-16 w-16 text-brand-mint" />
                                    <h3 className="mb-2 text-xl font-bold">Circular Economy in Action</h3>
                                    <p className="max-w-xs text-sm opacity-70">Transforming agricultural waste and post-consumer plastic into life-changing health products.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission Section */}
            <section id="mission" className="py-24 lg:py-32">
                <div className="mx-auto max-w-4xl px-6 text-center">
                    <Heart className="mx-auto mb-8 h-12 w-12 text-brand-terracotta" />
                    <h2 className="mb-8 text-3xl font-bold sm:text-4xl">Driven by Social Enterprise</h2>
                    <p className="mb-10 text-xl italic leading-relaxed opacity-80">
                        "A.S. Rajah Infinity Innovations was founded on the belief that health products should be safe, accessible, and environmentally responsible. We aren't just selling products; we're tackling plastic pollution and gender inequality through strategic innovation."
                    </p>
                    <div className="flex flex-col items-center justify-center gap-4 border-t border-neutral-100 pt-10 dark:border-neutral-800">
                        <span className="font-bold">A.S. Rajah</span>
                        <span className="text-sm opacity-60">Founder, Infinity Innovations</span>
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="mx-auto max-w-7xl px-6 pb-24">
                <div className="relative overflow-hidden rounded-[2.5rem] bg-brand-moss py-20 px-6 text-center text-white dark:bg-brand-mint dark:text-black">
                    <div className="relative z-10 mx-auto max-w-2xl">
                        <h2 className="mb-6 text-4xl font-bold">Ready to Join the Revolution?</h2>
                        <p className="mb-10 text-lg opacity-80">
                            Support sustainable health and help us empower communities across Africa.
                        </p>
                        <Link 
                            href={register()}
                            className="inline-flex rounded-full bg-white px-10 py-4 text-lg font-bold text-brand-moss transition-all hover:scale-105 active:scale-95 dark:bg-black dark:text-white"
                        >
                            Get Started Now
                        </Link>
                    </div>
                    {/* Background decorative elements */}
                    <div className="absolute top-0 left-0 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/10 blur-3xl" />
                    <div className="absolute bottom-0 right-0 h-64 w-64 translate-x-1/2 translate-y-1/2 rounded-full bg-black/10 blur-3xl" />
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-neutral-100 py-12 dark:border-neutral-800">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
                        <div className="flex items-center gap-2">
                            <AppLogoIcon className="h-6 w-6 text-brand-moss dark:text-brand-mint" />
                            <span className="font-bold">Infinity Innovations</span>
                        </div>
                        <div className="flex gap-8 text-sm opacity-60">
                            <a href="#" className="hover:text-brand-moss dark:hover:text-brand-mint">Privacy Policy</a>
                            <a href="#" className="hover:text-brand-moss dark:hover:text-brand-mint">Terms of Service</a>
                            <a href="#" className="hover:text-brand-moss dark:hover:text-brand-mint">Contact</a>
                        </div>
                        <p className="text-sm opacity-40">
                            © 2026 Infinity Innovations. All rights reserved.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
