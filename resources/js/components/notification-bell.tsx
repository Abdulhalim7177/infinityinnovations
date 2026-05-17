import { Bell, Check, Trash2, Clock, Package, FileText, ShoppingBag } from 'lucide-react';
import { usePage, router } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuHeader,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import userNotifications from '@/routes/notifications';
import adminNotifications from '@/routes/admin/notifications';
import admin from '@/routes/admin';
import { dashboard } from '@/routes';
import resources from '@/routes/resources';

export function NotificationBell() {
    const { auth } = usePage().props as any;
    const notifications = auth.notifications || [];
    const isAdmin = !!auth.admin;

    const markAsRead = (id: string) => {
        const route = isAdmin ? adminNotifications.read(id) : userNotifications.read(id);
        router.patch(route.url, {
            guard: isAdmin ? 'admin' : 'web'
        }, {
            preserveScroll: true,
        });
    };

    const markAllAsRead = () => {
        const route = isAdmin ? adminNotifications.readAll() : userNotifications.readAll();
        router.post(route.url, {
            guard: isAdmin ? 'admin' : 'web'
        }, {
            preserveScroll: true,
        });
    };

    const handleNotificationClick = (notification: any) => {
        // Mark as read first
        markAsRead(notification.id);

        // Redirect based on type
        const data = notification.data;
        if (data.type === 'new_order' || data.type === 'order_status_update') {
            if (isAdmin) {
                router.visit(admin.orders.show(data.order_id).url);
            } else {
                router.visit(dashboard().url); // Users track orders on their dashboard
            }
        } else if (data.type === 'new_blog_post') {
            router.visit(resources.show(data.slug).url);
        }
    };

    const getIcon = (type: string) => {
        switch (type) {
            case 'new_order': return <ShoppingBag className="h-4 w-4 text-emerald-500" />;
            case 'order_status_update': return <Package className="h-4 w-4 text-blue-500" />;
            case 'new_blog_post': return <FileText className="h-4 w-4 text-brand-moss" />;
            default: return <Bell className="h-4 w-4" />;
        }
    };

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="relative">
                    <Bell className="h-5 w-5" />
                    {notifications.length > 0 && (
                        <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white">
                            {notifications.length}
                        </span>
                    )}
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80 p-0 rounded-2xl overflow-hidden shadow-2xl border-neutral-100 dark:border-neutral-800">
                <div className="flex items-center justify-between p-4 bg-neutral-50 dark:bg-neutral-900 border-b">
                    <h4 className="font-bold text-sm">Notifications</h4>
                    {notifications.length > 0 && (
                        <button 
                            onClick={markAllAsRead}
                            className="text-[10px] uppercase font-bold tracking-widest text-brand-moss hover:underline"
                        >
                            Mark all read
                        </button>
                    )}
                </div>

                <ScrollArea className="h-80">
                    {notifications.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full p-8 text-center space-y-2">
                            <Bell className="h-8 w-8 text-muted-foreground opacity-20" />
                            <p className="text-sm text-muted-foreground">All caught up!</p>
                        </div>
                    ) : (
                        <div className="flex flex-col">
                            {notifications.map((notification: any) => (
                                <div 
                                    key={notification.id}
                                    className="p-4 border-b last:border-0 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors flex gap-3 group relative cursor-pointer"
                                    onClick={() => handleNotificationClick(notification)}
                                >
                                    <div className="h-8 w-8 rounded-full bg-neutral-100 dark:bg-neutral-900 flex items-center justify-center shrink-0">
                                        {getIcon(notification.data.type)}
                                    </div>
                                    <div className="flex-1 space-y-1">
                                        <p className="text-sm leading-snug font-medium group-hover:text-brand-moss transition-colors">
                                            {notification.data.message}
                                        </p>
                                        <p className="text-[10px] text-muted-foreground">
                                            {new Date(notification.created_at).toLocaleString()}
                                        </p>
                                    </div>
                                    <div className="flex flex-col justify-center">
                                        <button 
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                markAsRead(notification.id);
                                            }}
                                            className="h-6 w-6 rounded-full border flex items-center justify-center opacity-40 group-hover:opacity-100 transition-opacity hover:bg-emerald-500 hover:text-white hover:border-emerald-500"
                                            title="Mark as read"
                                        >
                                            <Check className="h-3 w-3" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </ScrollArea>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
