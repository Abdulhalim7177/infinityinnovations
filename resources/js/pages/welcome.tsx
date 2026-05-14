import { Head, Link, usePage } from '@inertiajs/react';
import { dashboard, login, register } from '@/routes';
import { 
    ArrowRight, 
    Leaf, 
    ShieldCheck, 
    Zap, 
    Globe, 
    Heart, 
    Menu, 
    X,
    Droplets,
    Activity
} from 'lucide-react';
import { useState, useEffect } from 'react';
import AppLogoIcon from '@/components/app-logo-icon';

export default function Welcome({
    canRegister = true,
}: {
    canRegister?: boolean;
}) {
    const { auth } = usePage().props;
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Products', href: '#products' },
        { name: 'Impact', href: '#impact' },
        { name: 'Mission', href: '#mission' },
    ];

    return (
        <div className="min-h-screen bg-[#FDFDFC] text-[#1b1b18] selection:bg-brand-moss selection:text-white dark:bg-[#0a0a0a] dark:text-[#EDEDEC]">
            <Head title="Sustainable Health Solutions" />

            {/* Navigation */}
            <nav className={`fixed top-0 z-50 w-full transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm dark:bg-black/80' : 'bg-transparent'}`}>
                <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
                    <div className="flex items-center gap-2">
                        <AppLogoIcon className="h-8 w-8 text-brand-moss dark:text-brand-mint" />
                        <span className="text-xl font-bold tracking-tight">Infinity Innovations</span>
                    </div>

                    {/* Desktop Nav */}
                    <div className="hidden items-center gap-8 lg:flex">
                        {navLinks.map((link) => (
                            <a 
                                key={link.name} 
                                href={link.href} 
                                className="text-sm font-medium opacity-70 transition-opacity hover:opacity-100"
                            >
                                {link.name}
                            </a>
                        ))}
                        <div className="h-4 w-px bg-neutral-200 dark:bg-neutral-800" />
                        {auth.user ? (
                            <Link
                                href={dashboard()}
                                className="rounded-full bg-brand-moss px-5 py-2 text-sm font-medium text-white transition-transform hover:scale-105 active:scale-95 dark:bg-brand-mint dark:text-black"
                            >
                                Dashboard
                            </Link>
                        ) : (
                            <div className="flex items-center gap-4">
                                <Link href={login()} className="text-sm font-medium opacity-70 hover:opacity-100">
                                    Log in
                                </Link>
                                {canRegister && (
                                    <Link
                                        href={register()}
                                        className="rounded-full bg-brand-moss px-5 py-2 text-sm font-medium text-white transition-transform hover:scale-105 active:scale-95 dark:bg-brand-mint dark:text-black"
                                    >
                                        Get Started
                                    </Link>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button className="lg:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                        {isMenuOpen ? <X /> : <Menu />}
                    </button>
                </div>

                {/* Mobile Nav */}
                {isMenuOpen && (
                    <div className="absolute top-full left-0 w-full bg-white p-6 shadow-xl animate-in slide-in-from-top-4 lg:hidden dark:bg-[#161615]">
                        <div className="flex flex-col gap-4">
                            {navLinks.map((link) => (
                                <a 
                                    key={link.name} 
                                    href={link.href} 
                                    onClick={() => setIsMenuOpen(false)}
                                    className="text-lg font-medium"
                                >
                                    {link.name}
                                </a>
                            ))}
                            <hr className="border-neutral-100 dark:border-neutral-800" />
                            {auth.user ? (
                                <Link href={dashboard()} className="font-medium text-brand-moss dark:text-brand-mint">Dashboard</Link>
                            ) : (
                                <>
                                    <Link href={login()} className="font-medium">Log in</Link>
                                    {canRegister && <Link href={register()} className="font-medium text-brand-moss dark:text-brand-mint">Register</Link>}
                                </>
                            )}
                        </div>
                    </div>
                )}
            </nav>

            {/* Hero Section */}
            <section className="relative flex min-h-screen items-center justify-center overflow-hidden pt-20">
                <div className="absolute top-0 left-1/2 -z-10 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-brand-moss/5 blur-[120px] dark:bg-brand-mint/5" />
                
                <div className="mx-auto max-w-7xl px-6 text-center">
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-brand-moss/10 px-4 py-1.5 text-sm font-medium text-brand-moss dark:bg-brand-mint/10 dark:text-brand-mint">
                        <Leaf className="h-4 w-4" />
                        Eco-Friendly Health Innovation
                    </div>
                    <h1 className="mb-6 text-5xl font-extrabold tracking-tight sm:text-7xl lg:text-8xl">
                        Sustainable Health, <br />
                        <span className="text-brand-moss dark:text-brand-mint">Redefined for Africa.</span>
                    </h1>
                    <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed opacity-70 sm:text-xl">
                        Pioneering eco-friendly menstrual hygiene and pain relief solutions with a focus on community empowerment and environmental sustainability.
                    </p>
                    <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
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
                    </div>
                </div>
            </section>

            {/* Products Bento Grid */}
            <section id="products" className="py-24 lg:py-32">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="mb-16 text-center">
                        <h2 className="mb-4 text-3xl font-bold sm:text-4xl">Flagship Innovations</h2>
                        <p className="mx-auto max-w-xl opacity-60">Technologically advanced, environmentally conscious health solutions for a better tomorrow.</p>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {/* Reusable Pad */}
                        <div className="group relative overflow-hidden rounded-3xl bg-white p-8 shadow-sm transition-all hover:shadow-xl lg:col-span-2 dark:bg-[#161615]">
                            <div className="relative z-10 flex h-full flex-col justify-between">
                                <div>
                                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-moss/10 text-brand-moss dark:bg-brand-mint/10 dark:text-brand-mint">
                                        <Droplets className="h-6 w-6" />
                                    </div>
                                    <h3 className="mb-4 text-2xl font-bold">Infinity Reusable Pad</h3>
                                    <p className="mb-6 max-w-md opacity-70">
                                        Crafted from banana fibers, plastic waste, and fabric scraps. A cost-effective, high-performance solution that addresses menstrual poverty while cleaning the environment.
                                    </p>
                                    <ul className="grid gap-3 text-sm font-medium sm:grid-cols-2">
                                        <li className="flex items-center gap-2">
                                            <ShieldCheck className="h-4 w-4 text-brand-moss dark:text-brand-mint" />
                                            100% Biodegradable Core
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <ShieldCheck className="h-4 w-4 text-brand-moss dark:text-brand-mint" />
                                            Plastic-Neutral Production
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <ShieldCheck className="h-4 w-4 text-brand-moss dark:text-brand-mint" />
                                            High Absorbency Fiber
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <ShieldCheck className="h-4 w-4 text-brand-moss dark:text-brand-mint" />
                                            Reusable for 2+ Years
                                        </li>
                                    </ul>
                                </div>
                            </div>
                            <div className="absolute top-0 right-0 -z-0 h-64 w-64 translate-x-1/4 -translate-y-1/4 rounded-full bg-brand-moss/5 blur-3xl transition-transform group-hover:scale-110" />
                        </div>

                        {/* No Pain Pal */}
                        <div className="group relative overflow-hidden rounded-3xl bg-brand-terracotta p-8 text-white shadow-sm transition-all hover:shadow-xl">
                            <div className="relative z-10 flex h-full flex-col justify-between">
                                <div>
                                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20">
                                        <Activity className="h-6 w-6" />
                                    </div>
                                    <h3 className="mb-4 text-2xl font-bold">No Pain Pal</h3>
                                    <p className="opacity-90">
                                        Innovative pain relief for injections. Designed to promote patient comfort and safety in medical procedures across underserved communities.
                                    </p>
                                </div>
                                <div className="mt-8 flex items-center gap-2 text-sm font-bold uppercase tracking-widest">
                                    Clinical Safety <Zap className="h-4 w-4" />
                                </div>
                            </div>
                            <div className="absolute bottom-0 left-0 -z-0 h-48 w-48 -translate-x-1/4 translate-y-1/4 rounded-full bg-white/10 blur-3xl transition-transform group-hover:scale-110" />
                        </div>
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
