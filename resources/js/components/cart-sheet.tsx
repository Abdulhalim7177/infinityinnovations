import { ShoppingBag, Trash2, Plus, Minus, X } from 'lucide-react';
import { useCart } from '@/hooks/use-cart';
import { Button } from '@/components/ui/button';
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
    SheetFooter,
} from '@/components/ui/sheet';
import { ScrollArea } from './ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Link } from '@inertiajs/react';
import { index as checkoutIndex } from '@/routes/checkout';

export function CartSheet() {
    const { items, count, total, updateQuantity, removeFromCart } = useCart();

    return (
        <Sheet>
            <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="relative">
                    <ShoppingBag className="h-5 w-5" />
                    {count > 0 && (
                        <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-brand-moss text-[10px] font-bold text-white">
                            {count}
                        </span>
                    )}
                </Button>
            </SheetTrigger>
            <SheetContent className="flex w-full flex-col sm:max-w-lg">
                <SheetHeader className="px-1">
                    <SheetTitle>Shopping Cart ({count})</SheetTitle>
                </SheetHeader>

                {items.length === 0 ? (
                    <div className="flex flex-1 flex-col items-center justify-center space-y-4">
                        <ShoppingBag className="h-12 w-12 text-muted-foreground opacity-20" />
                        <p className="text-sm text-muted-foreground">Your cart is empty.</p>
                    </div>
                ) : (
                    <>
                        <ScrollArea className="flex-1 pr-4">
                            <div className="space-y-6 pt-6">
                                {items.map((item: any) => (
                                    <div key={item.id} className="flex gap-4">
                                        <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-neutral-100 dark:border-neutral-800">
                                            <img
                                                src={item.variant.product.images[0]?.url || 'https://placehold.co/600x400?text=Infinity+Innovations'}
                                                alt={item.variant.product.name}
                                                className="h-full w-full object-cover"
                                            />
                                        </div>
                                        <div className="flex flex-1 flex-col justify-between">
                                            <div className="space-y-1">
                                                <h4 className="text-sm font-bold leading-none">{item.variant.product.name}</h4>
                                                <p className="text-xs text-muted-foreground">{item.variant.label}</p>
                                                <p className="text-sm font-black text-brand-moss dark:text-brand-mint">
                                                    ₦{parseFloat(item.variant.price).toLocaleString()}
                                                </p>
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-2 rounded-lg border border-neutral-100 p-1 dark:border-neutral-800">
                                                    <button
                                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                        className="p-1 hover:text-brand-moss"
                                                    >
                                                        <Minus className="h-3 w-3" />
                                                    </button>
                                                    <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                                                    <button
                                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                        className="p-1 hover:text-brand-moss"
                                                    >
                                                        <Plus className="h-3 w-3" />
                                                    </button>
                                                </div>
                                                <button
                                                    onClick={() => removeFromCart(item.id)}
                                                    className="text-muted-foreground hover:text-destructive transition-colors"
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </ScrollArea>

                        <div className="space-y-4 pt-6">
                            <Separator />
                            <div className="flex items-center justify-between font-bold">
                                <span>Subtotal</span>
                                <span className="text-xl">₦{total.toLocaleString()}</span>
                            </div>
                            <p className="text-xs text-muted-foreground">
                                Shipping and taxes calculated at checkout.
                            </p>
                            <SheetFooter>
                                <Button className="w-full rounded-full h-12 text-lg font-bold bg-brand-moss hover:bg-brand-moss/90" asChild>
                                    <Link href={checkoutIndex().url}>
                                        Checkout
                                    </Link>
                                </Button>
                            </SheetFooter>
                        </div>
                    </>
                )}
            </SheetContent>
        </Sheet>
    );
}
