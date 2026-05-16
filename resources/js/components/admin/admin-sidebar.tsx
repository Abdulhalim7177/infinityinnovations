import { Link } from '@inertiajs/react';
import { LayoutGrid, Package, ShoppingCart, Users, FileText, Settings, BarChart3, MessageSquare, Star } from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavMain } from '@/components/nav-main';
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
        href: '#', // TODO: Implement orders
        icon: ShoppingCart,
    },
    {
        title: 'Customers',
        href: '#', // TODO: Implement customers
        icon: Users,
    },
    {
        title: 'Blog / CMS',
        href: admin.blogPosts.index().url,
        icon: FileText,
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
        href: '#', // TODO: Implement reviews
        icon: Star,
    },
    {
        title: 'Reports',
        href: '#', // TODO: Implement reports
        icon: BarChart3,
    },
    {
        title: 'Settings',
        href: '#', // TODO: Implement settings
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
                <AdminNavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
