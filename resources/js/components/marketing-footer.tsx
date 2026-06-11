import { Link, router } from '@inertiajs/react';
import AppLogoIcon from '@/components/app-logo-icon';
import { Facebook, Instagram, Linkedin, Mail, Phone, MapPin, MessageCircle, Send } from 'lucide-react';
import { home, shop } from '@/routes';
import resources from '@/routes/resources';
import { socialLinks } from '@/lib/whatsapp';
import { useState, FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

// TikTok icon component
const TikTokIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
    </svg>
);

export default function MarketingFooter() {
    const currentYear = new Date().getFullYear();
    const [email, setEmail] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleNewsletterSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (!email) return;

        setIsSubmitting(true);
        router.post('/newsletter/subscribe', 
            { email },
            {
                onFinish: () => {
                    setIsSubmitting(false);
                    setEmail('');
                },
            }
        );
    };

    return (
        <footer className="border-t border-neutral-100 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900/50">
            {/* Newsletter Section */}
            <div className="border-b border-neutral-100 bg-white dark:border-neutral-800 dark:bg-neutral-900/30">
                <div className="mx-auto max-w-7xl px-6 py-12">
                    <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
                        <div className="text-center md:text-left">
                            <h3 className="mb-2 text-2xl font-bold">Stay Updated</h3>
                            <p className="text-sm text-muted-foreground">
                                Subscribe to our newsletter for exclusive offers, health tips, and sustainability insights.
                            </p>
                        </div>
                        <form onSubmit={handleNewsletterSubmit} className="flex w-full max-w-md gap-2">
                            <Input
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="flex-1"
                            />
                            <Button
                                type="submit"
                                disabled={isSubmitting}
                                className="bg-brand-moss hover:bg-brand-moss/90 dark:bg-brand-mint dark:text-black"
                            >
                                {isSubmitting ? (
                                    'Subscribing...'
                                ) : (
                                    <>
                                        <Send className="h-4 w-4" />
                                    </>
                                )}
                            </Button>
                        </form>
                    </div>
                </div>
            </div>

            <div className="mx-auto max-w-7xl px-6 py-16">
                <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
                    {/* Brand Section */}
                    <div className="space-y-4">
                        <Link href={home().url} className="flex items-center gap-2">
                            <AppLogoIcon className="h-8 w-8 text-brand-moss dark:text-brand-mint" />
                            <span className="text-lg font-bold">Infinity Innovations</span>
                        </Link>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            Empowering women with sustainable, innovative period care solutions for a healthier, more comfortable life.
                        </p>
                        <div className="flex gap-3">
                            <a
                                href={socialLinks.instagram}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex h-12 w-12 items-center justify-center rounded-full bg-neutral-200 text-neutral-700 transition-all duration-300 hover:-translate-y-2 hover:scale-110 hover:bg-brand-pink hover:text-white hover:shadow-xl dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-brand-pink"
                                aria-label="Instagram"
                            >
                                <Instagram className="h-5 w-5 transition-transform duration-500 group-hover:scale-125 group-hover:rotate-[15deg]" />
                            </a>
                            <a
                                href={socialLinks.tiktok}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex h-12 w-12 items-center justify-center rounded-full bg-neutral-200 text-neutral-700 transition-all duration-300 hover:-translate-y-2 hover:scale-110 hover:bg-neutral-900 hover:text-white hover:shadow-xl dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-white dark:hover:text-neutral-900"
                                aria-label="TikTok"
                            >
                                <TikTokIcon className="h-5 w-5 transition-transform duration-500 group-hover:scale-125 group-hover:-rotate-[15deg]" />
                            </a>
                            <a
                                href={socialLinks.facebook}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex h-12 w-12 items-center justify-center rounded-full bg-neutral-200 text-neutral-700 transition-all duration-300 hover:-translate-y-2 hover:scale-110 hover:bg-[#1877F2] hover:text-white hover:shadow-xl dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-[#1877F2]"
                                aria-label="Facebook"
                            >
                                <Facebook className="h-5 w-5 transition-transform duration-500 group-hover:scale-125" />
                            </a>
                            <a
                                href={socialLinks.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex h-12 w-12 items-center justify-center rounded-full bg-neutral-200 text-neutral-700 transition-all duration-300 hover:-translate-y-2 hover:scale-110 hover:bg-[#0A66C2] hover:text-white hover:shadow-xl dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-[#0A66C2]"
                                aria-label="LinkedIn"
                            >
                                <Linkedin className="h-5 w-5 transition-transform duration-500 group-hover:scale-125 group-hover:-rotate-[15deg]" />
                            </a>
                            <a
                                href={socialLinks.whatsapp}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex h-12 w-12 items-center justify-center rounded-full bg-neutral-200 text-neutral-700 transition-all duration-300 hover:-translate-y-2 hover:scale-110 hover:bg-green-600 hover:text-white hover:shadow-xl dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-green-600"
                                aria-label="WhatsApp"
                            >
                                <MessageCircle className="h-5 w-5 transition-transform duration-500 group-hover:scale-125 group-hover:rotate-[15deg]" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-4">
                        <h3 className="text-sm font-bold uppercase tracking-wider">Quick Links</h3>
                        <ul className="space-y-3 text-sm">
                            <li>
                                <Link
                                    href={home().url}
                                    className="text-muted-foreground transition-colors hover:text-brand-moss dark:hover:text-brand-mint"
                                >
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href={shop().url}
                                    className="text-muted-foreground transition-colors hover:text-brand-moss dark:hover:text-brand-mint"
                                >
                                    Shop
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href={resources.index().url}
                                    className="text-muted-foreground transition-colors hover:text-brand-moss dark:hover:text-brand-mint"
                                >
                                    Resources
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/about"
                                    className="text-muted-foreground transition-colors hover:text-brand-moss dark:hover:text-brand-mint"
                                >
                                    About Us
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div className="space-y-4">
                        <h3 className="text-sm font-bold uppercase tracking-wider">Support</h3>
                        <ul className="space-y-3 text-sm">
                            <li>
                                <Link
                                    href="/contact"
                                    className="text-muted-foreground transition-colors hover:text-brand-moss dark:hover:text-brand-mint"
                                >
                                    Contact Us
                                </Link>
                            </li>
                            <li>
                                <a
                                    href="#"
                                    className="text-muted-foreground transition-colors hover:text-brand-moss dark:hover:text-brand-mint"
                                >
                                    FAQs
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#"
                                    className="text-muted-foreground transition-colors hover:text-brand-moss dark:hover:text-brand-mint"
                                >
                                    Shipping & Returns
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#"
                                    className="text-muted-foreground transition-colors hover:text-brand-moss dark:hover:text-brand-mint"
                                >
                                    Privacy Policy
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#"
                                    className="text-muted-foreground transition-colors hover:text-brand-moss dark:hover:text-brand-mint"
                                >
                                    Terms of Service
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-4">
                        <h3 className="text-sm font-bold uppercase tracking-wider">Get in Touch</h3>
                        <ul className="space-y-3 text-sm">
                            <li className="flex items-start gap-2 text-muted-foreground">
                                <Mail className="mt-0.5 h-4 w-4 shrink-0" />
                                <div className="flex flex-col gap-1">
                                    <a
                                        href={`mailto:${socialLinks.email.info}`}
                                        className="transition-colors hover:text-brand-moss dark:hover:text-brand-mint"
                                    >
                                        {socialLinks.email.info}
                                    </a>
                                    <a
                                        href={`mailto:${socialLinks.email.founder}`}
                                        className="transition-colors hover:text-brand-moss dark:hover:text-brand-mint"
                                    >
                                        {socialLinks.email.founder}
                                    </a>
                                </div>
                            </li>
                            <li className="flex items-start gap-2 text-muted-foreground">
                                <Phone className="mt-0.5 h-4 w-4 shrink-0" />
                                <a
                                    href="tel:+2348094460001"
                                    className="transition-colors hover:text-brand-moss dark:hover:text-brand-mint"
                                >
                                    +234 809 446 0001
                                </a>
                            </li>
                            <li className="flex items-start gap-2 text-muted-foreground">
                                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                                <span>
                                    Nigeria
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-12 border-t border-neutral-200 pt-8 dark:border-neutral-800">
                    <div className="flex flex-col items-center justify-between gap-4 text-sm text-muted-foreground md:flex-row">
                        <p>
                            © {currentYear} Infinity Innovations. All rights reserved.
                        </p>
                        <div className="flex items-center gap-2">
                            <span>Powered by</span>
                            <a
                                href="https://feronlabs.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-semibold text-brand-moss transition-colors hover:text-brand-moss/80 dark:text-brand-mint dark:hover:text-brand-mint/80"
                            >
                                FeronLabs
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
