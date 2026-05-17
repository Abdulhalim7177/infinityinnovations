import { usePage, router } from '@inertiajs/react';
import { store as cartStore, update as cartUpdate, destroy as cartDestroy } from '@/routes/cart';

export function useCart() {
    const { cart } = usePage().props as any;

    const addToCart = (productVariantId: number, quantity: number = 1) => {
        router.post(cartStore().url, {
            product_variant_id: productVariantId,
            quantity,
        }, {
            preserveScroll: true,
        });
    };

    const updateQuantity = (cartItemId: number, quantity: number) => {
        if (quantity < 1) return;
        router.patch(cartUpdate(cartItemId).url, {
            quantity,
        }, {
            preserveScroll: true,
        });
    };

    const removeFromCart = (cartItemId: number) => {
        router.delete(cartDestroy(cartItemId).url, {
            preserveScroll: true,
        });
    };

    const total = cart.items.reduce((acc: number, item: any) => {
        return acc + (parseFloat(item.variant.price) * item.quantity);
    }, 0);

    return {
        items: cart.items,
        count: cart.count,
        total,
        addToCart,
        updateQuantity,
        removeFromCart,
    };
}
