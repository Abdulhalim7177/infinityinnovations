import { Head, Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { ShoppingBag, ArrowRight, Star } from 'lucide-react';
import MarketingNavbar from '@/components/marketing-navbar';
import MarketingFooter from '@/components/marketing-footer';
import FloatingCheckout from '@/components/floating-checkout';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import productsRoutes from '@/routes/products';

export default function Shop({ products, cartItems }: { products: any[]; cartItems: any[] }) {
    return (
        <div className="min-h-screen bg-white text-neutral-900 dark:bg-[#0a0a0a] dark:text-[#EDEDEC]">
            <Head title="Shop - All Products" />
            
            <MarketingNavbar />

            <main className="mx-auto max-w-7xl px-6 py-32">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-extrabold mb-4">Our Products</h1>
                    <p className="text-xl opacity-60">Sustainable health solutions for a better tomorrow.</p>
                </div>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {products.map((product) => (
                        <Card key={product.id} className="overflow-hidden group flex flex-col h-full rounded-3xl border-neutral-100 dark:border-neutral-800">
                            <Link href={productsRoutes.show(product.slug).url} className="block overflow-hidden aspect-square">
                                <img 
                                    src={product.images[0]?.url || 'https://placehold.co/600x400?text=Product'} 
                                    alt={product.name}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                            </Link>
                            <CardHeader>
                                <div className="flex justify-between items-start mb-2">
                                    <Badge variant="outline">
                                        {product.category || (product.type === 'no_pain_pal' ? 'Medical Device' : 'Menstrual Health')}
                                    </Badge>
                                    <div className="flex items-center text-yellow-500">
                                        <Star className="h-4 w-4 fill-current" />
                                        <span className="ml-1 text-sm font-bold text-foreground">5.0</span>
                                    </div>
                                </div>
                                <CardTitle className="text-xl group-hover:text-brand-blue transition-colors">
                                    <Link href={productsRoutes.show(product.slug).url}>
                                        {product.name}
                                    </Link>
                                </CardTitle>
                                <p className="text-sm text-muted-foreground line-clamp-2">
                                    {product.short_description}
                                </p>
                            </CardHeader>
                            <CardContent className="mt-auto">
                                <div className="text-2xl font-bold">
                                    ₦{parseFloat(product.variants[0]?.price || 0).toLocaleString()}
                                    <span className="text-sm font-normal opacity-60 ml-1">starting at</span>
                                </div>
                            </CardContent>
                            <CardFooter className="gap-2">
                                <Button className="flex-1 rounded-full" asChild>
                                    <Link href={productsRoutes.show(product.slug).url}>
                                        View Details
                                    </Link>
                                </Button>
                                <Button size="icon" variant="outline" className="rounded-full shrink-0">
                                    <ShoppingBag className="h-4 w-4" />
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </main>

            <FloatingCheckout cartItems={cartItems} />

            <MarketingFooter />
        </div>
    );
}
