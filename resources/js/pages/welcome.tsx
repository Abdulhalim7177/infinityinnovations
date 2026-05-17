import { Head, Link, usePage, router } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { 
    ArrowRight, 
    Leaf, 
    ShieldCheck, 
    Zap, 
    Globe, 
    Heart, 
    Droplets,
    Activity,
    Calendar,
    ShoppingBag
} from 'lucide-react';
import { useState, useEffect } from 'react';
import AppLogoIcon from '@/components/app-logo-icon';
import MarketingNavbar from '@/components/marketing-navbar';
import { dashboard, login, register, home, shop } from '@/routes';
import productsRoutes from '@/routes/products';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { index as resourcesIndex, show as resourcesShow } from '@/routes/resources';
import { useCart } from '@/hooks/use-cart';

export default function Welcome({
    products = [],
    latestPosts = [],
}: {
    products?: any[];
    latestPosts?: any[];
}) {
    const { auth } = usePage().props;
    const { addToCart } = useCart();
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
                        <Button size="lg" className="rounded-full bg-brand-moss px-8 py-7 text-lg font-bold hover:bg-brand-moss/90 dark:bg-brand-mint dark:text-black" asChild>
                            <Link href={shop().url}>
                                Buy Our Products
                            </Link>
                        </Button>
                        <a 
                            href="#products" 
                            className="rounded-full border border-neutral-200 bg-white/50 px-8 py-4 text-lg font-semibold backdrop-blur-sm transition-all hover:bg-white active:scale-95 dark:border-neutral-800 dark:bg-black/50 dark:hover:bg-black"
                        >
                            Explore Innovations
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
                        {products.map((product, index) => {
                            const isNoPainPal = product.type === 'no_pain_pal';
                            const isInfinityPad = product.type === 'infinity_pad';

                            return (
                                <motion.div 
                                    key={product.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="group relative overflow-hidden rounded-3xl bg-white shadow-sm transition-all hover:shadow-xl dark:bg-[#161615] border border-neutral-100 dark:border-neutral-800"
                                >
                                    <Link href={productsRoutes.show(product.slug).url} className="absolute inset-0 z-10" />
                                    <div className="aspect-video w-full overflow-hidden bg-neutral-100 dark:bg-neutral-900">
                                        <img 
                                            src={product.images?.[0]?.url || (isNoPainPal ? '/images/no-pain-pal/hero.png' : '/images/infinity-pads/hero.jpeg')} 
                                            alt={product.name} 
                                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        />
                                    </div>
                                    <div className="p-8">
                                        <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl ${isNoPainPal ? 'bg-brand-moss/10 text-brand-moss dark:bg-brand-mint/10 dark:text-brand-mint' : 'bg-gradient-painpal text-white'}`}>
                                            {isNoPainPal ? <Activity className="h-6 w-6" /> : <Droplets className="h-6 w-6" />}
                                        </div>
                                        <h3 className="mb-4 text-2xl font-bold">{product.name}</h3>
                                        <p className="mb-6 opacity-70">
                                            {product.short_description}
                                        </p>

                                        {/* Flagship Feature Lists */}
                                        {isInfinityPad && (
                                            <ul className="mb-8 grid gap-3 text-sm font-medium sm:grid-cols-2">
                                                <li className="flex items-center gap-2 text-brand-moss dark:text-brand-mint">
                                                    <ShieldCheck className="h-4 w-4" />
                                                    <span className="text-foreground">100% Biodegradable Core</span>
                                                </li>
                                                <li className="flex items-center gap-2 text-brand-moss dark:text-brand-mint">
                                                    <ShieldCheck className="h-4 w-4" />
                                                    <span className="text-foreground">Plastic-Neutral Production</span>
                                                </li>
                                                <li className="flex items-center gap-2 text-brand-moss dark:text-brand-mint">
                                                    <ShieldCheck className="h-4 w-4" />
                                                    <span className="text-foreground">High Absorbency Fiber</span>
                                                </li>
                                                <li className="flex items-center gap-2 text-brand-moss dark:text-brand-mint">
                                                    <ShieldCheck className="h-4 w-4" />
                                                    <span className="text-foreground">Reusable for 2+ Years</span>
                                                </li>
                                            </ul>
                                        )}

                                        {isNoPainPal && (
                                            <ul className="mb-8 grid gap-3 text-sm font-medium sm:grid-cols-2">
                                                <li className="flex items-center gap-2 text-brand-moss dark:text-brand-mint">
                                                    <Zap className="h-4 w-4" />
                                                    <span className="text-foreground">Instant Pain Relief</span>
                                                </li>
                                                <li className="flex items-center gap-2 text-brand-moss dark:text-brand-mint">
                                                    <Zap className="h-4 w-4" />
                                                    <span className="text-foreground">Drug-Free Technology</span>
                                                </li>
                                                <li className="flex items-center gap-2 text-brand-moss dark:text-brand-mint">
                                                    <Zap className="h-4 w-4" />
                                                    <span className="text-foreground">Reusable & Safe</span>
                                                </li>
                                                <li className="flex items-center gap-2 text-brand-moss dark:text-brand-mint">
                                                    <Zap className="h-4 w-4" />
                                                    <span className="text-foreground">Clinically Effective</span>
                                                </li>
                                            </ul>
                                        )}

                                        <div className="flex gap-4 overflow-x-auto pb-2 relative z-20">
                                            {product.images?.slice(1, 4).map((img: any, i: number) => (
                                                <img key={i} src={img.url} alt={`Detail ${i+1}`} className="h-16 w-16 rounded-lg object-cover border border-neutral-200" />
                                            ))}
                                            {isNoPainPal && product.images?.length < 2 && (
                                                <img src="/images/no-pain-pal/logo.png" alt="Logo" className="h-16 w-16 rounded-lg object-contain bg-neutral-50 border border-neutral-200" />
                                            )}
                                        </div>

                                        <div className="mt-8 flex gap-3 relative z-20">
                                            <Button 
                                                className={`flex-1 rounded-full h-12 font-bold ${isNoPainPal ? 'bg-brand-blue hover:bg-brand-blue/90' : 'bg-brand-pink hover:bg-brand-pink/90 text-white'}`}
                                                onClick={() => {
                                                    const variantId = product.variants?.[0]?.id;
                                                    if (variantId) {
                                                        addToCart(variantId);
                                                    } else {
                                                        router.visit(productsRoutes.show(product.slug).url);
                                                    }
                                                }}
                                            >
                                                <ShoppingBag className="mr-2 h-4 w-4" />
                                                Add to Cart
                                            </Button>
                                            <Button variant="outline" className="flex-1 rounded-full h-12 font-bold" asChild>
                                                <Link href={productsRoutes.show(product.slug).url}>
                                                    Details
                                                </Link>
                                            </Button>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Resources Section */}
            {latestPosts.length > 0 && (
                <section id="resources" className="py-24 lg:py-32 bg-neutral-50 dark:bg-neutral-900/30">
                    <div className="mx-auto max-w-7xl px-6">
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6"
                        >
                            <div>
                                <h2 className="mb-4 text-3xl font-bold sm:text-4xl text-brand-moss dark:text-brand-mint">Latest from Resources</h2>
                                <p className="max-w-xl opacity-60">Stay updated with our latest insights on health, sustainability, and community impact.</p>
                            </div>
                            <Button variant="outline" className="rounded-full group border-brand-moss text-brand-moss hover:bg-brand-moss hover:text-white dark:border-brand-mint dark:text-brand-mint dark:hover:bg-brand-mint dark:hover:text-black" asChild>
                                <Link href={resourcesIndex().url}>
                                    View All Articles
                                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                                </Link>
                            </Button>
                        </motion.div>

                        <div className="grid gap-8 md:grid-cols-3">
                            {latestPosts.map((post, index) => (
                                <motion.div
                                    key={post.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="group"
                                >
                                    <Link href={resourcesShow(post.slug).url} className="block space-y-6">
                                        <div className="aspect-[16/10] overflow-hidden rounded-3xl border border-neutral-100 dark:border-neutral-800 shadow-sm transition-all group-hover:shadow-md">
                                            <img 
                                                src={post.featured_image || 'https://placehold.co/600x400?text=Resources'} 
                                                alt={post.title}
                                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                            />
                                        </div>
                                        <div className="space-y-3 px-2">
                                            <div className="flex items-center gap-3">
                                                <Badge variant="secondary" className="bg-brand-moss/10 text-brand-moss border-none font-bold px-3 py-1 dark:bg-brand-mint/10 dark:text-brand-mint">
                                                    {post.category.name}
                                                </Badge>
                                                <span className="text-xs font-medium opacity-40 uppercase tracking-widest flex items-center">
                                                    <Calendar className="h-3 w-3 mr-1" />
                                                    {new Date(post.published_at).toLocaleDateString()}
                                                </span>
                                            </div>
                                            <h3 className="text-2xl font-bold group-hover:text-brand-moss dark:group-hover:text-brand-mint transition-colors line-clamp-2 leading-tight">
                                                {post.title}
                                            </h3>
                                            <p className="text-base text-muted-foreground line-clamp-2 leading-relaxed">
                                                {post.excerpt}
                                            </p>
                                        </div>
                                    </Link>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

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
                                    <div className="mb-2 text-4xl font-extrabold text-white/90">150K+</div>
                                    <div className="text-sm font-medium uppercase tracking-wider opacity-60">Plastic Bottles Repurposed</div>
                                </div>
                                <div>
                                    <div className="mb-2 text-4xl font-extrabold text-white/90">50K+</div>
                                    <div className="text-sm font-medium uppercase tracking-wider opacity-60">Lives Impacted</div>
                                </div>
                                <div>
                                    <div className="mb-2 text-4xl font-extrabold text-white/90">98%</div>
                                    <div className="text-sm font-medium uppercase tracking-wider opacity-60">Waste Reduction</div>
                                </div>
                                <div>
                                    <div className="mb-2 text-4xl font-extrabold text-white/90">25+</div>
                                    <div className="text-sm font-medium uppercase tracking-wider opacity-60">Local Partnerships</div>
                                </div>
                            </div>
                        </div>
                        <div className="relative">
                            <div className="aspect-square overflow-hidden rounded-3xl bg-white/5 p-4 backdrop-blur-sm">
                                <div className="flex h-full flex-col items-center justify-center text-center">
                                    <Globe className="mb-6 h-16 w-16 text-white/90" />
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
                    <Heart className="mx-auto mb-8 h-12 w-12 text-brand-moss dark:text-brand-mint" />
                    <h2 className="mb-8 text-3xl font-bold sm:text-4xl">Driven by Social Enterprise</h2>
                    <p className="mb-10 text-xl italic leading-relaxed opacity-80">
                        "A.S. Rajah Infinity Innovations was founded on the belief that health products should be safe, accessible, and environmentally responsible. We aren't just selling products; we're tackling plastic pollution and gender inequality through strategic innovation."
                    </p>
                    <div className="flex flex-col items-center justify-center gap-4 border-t border-neutral-100 pt-10 dark:border-neutral-800">
                        <span className="font-bold text-brand-moss dark:text-brand-mint">A.S. Rajah</span>
                        <span className="text-sm opacity-60">Founder, Infinity Innovations</span>
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="mx-auto max-w-7xl px-6 pb-24">
                <div className="relative overflow-hidden rounded-[2.5rem] bg-brand-moss py-20 px-6 text-center text-white dark:bg-brand-terracotta">
                    <div className="relative z-10 mx-auto max-w-2xl">
                        <h2 className="mb-6 text-4xl font-bold">Ready to Join the Revolution?</h2>
                        <p className="mb-10 text-lg opacity-80">
                            Support sustainable health and help us empower communities across Africa.
                        </p>
                        <Link 
                            href={register().url}
                            className="inline-flex rounded-full bg-white px-10 py-4 text-lg font-bold text-brand-moss transition-all hover:scale-105 active:scale-95 dark:text-brand-terracotta"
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
