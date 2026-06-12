import { Link } from '@inertiajs/react';
import { LayoutGrid, Package, ShoppingCart, Users, FileText, Settings, BarChart3, MessageSquare, Star, Mail } from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavMain } from '@/components/nav-main';
import { NavFooter } from '@/components/nav-footer';
import { AdminNavUser } from '@/components/admin/admin-nav-user';
import admin from '@/routes/admin';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import type { NavItem } from '@/types';

const adminNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: admin.dashboard().url,
        icon: LayoutGrid,
    },
    {
        title: 'Products',
        href: admin.products.index().url,
        icon: Package,
    },
    {
        title: 'Orders',
        href: admin.orders.index().url,
        icon: ShoppingCart,
    },
    {
        title: 'Customers',
        href: admin.customers.index().url,
        icon: Users,
    },
    {
        title: 'Blog / CMS',
        href: admin.blogPosts.index().url,
        icon: FileText,
    },
    {
        title: 'Newsletter',
        href: admin.newsletterSubscribers.index().url,
        icon: Mail,
    },
    {
        title: 'Blog Categories',
        href: admin.blogCategories.index().url,
        icon: LayoutGrid,
    },
    {
        title: 'Blog Comments',
        href: admin.blogComments.index().url,
        icon: MessageSquare,
    },
    {
        title: 'Reviews',
        href: admin.reviews.index().url,
        icon: Star,
    },
    {
        title: 'Payment Methods',
        href: admin.paymentMethods.index().url,
        icon: Settings,
    },
    {
        title: 'Reports',
        href: admin.reports.index().url,
        icon: BarChart3,
    },
    {
        title: 'Settings',
        href: admin.settings.index().url,
        icon: Settings,
    },
];

export function AdminSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={admin.dashboard().url} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={adminNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={[]} className="mt-auto" />
                <AdminNavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
