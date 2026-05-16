import { AppContent } from '@/components/app-content';
import { AppShell } from '@/components/app-shell';
import { AdminSidebar } from '@/components/admin/admin-sidebar';
import { SidebarProvider } from '@/components/ui/sidebar';
import { useAppearance } from '@/hooks/use-appearance';
import { ReactNode } from 'react';

interface AdminLayoutProps {
    children: ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
    useAppearance();

    return (
        <SidebarProvider>
            <AppShell variant="inset">
                <AdminSidebar />
                <AppContent variant="inset">{children}</AppContent>
            </AppShell>
        </SidebarProvider>
    );
}
