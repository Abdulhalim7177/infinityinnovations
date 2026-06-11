import { Head, Link } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Zap, CheckCircle2, Clock, ShieldAlert, Play, Instagram, Facebook, Linkedin } from 'lucide-react';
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

export default function NoPainPal({ product, reviews = [], averageRating = 0, totalReviews = 0 }: { product: any; reviews?: any[]; averageRating?: number; totalReviews?: number }) {
    const { addToCart } = useCart();
    const [activeMedia, setActiveMedia] = useState({ type: 'image', url: product.images[0]?.url || 'https://placehold.co/600x400?text=No+Pain+Pal' });
    const [isPlayingDemo, setIsPlayingDemo] = useState(false);
    const [selectedVariant, setSelectedVariant] = useState(product.variants[0]);

    const handlePlayDemo = () => {
        setIsPlayingDemo(true);
        setActiveMedia({ type: 'video', url: '/images/no-pain-pal/demo.mp4' });
    };

    return (
        <div className="min-h-screen bg-white text-neutral-900 dark:bg-[#0a0a0a] dark:text-[#EDEDEC]">
            <Head>
                <title>{product.name} - Instant Pain Relief</title>
                <meta name="description" content="No Pain Pal is a small, hand-held device that takes away the pain of injections and cannulation using cold, vibration, and light pressure." />
                <meta name="keywords" content="No Pain Pal, pain relief, injection pain, cannulation pain, child pain relief, needle phobia" />
                <script type="application/ld+json">
                    {JSON.stringify({
                        "@context": "https://schema.org/",
                        "@type": "Product",
                        "name": product.name,
                        "image": product.images?.[0]?.url || "https://infinityinnovations.com.ng/images/no-pain-pal.jpg",
                        "description": product.short_description,
                        "brand": {
                            "@type": "Brand",
                            "name": "Infinity Innovations"
                        },
                        "offers": {
                            "@type": "Offer",
                            "url": "https://infinityinnovations.com.ng/products/no-pain-pal",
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
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-brand-blue/10 px-4 py-1.5 text-sm font-medium text-brand-blue dark:bg-brand-blue/20">
                            <Activity className="h-4 w-4" />
                            Clinical Safety
                        </div>
                        <h1 className="text-5xl font-extrabold mb-6">{product.name}: <span className="text-gradient-painpal">No More Injection Fear.</span></h1>
                        <p className="text-lg opacity-80 mb-8 leading-relaxed">
                            {product.full_description || product.short_description}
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
                                                ? 'border-brand-blue bg-brand-blue/5 dark:border-brand-sky dark:bg-brand-sky/5'
                                                : 'border-neutral-100 hover:border-neutral-200 dark:border-neutral-800'
                                        }`}
                                    >
                                        <span className="font-bold">{variant.label}</span>
                                        <span className="text-sm opacity-60">₦{parseFloat(variant.price).toLocaleString()}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-4">
                            <button 
                                onClick={() => addToCart(selectedVariant.id)}
                                className="rounded-full bg-gradient-painpal px-8 py-4 text-lg font-bold text-white shadow-lg shadow-brand-blue/20 transition-transform hover:scale-105 active:scale-95"
                            >
                                Add to Cart — ₦{parseFloat(selectedVariant.price).toLocaleString()}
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

                    <div className="space-y-6 sticky top-32">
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
                                            alt={product.name} 
                                            className="h-full w-full object-cover" 
                                        />
                                    )}
                                </AnimatePresence>
                            </div>
                        </motion.div>

                        <div className="flex gap-4 overflow-x-auto pb-4">
                            {product.images.map((item: any, i: number) => (
                                <button
                                    key={i}
                                    onClick={() => {
                                        setActiveMedia({ type: 'image', url: item.url });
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

                <div className="grid md:grid-cols-2 gap-8 mb-24">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="p-8 rounded-3xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800"
                    >
                        <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue dark:bg-brand-sky/20">
                            <Activity className="h-5 w-5" />
                        </div>
                        <h3 className="text-xl font-bold mb-4">How does it work?</h3>
                        <p className="opacity-70 leading-relaxed mb-4">
                            Your brain can only focus on so many feelings at once. No Pain Pal gives your brain three strong but harmless feelings – cold, vibration, and pressure – right where the needle will go.
                        </p>
                        <p className="opacity-70 leading-relaxed">
                            By the time the needle touches your skin, your brain is too busy with those other feelings to register pain. <strong>It's like a friendly distraction for your nerves.</strong>
                        </p>
                    </motion.div>
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="p-8 rounded-3xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800"
                    >
                        <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue dark:bg-brand-sky/20">
                            <CheckCircle2 className="h-5 w-5" />
                        </div>
                        <h3 className="text-xl font-bold mb-4">Who is it for?</h3>
                        <ul className="space-y-4 opacity-70">
                            <li className="flex gap-3">
                                <span className="font-bold shrink-0">• Children</span>
                                <span>who cry and run away from injections</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="font-bold shrink-0">• Adults</span>
                                <span>who fear needles (yes, that's very common)</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="font-bold shrink-0">• Parents</span>
                                <span>who hate watching their child suffer</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="font-bold shrink-0">• Nurses and doctors</span>
                                <span>who want procedures to go faster and calmer</span>
                            </li>
                        </ul>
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

                <div className="rounded-[3rem] bg-gradient-painpal py-20 px-8 sm:px-12 text-white relative overflow-hidden">
                    <div className="max-w-4xl relative z-10 mx-auto">
                        <h2 className="text-3xl font-bold mb-8 text-center">Why is it better than what we have now?</h2>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse bg-white/10 rounded-2xl overflow-hidden backdrop-blur-sm">
                                <thead>
                                    <tr className="bg-black/20 text-white font-bold uppercase tracking-widest text-sm">
                                        <th className="p-6 border-b border-white/10">Current Method</th>
                                        <th className="p-6 border-b border-white/10">Problem</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr className="border-b border-white/10 hover:bg-white/5 transition-colors">
                                        <td className="p-6 font-medium"><Clock className="inline-block h-4 w-4 mr-2 opacity-70" /> Numbing cream</td>
                                        <td className="p-6 opacity-90">Takes 30–60 minutes to work – too slow for busy clinics</td>
                                    </tr>
                                    <tr className="hover:bg-white/5 transition-colors">
                                        <td className="p-6 font-medium"><Zap className="inline-block h-4 w-4 mr-2 opacity-70" /> "Just be brave"</td>
                                        <td className="p-6 opacity-90">Doesn't actually stop the pain</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <Activity className="absolute -bottom-20 -left-20 h-96 w-96 text-white/10 rotate-12 pointer-events-none" />
                </div>

                <div className="mt-24 mb-16 rounded-[3rem] bg-brand-blue/10 px-8 py-12 sm:px-16 sm:py-16 text-center dark:bg-brand-sky/10">
                    <h2 className="mb-4 text-3xl font-bold">Join the No Pain Pal Community!</h2>
                    <p className="mb-8 text-lg opacity-80 max-w-2xl mx-auto">
                        Follow us on our official No Pain Pal pages to see live demos, read success stories, and stay updated on pain-free care.
                    </p>
                    <div className="flex flex-wrap justify-center gap-8 mt-4">
                        <a href="https://www.instagram.com/nopainpal/" target="_blank" rel="noreferrer" className="group flex items-center gap-3 rounded-full bg-white px-8 py-5 font-bold text-brand-pink shadow-lg transition-all duration-300 hover:-translate-y-3 hover:scale-110 hover:shadow-2xl dark:bg-neutral-900">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-pink/10 transition-transform duration-500 group-hover:rotate-[15deg] group-hover:scale-110">
                                <Instagram className="h-6 w-6" />
                            </div>
                            <span className="text-xl">@nopainpal</span>
                        </a>
                        <a href={socialLinks.tiktok} target="_blank" rel="noreferrer" className="group flex items-center gap-3 rounded-full bg-white px-8 py-5 font-bold text-neutral-900 shadow-lg transition-all duration-300 hover:-translate-y-3 hover:scale-110 hover:shadow-2xl dark:bg-neutral-900 dark:text-white">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-neutral-100 transition-transform duration-500 group-hover:-rotate-[15deg] group-hover:scale-110 dark:bg-neutral-800">
                                <TikTokIcon className="h-6 w-6" />
                            </div>
                            <span className="text-xl">No pain Pal</span>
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
