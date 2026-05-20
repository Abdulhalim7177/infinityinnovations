import { Link } from '@inertiajs/react';
import { ShoppingCart, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface CartItem {
    id: number;
    quantity: number;
    variant: {
        price: string;
        product: {
            name: string;
        };
    };
}

interface FloatingCheckoutProps {
    cartItems: CartItem[];
}

export default function FloatingCheckout({ cartItems }: FloatingCheckoutProps) {
    const [isExpanded, setIsExpanded] = useState(false);

    if (!cartItems || cartItems.length === 0) {
        return null;
    }

    const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    const totalAmount = cartItems.reduce(
        (sum, item) => sum + parseFloat(item.variant.price) * item.quantity,
        0
    );

    return (
        <div className="fixed bottom-6 right-6 z-50">
            <AnimatePresence>
                {isExpanded && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="mb-4 w-80 rounded-2xl border border-neutral-200 bg-white p-4 shadow-2xl dark:border-neutral-800 dark:bg-neutral-900"
                    >
                        <div className="mb-3 flex items-center justify-between">
                            <h3 className="text-lg font-semibold">Your Cart</h3>
                            <button
                                onClick={() => setIsExpanded(false)}
                                className="rounded-full p-1 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </div>

                        <div className="mb-4 max-h-60 space-y-2 overflow-y-auto">
                            {cartItems.slice(0, 3).map((item) => (
                                <div
                                    key={item.id}
                                    className="flex items-center justify-between rounded-lg bg-neutral-50 p-2 text-sm dark:bg-neutral-800"
                                >
                                    <div className="flex-1">
                                        <p className="font-medium line-clamp-1">
                                            {item.variant.product.name}
                                        </p>
                                        <p className="text-xs text-muted-foreground">
                                            Qty: {item.quantity}
                                        </p>
                                    </div>
                                    <p className="ml-2 font-semibold">
                                        ₦{(parseFloat(item.variant.price) * item.quantity).toLocaleString()}
                                    </p>
                                </div>
                            ))}
                            {cartItems.length > 3 && (
                                <p className="text-center text-xs text-muted-foreground">
                                    +{cartItems.length - 3} more item(s)
                                </p>
                            )}
                        </div>

                        <div className="mb-3 flex items-center justify-between border-t border-neutral-200 pt-3 dark:border-neutral-700">
                            <span className="font-semibold">Total:</span>
                            <span className="text-xl font-bold">
                                ₦{totalAmount.toLocaleString()}
                            </span>
                        </div>

                        <div className="flex gap-2">
                            <Button
                                variant="outline"
                                className="flex-1 rounded-full"
                                asChild
                            >
                                <Link href="/cart">View Cart</Link>
                            </Button>
                            <Button className="flex-1 rounded-full" asChild>
                                <Link href="/checkout">Checkout</Link>
                            </Button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsExpanded(!isExpanded)}
                className="relative flex h-16 w-16 items-center justify-center rounded-full bg-brand-blue text-white shadow-2xl transition-colors hover:bg-brand-blue/90"
            >
                <ShoppingCart className="h-6 w-6" />
                <Badge
                    variant="destructive"
                    className="absolute -right-1 -top-1 h-6 w-6 rounded-full p-0 flex items-center justify-center text-xs font-bold"
                >
                    {totalItems}
                </Badge>
            </motion.button>
        </div>
    );
}
