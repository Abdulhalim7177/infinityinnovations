import { Head, Link } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';
import { Droplets, ShieldCheck, Leaf, Globe, Heart, Recycle, X, CheckCircle2, Instagram, Facebook, Linkedin } from 'lucide-react';
import { useState } from 'react';
import MarketingNavbar from '@/components/marketing-navbar';
import MarketingFooter from '@/components/marketing-footer';
import ProductReviews from '@/components/product-reviews';
import { useCart } from '@/hooks/use-cart';
import { socialLinks } from '@/lib/whatsapp';

// TikTok icon component
const TikTokIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
    </svg>
);

export default function InfinityPads({ product, reviews = [], averageRating = 0, totalReviews = 0 }: { product: any; reviews?: any[]; averageRating?: number; totalReviews?: number }) {
    const { addToCart } = useCart();
    const [activeImage, setActiveImage] = useState(product.images[0]?.url || 'https://placehold.co/600x400?text=Infinity+Pads');
    const [selectedVariant, setSelectedVariant] = useState(product.variants[0]);

    return (
        <div className="min-h-screen bg-white text-neutral-900 dark:bg-[#0a0a0a] dark:text-[#EDEDEC]">
            <Head>
                <title>{product.name} - Sustainable Hygiene</title>
                <meta name="description" content="Infinity Reusable Menstrual Pad is a washable, eco-friendly menstrual pad providing a reliable alternative to disposable pads. Made with bamboo, organic cotton, and hemp." />
                <meta name="keywords" content="Infinity Pads, reusable pads, eco-friendly menstrual pads, washable pads, sustainable hygiene, menstrual health" />
                <script type="application/ld+json">
                    {JSON.stringify({
                        "@context": "https://schema.org/",
                        "@type": "Product",
                        "name": product.name,
                        "image": product.images?.[0]?.url || "https://infinityinnovations.com.ng/images/pads.jpg",
                        "description": product.short_description,
                        "brand": {
                            "@type": "Brand",
                            "name": "Infinity Innovations"
                        },
                        "offers": {
                            "@type": "Offer",
                            "url": "https://infinityinnovations.com.ng/products/infinity-pad",
                            "priceCurrency": "NGN",
                            "price": product.price,
                            "availability": "https://schema.org/InStock",
                            "itemCondition": "https://schema.org/NewCondition"
                        },
                        "aggregateRating": totalReviews > 0 ? {
                            "@type": "AggregateRating",
                            "ratingValue": averageRating,
                            "reviewCount": totalReviews
                        } : undefined
                    })}
                </script>
            </Head>
            
            <MarketingNavbar />

            <main className="mx-auto max-w-7xl px-6 py-32">
                <div className="grid lg:grid-cols-2 gap-16 items-start mb-24">
                    <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-brand-pink/10 px-4 py-1.5 text-sm font-medium text-brand-pink dark:bg-brand-pink/20">
                            <Leaf className="h-4 w-4" />
                            Eco-Friendly Innovation
                        </div>
                        <h1 className="text-5xl font-extrabold mb-6">{product.name}: <span className="text-gradient-pads">Sustainable Protection.</span></h1>
                        <p className="text-lg opacity-80 mb-8 leading-relaxed">
                            {product.full_description || product.short_description}
                        </p>
                        
                        <div className="space-y-4 mb-10">
                            {[
                                "Reusable and washable for repeated use",
                                "Made with eco-friendly plant-based fibres",
                                "Designed for comfort, absorbency and leak protection",
                                "Affordable over time compared with disposable pads"
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-pink/10 dark:bg-brand-purple/20">
                                        <ShieldCheck className="h-4 w-4 text-brand-pink" />
                                    </div>
                                    <span className="font-medium">{item}</span>
                                </div>
                            ))}
                        </div>

                        {/* Variant Selector */}
                        <div className="mb-10 space-y-4">
                            <h3 className="font-bold text-lg">Select Variant:</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {product.variants.map((variant: any) => (
                                    <button
                                        key={variant.id}
                                        onClick={() => setSelectedVariant(variant)}
                                        className={`flex flex-col p-4 rounded-2xl border-2 transition-all text-left ${
                                            selectedVariant.id === variant.id
                                                ? 'border-brand-pink bg-brand-pink/5 dark:border-brand-purple dark:bg-brand-purple/5'
                                                : 'border-neutral-100 hover:border-neutral-200 dark:border-neutral-800'
                                        }`}
                                    >
                                        <span className="font-bold">{variant.label}</span>
                                        <span className="text-sm opacity-60">₦{parseFloat(variant.price).toLocaleString()}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <button 
                            onClick={() => addToCart(selectedVariant.id)}
                            className="rounded-full bg-gradient-pads px-8 py-4 text-lg font-bold text-white shadow-lg shadow-brand-pink/20 transition-transform hover:scale-105 active:scale-95"
                        >
                            Add to Cart — ₦{parseFloat(selectedVariant.price).toLocaleString()}
                        </button>
                    </motion.div>

                    <div className="space-y-6 sticky top-32">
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
                                        alt={product.name} 
                                        className="h-full w-full object-cover" 
                                    />
                                </AnimatePresence>
                            </div>
                        </motion.div>

                        <div className="flex gap-4 overflow-x-auto pb-4">
                            {product.images.map((img: any, i: number) => (
                                <button
                                    key={i}
                                    onClick={() => setActiveImage(img.url)}
                                    className={`relative h-24 w-24 shrink-0 rounded-2xl overflow-hidden border-2 transition-all ${
                                        activeImage === img.url 
                                            ? 'border-brand-pink ring-4 ring-brand-pink/10 dark:ring-brand-purple/10' 
                                            : 'border-transparent hover:border-neutral-200'
                                    }`}
                                >
                                    <img src={img.url} className="h-full w-full object-cover" />
                                    {activeImage === img.url && (
                                        <div className="absolute inset-0 bg-brand-pink/10 dark:bg-brand-purple/10 flex items-center justify-center">
                                            <div className="bg-brand-pink dark:bg-brand-purple text-white p-1 rounded-full">
                                                <CheckCircle2 className="h-3 w-3" />
                                            </div>
                                        </div>
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8 mb-24">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="p-8 rounded-3xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800"
                    >
                        <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-pink/10 text-brand-pink dark:bg-brand-purple/20">
                            <Recycle className="h-5 w-5" />
                        </div>
                        <h3 className="text-xl font-bold mb-4">Innovation and Technology</h3>
                        <p className="opacity-70 leading-relaxed mb-4">
                            The innovation behind Infinity Reusable Menstrual Pad lies in the use of sustainable fibre-based materials and a practical multi-layer design that supports comfort, absorbency and leak resistance. The product combines soft skin-contact materials with absorbent inner layers and a protective outer structure to reduce leakage and improve user confidence.
                        </p>
                        <p className="opacity-70 leading-relaxed">
                            The company's approach is locally relevant and scalable. By using plant-based fibres and local production skills, A.S.RAJAH INFINITY INNOVATIONS LTD builds a product model that can be adapted to African markets while supporting local livelihoods. The business continues to improve its product through user feedback, material selection, quality control and product development led by its textile and health-focused team.
                        </p>
                    </motion.div>
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="p-8 rounded-3xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800"
                    >
                        <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-pink/10 text-brand-pink dark:bg-brand-purple/20">
                            <Globe className="h-5 w-5" />
                        </div>
                        <h3 className="text-xl font-bold mb-4">Market Opportunity</h3>
                        <p className="opacity-70 leading-relaxed mb-4">
                            The market for sustainable menstrual products is growing as women, schools, NGOs, governments and development organisations seek affordable and environmentally responsible menstrual hygiene solutions. Across Nigeria and Africa, there is strong need for products that are affordable, durable and suitable for low- and middle-income communities.
                        </p>
                        <p className="opacity-70 leading-relaxed">
                            Infinity Reusable Menstrual Pad is positioned to serve individual customers, schools, pharmacies, supermarkets, community organisations, NGOs and regional distributors. The product also has export potential because menstrual hygiene challenges are shared across West Africa, East Africa and other emerging markets. Its lightweight nature, long shelf life and suitability for bulk procurement make it attractive for regional distribution and institutional partnerships.
                        </p>
                    </motion.div>
                </div>

                {/* FAQ Section */}
                {product.faqs && product.faqs.length > 0 && (
                    <div className="mb-24">
                        <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
                        <div className="max-w-3xl mx-auto space-y-6">
                            {product.faqs.map((faq: any) => (
                                <div key={faq.id} className="p-6 rounded-2xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800">
                                    <h4 className="font-bold text-lg mb-2">{faq.question}</h4>
                                    <p className="opacity-70">{faq.answer}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                <div className="rounded-[3rem] bg-gradient-pads py-20 px-8 sm:px-12 text-white relative overflow-hidden">
                    <div className="relative z-10 grid lg:grid-cols-2 gap-12">
                        <div>
                            <h2 className="text-3xl font-bold mb-8">Product Features and Benefits</h2>
                            <ul className="space-y-4 font-medium">
                                <li className="flex gap-3">
                                    <CheckCircle2 className="h-5 w-5 shrink-0 text-white/80" />
                                    <span>Reusable and washable for repeated use.</span>
                                </li>
                                <li className="flex gap-3">
                                    <CheckCircle2 className="h-5 w-5 shrink-0 text-white/80" />
                                    <span>Made with eco-friendly materials such as bamboo, organic cotton, hemp and other plant-based fibres.</span>
                                </li>
                                <li className="flex gap-3">
                                    <CheckCircle2 className="h-5 w-5 shrink-0 text-white/80" />
                                    <span>Designed for comfort, absorbency and leak protection.</span>
                                </li>
                                <li className="flex gap-3">
                                    <CheckCircle2 className="h-5 w-5 shrink-0 text-white/80" />
                                    <span>Affordable over time compared with repeated purchase of disposable pads.</span>
                                </li>
                                <li className="flex gap-3">
                                    <CheckCircle2 className="h-5 w-5 shrink-0 text-white/80" />
                                    <span>Supports menstrual dignity and confidence among women and girls.</span>
                                </li>
                                <li className="flex gap-3">
                                    <CheckCircle2 className="h-5 w-5 shrink-0 text-white/80" />
                                    <span>Reduces dependence on disposable menstrual products.</span>
                                </li>
                                <li className="flex gap-3">
                                    <CheckCircle2 className="h-5 w-5 shrink-0 text-white/80" />
                                    <span>Contributes to waste reduction and environmental sustainability.</span>
                                </li>
                                <li className="flex gap-3">
                                    <CheckCircle2 className="h-5 w-5 shrink-0 text-white/80" />
                                    <span>Can be distributed through schools, NGOs, pharmacies, retail partners and digital channels.</span>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h2 className="text-3xl font-bold mb-8">Target Customers</h2>
                            <ul className="space-y-4 font-medium">
                                <li className="flex gap-3">
                                    <CheckCircle2 className="h-5 w-5 shrink-0 text-white/80" />
                                    <span>Women and adolescent girls in low- and middle-income communities.</span>
                                </li>
                                <li className="flex gap-3">
                                    <CheckCircle2 className="h-5 w-5 shrink-0 text-white/80" />
                                    <span>Schools and educational institutions.</span>
                                </li>
                                <li className="flex gap-3">
                                    <CheckCircle2 className="h-5 w-5 shrink-0 text-white/80" />
                                    <span>NGOs and community-based organisations.</span>
                                </li>
                                <li className="flex gap-3">
                                    <CheckCircle2 className="h-5 w-5 shrink-0 text-white/80" />
                                    <span>Women's health and empowerment programmes.</span>
                                </li>
                                <li className="flex gap-3">
                                    <CheckCircle2 className="h-5 w-5 shrink-0 text-white/80" />
                                    <span>Pharmacies, supermarkets and retail outlets.</span>
                                </li>
                                <li className="flex gap-3">
                                    <CheckCircle2 className="h-5 w-5 shrink-0 text-white/80" />
                                    <span>Government health and education initiatives.</span>
                                </li>
                                <li className="flex gap-3">
                                    <CheckCircle2 className="h-5 w-5 shrink-0 text-white/80" />
                                    <span>Regional distributors and export partners.</span>
                                </li>
                                <li className="flex gap-3">
                                    <CheckCircle2 className="h-5 w-5 shrink-0 text-white/80" />
                                    <span>Diaspora customers and global digital buyers interested in sustainable menstrual products.</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <Droplets className="absolute -bottom-20 -right-20 h-96 w-96 opacity-10 rotate-12 text-white" />
                </div>

                <div className="mt-24 mb-16 rounded-[3rem] bg-brand-pink/10 px-8 py-12 sm:px-16 sm:py-16 text-center dark:bg-brand-pink/5">
                    <h2 className="mb-4 text-3xl font-bold">Join the Infinity Community!</h2>
                    <p className="mb-8 text-lg opacity-80 max-w-2xl mx-auto">
                        Follow us on our official Infinity Pads pages for the latest updates, hygiene tips, and stories of impact from our community.
                    </p>
                    <div className="flex flex-wrap justify-center gap-8 mt-4">
                        <a href={socialLinks.instagram} target="_blank" rel="noreferrer" className="group flex items-center gap-3 rounded-full bg-white px-8 py-5 font-bold text-brand-pink shadow-lg transition-all duration-300 hover:-translate-y-3 hover:scale-110 hover:shadow-2xl dark:bg-neutral-900">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-pink/10 transition-transform duration-500 group-hover:rotate-[15deg] group-hover:scale-110">
                                <Instagram className="h-6 w-6" />
                            </div>
                            <span className="text-xl">@infinityinnovations1</span>
                        </a>
                        <a href={socialLinks.tiktok} target="_blank" rel="noreferrer" className="group flex items-center gap-3 rounded-full bg-white px-8 py-5 font-bold text-neutral-900 shadow-lg transition-all duration-300 hover:-translate-y-3 hover:scale-110 hover:shadow-2xl dark:bg-neutral-900 dark:text-white">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-neutral-100 transition-transform duration-500 group-hover:-rotate-[15deg] group-hover:scale-110 dark:bg-neutral-800">
                                <TikTokIcon className="h-6 w-6" />
                            </div>
                            <span className="text-xl">@infinityinnovations1</span>
                        </a>
                        <a href={socialLinks.facebook} target="_blank" rel="noreferrer" className="group flex items-center gap-3 rounded-full bg-white px-8 py-5 font-bold text-[#1877F2] shadow-lg transition-all duration-300 hover:-translate-y-3 hover:scale-110 hover:shadow-2xl dark:bg-neutral-900">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1877F2]/10 transition-transform duration-500 group-hover:scale-125">
                                <Facebook className="h-6 w-6" />
                            </div>
                            <span className="text-xl">Infinity Innovations</span>
                        </a>
                        <a href={socialLinks.linkedin} target="_blank" rel="noreferrer" className="group flex items-center gap-3 rounded-full bg-white px-8 py-5 font-bold text-[#0A66C2] shadow-lg transition-all duration-300 hover:-translate-y-3 hover:scale-110 hover:shadow-2xl dark:bg-neutral-900">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0A66C2]/10 transition-transform duration-500 group-hover:rotate-[15deg] group-hover:scale-110">
                                <Linkedin className="h-6 w-6" />
                            </div>
                            <span className="text-xl">Infinity Innovations</span>
                        </a>
                    </div>
                </div>

                {/* Reviews Section */}
                <div>
                    <ProductReviews
                        productSlug={product.slug}
                        reviews={reviews}
                        averageRating={averageRating}
                        totalReviews={totalReviews}
                    />
                </div>
            </main>

            <MarketingFooter />
        </div>
    );
}
