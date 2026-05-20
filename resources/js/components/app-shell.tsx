import { usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';
import { SidebarProvider } from '@/components/ui/sidebar';
import FloatingCheckout from '@/components/floating-checkout';
import type { AppVariant } from '@/types';

type Props = {
    children: ReactNode;
    variant?: AppVariant;
};

export function AppShell({ children, variant = 'sidebar' }: Props) {
    const { sidebarOpen, cart } = usePage().props as any;

    if (variant === 'header') {
        return (
            <div className="flex min-h-screen w-full flex-col">
                {children}
                <FloatingCheckout cartItems={cart?.items || []} />
            </div>
        );
    }

    return (
        <SidebarProvider defaultOpen={sidebarOpen}>
            {children}
            <FloatingCheckout cartItems={cart?.items || []} />
        </SidebarProvider>
    );
}
