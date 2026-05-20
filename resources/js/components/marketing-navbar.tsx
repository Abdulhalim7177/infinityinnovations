import { Link, usePage } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    Menu, 
    X,
    Droplets,
    Activity,
    ChevronDown,
    Sun,
    Moon
} from 'lucide-react';
import { useState, useEffect } from 'react';
import AppLogoIcon from '@/components/app-logo-icon';
import { useAppearance } from '@/hooks/use-appearance';
import { CartSheet } from '@/components/cart-sheet';
import FloatingCheckout from '@/components/floating-checkout';
import { dashboard, login, register, home, shop } from '@/routes';
import productsRoutes from '@/routes/products';
import resourcesRoutes from '@/routes/resources';

export default function MarketingNavbar() {
    const { auth, navigation, cart } = usePage<any>().props;
    const { resolvedAppearance, updateAppearance } = useAppearance();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [isProductsOpen, setIsProductsOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Shop', href: shop().url },
        { name: 'Resources', href: resourcesRoutes.index().url },
        { name: 'About', href: '/about' },
        { name: 'Contact', href: '/contact' },
    ];

    const products = navigation?.products?.map((p: any) => ({
        name: p.name,
        href: productsRoutes.show(p.slug).url,
        icon: p.type === 'no_pain_pal' ? Activity : Droplets,
        color: p.type === 'no_pain_pal' ? 'text-brand-blue' : 'text-brand-pink'
    })) || [
        { name: 'No Pain Pal', href: productsRoutes.noPainPal().url, icon: Activity, color: 'text-brand-blue' },
        { name: 'Infinity Pads', href: productsRoutes.infinityPads().url, icon: Droplets, color: 'text-brand-pink' },
    ];

    const toggleTheme = () => {
        updateAppearance(resolvedAppearance === 'dark' ? 'light' : 'dark');
    };

    return (
        <>
            <nav className={`fixed top-0 z-50 w-full transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm dark:bg-black/80' : 'bg-transparent'}`}>
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
                <Link href={home().url} className="flex items-center gap-2">
                    <AppLogoIcon className="h-8 w-8 text-brand-blue" />
                    <span className="text-xl font-bold tracking-tight">Infinity Innovations</span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden items-center gap-6 lg:flex">
                    <div className="relative group">
                        <button 
                            onMouseEnter={() => setIsProductsOpen(true)}
                            onMouseLeave={() => setIsProductsOpen(false)}
                            className="flex items-center gap-1 text-sm font-medium opacity-70 transition-opacity hover:opacity-100 py-2"
                        >
                            Products
                            <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${isProductsOpen ? 'rotate-180' : ''}`} />
                        </button>
                        
                        <AnimatePresence>
                            {isProductsOpen && (
                                <motion.div 
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 10 }}
                                    onMouseEnter={() => setIsProductsOpen(true)}
                                    onMouseLeave={() => setIsProductsOpen(false)}
                                    className="absolute top-full left-0 w-64 bg-white dark:bg-neutral-900 shadow-xl rounded-2xl p-2 border border-neutral-100 dark:border-neutral-800"
                                >
                                    {products.map((product) => (
                                        <Link 
                                            key={product.name} 
                                            href={product.href}
                                            className="flex items-center gap-3 p-3 rounded-xl hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors group"
                                        >
                                            <div className={`p-2 rounded-lg bg-neutral-100 dark:bg-neutral-800 group-hover:bg-white dark:group-hover:bg-neutral-700 transition-colors`}>
                                                <product.icon className={`h-5 w-5 ${product.color}`} />
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="text-sm font-bold">{product.name}</span>
                                                <span className="text-xs opacity-50">View details</span>
                                            </div>
                                        </Link>
                                    ))}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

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
                    
                    <div className="flex items-center gap-2">
                        {/* Theme Toggle */}
                        <button 
                            onClick={toggleTheme}
                            className="p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors opacity-70 hover:opacity-100"
                            title="Toggle theme"
                        >
                            {resolvedAppearance === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                        </button>

                        <CartSheet />
                    </div>

                    <div className="h-4 w-px bg-neutral-200 dark:bg-neutral-800" />

                    {auth.user ? (
                        <Link
                            href={dashboard().url}
                            className="rounded-full bg-gradient-painpal px-5 py-2 text-sm font-medium text-white transition-transform hover:scale-105 active:scale-95"
                        >
                            Dashboard
                        </Link>
                    ) : (
                        <div className="flex items-center gap-4">
                            <Link href={login().url} className="text-sm font-medium opacity-70 hover:opacity-100">
                                Log in
                            </Link>
                            <Link
                                href={register().url}
                                className="rounded-full bg-gradient-painpal px-5 py-2 text-sm font-medium text-white transition-transform hover:scale-105 active:scale-95"
                            >
                                Get Started
                            </Link>
                        </div>
                    )}
                </div>

                {/* Mobile Menu Toggle */}
                <div className="flex items-center gap-4 lg:hidden">
                    <CartSheet />
                    <button 
                        onClick={toggleTheme}
                        className="p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                    >
                        {resolvedAppearance === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                    </button>
                    <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
                        {isMenuOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>

            {/* Mobile Nav */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="absolute top-full left-0 w-full bg-white dark:bg-neutral-900 p-6 shadow-xl overflow-hidden lg:hidden"
                    >
                        <div className="flex flex-col gap-4">
                            <div className="text-xs font-bold uppercase tracking-widest opacity-40 mb-2">Products</div>
                            {products.map((product) => (
                                <Link 
                                    key={product.name} 
                                    href={product.href} 
                                    onClick={() => setIsMenuOpen(false)}
                                    className="flex items-center gap-3"
                                >
                                    <product.icon className={`h-5 w-5 ${product.color}`} />
                                    <span className="font-bold">{product.name}</span>
                                </Link>
                            ))}
                            <hr className="border-neutral-100 dark:border-neutral-800 my-2" />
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
                                <Link href={dashboard().url} className="font-medium text-brand-blue">Dashboard</Link>
                            ) : (
                                <>
                                    <Link href={login().url} className="font-medium">Log in</Link>
                                    <Link href={register().url} className="font-medium text-brand-blue">Register</Link>
                                </>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
            
        <FloatingCheckout cartItems={cart?.items || []} />
        </>
    );
}
