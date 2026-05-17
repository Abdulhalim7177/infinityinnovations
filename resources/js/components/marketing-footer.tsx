import { Link } from '@inertiajs/react';
import AppLogoIcon from '@/components/app-logo-icon';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import { home, shop } from '@/routes';
import resources from '@/routes/resources';

export default function MarketingFooter() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="border-t border-neutral-100 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900/50">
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
                                href="https://facebook.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-200 text-neutral-700 transition-colors hover:bg-brand-moss hover:text-white dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-brand-mint dark:hover:text-neutral-900"
                            >
                                <Facebook className="h-4 w-4" />
                            </a>
                            <a
                                href="https://twitter.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-200 text-neutral-700 transition-colors hover:bg-brand-moss hover:text-white dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-brand-mint dark:hover:text-neutral-900"
                            >
                                <Twitter className="h-4 w-4" />
                            </a>
                            <a
                                href="https://instagram.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-200 text-neutral-700 transition-colors hover:bg-brand-moss hover:text-white dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-brand-mint dark:hover:text-neutral-900"
                            >
                                <Instagram className="h-4 w-4" />
                            </a>
                            <a
                                href="https://linkedin.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-200 text-neutral-700 transition-colors hover:bg-brand-moss hover:text-white dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-brand-mint dark:hover:text-neutral-900"
                            >
                                <Linkedin className="h-4 w-4" />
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
                                <a
                                    href="#about"
                                    className="text-muted-foreground transition-colors hover:text-brand-moss dark:hover:text-brand-mint"
                                >
                                    About Us
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div className="space-y-4">
                        <h3 className="text-sm font-bold uppercase tracking-wider">Support</h3>
                        <ul className="space-y-3 text-sm">
                            <li>
                                <a
                                    href="#"
                                    className="text-muted-foreground transition-colors hover:text-brand-moss dark:hover:text-brand-mint"
                                >
                                    Contact Us
                                </a>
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
                                <a
                                    href="mailto:info@infinityinnovations.com"
                                    className="transition-colors hover:text-brand-moss dark:hover:text-brand-mint"
                                >
                                    info@infinityinnovations.com
                                </a>
                            </li>
                            <li className="flex items-start gap-2 text-muted-foreground">
                                <Phone className="mt-0.5 h-4 w-4 shrink-0" />
                                <a
                                    href="tel:+1234567890"
                                    className="transition-colors hover:text-brand-moss dark:hover:text-brand-mint"
                                >
                                    +1 (234) 567-890
                                </a>
                            </li>
                            <li className="flex items-start gap-2 text-muted-foreground">
                                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                                <span>
                                    123 Innovation Street<br />
                                    Tech City, TC 12345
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
