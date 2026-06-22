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
    ShoppingBag,
    Mail,
    Phone,
    CheckCircle2,
    MessageCircle,
    ArrowUp,
    Instagram,
    Facebook,
    Linkedin
} from 'lucide-react';
import { useState, useEffect } from 'react';
import MarketingFooter from '@/components/marketing-footer';
import AppLogoIcon from '@/components/app-logo-icon';
import MarketingNavbar from '@/components/marketing-navbar';
import { dashboard, login, register, home, shop } from '@/routes';
import productsRoutes from '@/routes/products';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { index as resourcesIndex, show as resourcesShow } from '@/routes/resources';
import { useCart } from '@/hooks/use-cart';
import { socialLinks, whatsappMessages } from '@/lib/whatsapp';

// TikTok icon component
const TikTokIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
    </svg>
);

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
    const [showBackToTop, setShowBackToTop] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
            setShowBackToTop(window.scrollY > 400);
        };
        window.addEventListener('scroll', handleScroll);

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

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
            <Head>
                <title>Solving Africa's Health Needs - Infinity Innovations</title>
                <meta name="description" content="A.S. Rajah Infinity Innovations is a social enterprise dedicated to providing solutions to Africa's pressing health needs." />
                <meta name="keywords" content="reusable pads, no pain pal, sustainable health, menstrual hygiene, Africa, Nigeria" />
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@graph": [
                            {
                                "@type": "Organization",
                                "@id": "https://infinityinnovations.com.ng/#organization",
                                "name": "A.S.RAJAH INFINITY INNOVATIONS LTD",
                                "url": "https://infinityinnovations.com.ng",
                                "logo": "https://infinityinnovations.com.ng/images/logo.png",
                                "founder": {
                                    "@type": "Person",
                                    "name": "Amina Suleiman Rajah"
                                },
                                "contactPoint": {
                                    "@type": "ContactPoint",
                                    "email": "aminasulaymanrajah@gmail.com",
                                    "contactType": "customer service"
                                },
                                "sameAs": [
                                    "https://facebook.com/infinityinnovations",
                                    "https://instagram.com/infinityinnovations"
                                ]
                            },
                            {
                                "@type": "WebSite",
                                "@id": "https://infinityinnovations.com.ng/#website",
                                "url": "https://infinityinnovations.com.ng",
                                "name": "Infinity Innovations",
                                "description": "A social enterprise dedicated to providing solutions to Africa's pressing health needs.",
                                "publisher": {
                                    "@id": "https://infinityinnovations.com.ng/#organization"
                                }
                            }
                        ]
                    }) }} />
            </Head>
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
                        Solving Africa's <br />
                        <span className="text-brand-moss dark:text-brand-mint">Pressing Health Needs.</span>
                    </motion.h1>
                    <motion.p 
                        variants={itemVariants}
                        className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed opacity-70 sm:text-xl"
                    >
                        A social enterprise dedicated to providing solutions to Africa's pressing health needs for the continent and global markets.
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
                                        <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl ${isNoPainPal ? 'bg-gradient-painpal text-white' : 'bg-gradient-pads text-white'}`}>
                                            {isNoPainPal ? <Activity className="h-6 w-6" /> : <Droplets className="h-6 w-6" />}
                                        </div>
                                        <h3 className="mb-4 text-2xl font-bold">{product.name}</h3>
                                        <p className="mb-6 opacity-70">
                                            {product.short_description}
                                        </p>

                                        {/* Flagship Feature Lists */}
                                        {isInfinityPad && (
                                            <ul className="mb-8 grid gap-3 text-sm font-medium sm:grid-cols-2">
                                                <li className="flex items-center gap-2 text-brand-pink dark:text-brand-purple">
                                                    <ShieldCheck className="h-4 w-4" />
                                                    <span className="text-foreground">Plant-Based Fibres</span>
                                                </li>
                                                <li className="flex items-center gap-2 text-brand-pink dark:text-brand-purple">
                                                    <ShieldCheck className="h-4 w-4" />
                                                    <span className="text-foreground">Eco-Friendly Materials</span>
                                                </li>
                                                <li className="flex items-center gap-2 text-brand-pink dark:text-brand-purple">
                                                    <ShieldCheck className="h-4 w-4" />
                                                    <span className="text-foreground">High Absorbency & Comfort</span>
                                                </li>
                                                <li className="flex items-center gap-2 text-brand-pink dark:text-brand-purple">
                                                    <ShieldCheck className="h-4 w-4" />
                                                    <span className="text-foreground">Washable & Reusable</span>
                                                </li>
                                            </ul>
                                        )}

                                        {isNoPainPal && (
                                            <ul className="mb-8 grid gap-3 text-sm font-medium sm:grid-cols-2">
                                                <li className="flex items-center gap-2 text-brand-blue dark:text-brand-sky">
                                                    <Zap className="h-4 w-4" />
                                                    <span className="text-foreground">Instant Pain Relief</span>
                                                </li>
                                                <li className="flex items-center gap-2 text-brand-blue dark:text-brand-sky">
                                                    <Zap className="h-4 w-4" />
                                                    <span className="text-foreground">Drug-Free Technology</span>
                                                </li>
                                                <li className="flex items-center gap-2 text-brand-blue dark:text-brand-sky">
                                                    <Zap className="h-4 w-4" />
                                                    <span className="text-foreground">Reusable & Safe</span>
                                                </li>
                                                <li className="flex items-center gap-2 text-brand-blue dark:text-brand-sky">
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

                                        {/* Social Links */}
                                        <div className="mt-4 flex gap-4 relative z-20 pt-4 border-t border-neutral-100 dark:border-neutral-800">
                                            <a href={isNoPainPal ? 'https://www.instagram.com/nopainpal/' : socialLinks.instagram} target="_blank" rel="noreferrer" className="group p-2.5 rounded-full bg-neutral-50 hover:bg-brand-pink/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-md dark:bg-neutral-800 dark:hover:bg-brand-pink/20" title="Follow us on Instagram">
                                                <Instagram className="h-5 w-5 text-neutral-500 group-hover:text-brand-pink transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12" />
                                            </a>
                                            <a href={socialLinks.tiktok} target="_blank" rel="noreferrer" className="group p-2.5 rounded-full bg-neutral-50 hover:bg-neutral-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-md dark:bg-neutral-800 dark:hover:bg-neutral-700" title="Follow us on TikTok">
                                                <TikTokIcon className="h-5 w-5 text-neutral-500 group-hover:text-neutral-900 dark:group-hover:text-white transition-transform duration-300 group-hover:scale-125 group-hover:-rotate-12" />
                                            </a>
                                            <a href={socialLinks.facebook} target="_blank" rel="noreferrer" className="group p-2.5 rounded-full bg-neutral-50 hover:bg-[#1877F2]/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-md dark:bg-neutral-800 dark:hover:bg-[#1877F2]/20" title="Follow us on Facebook">
                                                <Facebook className="h-5 w-5 text-neutral-500 group-hover:text-[#1877F2] transition-transform duration-300 group-hover:scale-125 group-hover:rotate-6" />
                                            </a>
                                            <a href={socialLinks.linkedin} target="_blank" rel="noreferrer" className="group p-2.5 rounded-full bg-neutral-50 hover:bg-[#0A66C2]/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-md dark:bg-neutral-800 dark:hover:bg-[#0A66C2]/20" title="Follow us on LinkedIn">
                                                <Linkedin className="h-5 w-5 text-neutral-500 group-hover:text-[#0A66C2] transition-transform duration-300 group-hover:scale-125 group-hover:-rotate-6" />
                                            </a>
                                        </div>

                                        <div className="mt-8 flex gap-3 relative z-20">
                                            <Button 
                                                className={`flex-1 rounded-full h-12 font-bold ${isNoPainPal ? 'bg-brand-blue hover:bg-brand-blue/90 text-white' : 'bg-brand-pink hover:bg-brand-pink/90 text-white'}`}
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
                                    <div className="text-sm font-medium uppercase tracking-wider opacity-60">Disposable Pads Replaced</div>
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
                                    <p className="max-w-xs text-sm opacity-70">Utilizing sustainable plant-based fibres to create life-changing health products.</p>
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
                        "A.S.RAJAH INFINITY INNOVATIONS LTD was established to respond to Africa's pressing health needs through innovative, affordable, and sustainable solutions. We recognise that access to health and wellness is not only a medical issue, but also an education, gender equity, climate, and economic empowerment issue."
                    </p>
                    <div className="flex flex-col items-center justify-center gap-4 border-t border-neutral-100 pt-10 dark:border-neutral-800">
                        <span className="font-bold text-brand-moss dark:text-brand-mint">Amina Suleiman Rajah</span>
                        <span className="text-sm opacity-60">Founder/CEO, A.S.RAJAH INFINITY INNOVATIONS LTD</span>
                    </div>
                </div>
            </section>

            {/* Contact & Partnership CTA */}
            <section className="mx-auto max-w-7xl px-6 pb-24">
                <div className="grid gap-6 md:grid-cols-2">
                    {/* Contact Us */}
                    <div className="relative overflow-hidden rounded-[2.5rem] bg-brand-moss py-16 px-8 text-white dark:bg-brand-terracotta">
                        <div className="relative z-10">
                            <div className="mb-6 inline-flex items-center justify-center rounded-full bg-white/20 p-4">
                                <Mail className="h-8 w-8" />
                            </div>
                            <h2 className="mb-4 text-3xl font-bold">Get in Touch</h2>
                            <p className="mb-8 text-lg opacity-90 leading-relaxed">
                                Have questions about our products? Need support? We're here to help you every step of the way.
                            </p>
                            <div className="space-y-4 mb-8">
                                <a 
                                    href={`mailto:${socialLinks.email.info}`}
                                    className="flex items-center gap-3 text-white/90 hover:text-white transition-colors"
                                >
                                    <Mail className="h-5 w-5" />
                                    <span className="text-sm">{socialLinks.email.info}</span>
                                </a>
                                <a 
                                    href={`mailto:${socialLinks.email.founder}`}
                                    className="flex items-center gap-3 text-white/90 hover:text-white transition-colors"
                                >
                                    <Mail className="h-5 w-5" />
                                    <span className="text-sm">{socialLinks.email.founder}</span>
                                </a>
                                <a 
                                    href="tel:+2348094460001"
                                    className="flex items-center gap-3 text-white/90 hover:text-white transition-colors"
                                >
                                    <Phone className="h-5 w-5" />
                                    <span>+234 809 446 0001</span>
                                </a>
                            </div>
                            
                            {/* Social Media Links */}
                            <div className="mb-8">
                                <p className="text-sm font-semibold mb-3 opacity-90">Follow Us:</p>
                                <div className="flex gap-3">
                                    <a
                                        href={socialLinks.instagram}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 hover:bg-white/30 transition-colors"
                                        aria-label="Instagram"
                                    >
                                        <Instagram className="h-5 w-5" />
                                    </a>
                                    <a
                                        href={socialLinks.tiktok}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 hover:bg-white/30 transition-colors"
                                        aria-label="TikTok"
                                    >
                                        <TikTokIcon className="h-5 w-5" />
                                    </a>
                                    <a
                                        href={socialLinks.facebook}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 hover:bg-white/30 transition-colors"
                                        aria-label="Facebook"
                                    >
                                        <Facebook className="h-5 w-5" />
                                    </a>
                                    <a
                                        href={socialLinks.whatsapp}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 hover:bg-white/30 transition-colors"
                                        aria-label="WhatsApp"
                                    >
                                        <MessageCircle className="h-5 w-5" />
                                    </a>
                                </div>
                            </div>

                            <a 
                                href={socialLinks.whatsapp}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-lg font-bold text-brand-moss transition-all hover:scale-105 active:scale-95 dark:text-brand-terracotta"
                            >
                                Contact Us
                                <ArrowRight className="h-5 w-5" />
                            </a>
                        </div>
                        <div className="absolute top-0 left-0 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/10 blur-3xl" />
                        <div className="absolute bottom-0 right-0 h-48 w-48 translate-x-1/2 translate-y-1/2 rounded-full bg-black/10 blur-3xl" />
                    </div>

                    {/* Become a Distributor */}
                    <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand-blue to-brand-sky py-16 px-8 text-white">
                        <div className="relative z-10">
                            <div className="mb-6 inline-flex items-center justify-center rounded-full bg-white/20 p-4">
                                <Globe className="h-8 w-8" />
                            </div>
                            <h2 className="mb-4 text-3xl font-bold">Become Our Distributor</h2>
                            <p className="mb-8 text-lg opacity-90 leading-relaxed">
                                Join our mission to bring sustainable health solutions to communities. Partner with us for growth and impact.
                            </p>
                            <ul className="space-y-3 mb-8">
                                <li className="flex items-start gap-3">
                                    <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
                                    <span>Exclusive territory rights</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
                                    <span>Marketing & training support</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
                                    <span>Competitive pricing & margins</span>
                                </li>
                            </ul>
                            <a 
                                href={socialLinks.whatsapp}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-lg font-bold text-brand-blue transition-all hover:scale-105 active:scale-95"
                            >
                                Start Discussion
                                <ArrowRight className="h-5 w-5" />
                            </a>
                        </div>
                        <div className="absolute top-0 right-0 h-48 w-48 translate-x-1/2 -translate-y-1/2 rounded-full bg-white/10 blur-3xl" />
                        <div className="absolute bottom-0 left-0 h-48 w-48 -translate-x-1/2 translate-y-1/2 rounded-full bg-white/10 blur-3xl" />
                    </div>
                </div>
            </section>

            {/* Floating WhatsApp Button */}
            <a
                href={socialLinks.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-lg transition-all hover:scale-110 hover:bg-green-600 active:scale-95"
                aria-label="Chat on WhatsApp"
            >
                <MessageCircle className="h-6 w-6" />
            </a>

            {/* Back to Top Button */}
            {showBackToTop && (
                <motion.button
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    onClick={scrollToTop}
                    className="fixed bottom-6 left-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-brand-moss text-white shadow-lg transition-all hover:scale-110 hover:bg-brand-moss/90 active:scale-95 dark:bg-brand-mint dark:text-neutral-900 dark:hover:bg-brand-mint/90"
                    aria-label="Back to top"
                >
                    <ArrowUp className="h-5 w-5" />
                </motion.button>
            )}

            <MarketingFooter />
        </div>
    );
}
