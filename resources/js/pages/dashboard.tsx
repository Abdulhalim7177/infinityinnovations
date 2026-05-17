import { Head, Link } from '@inertiajs/react';
import { ShoppingBag, Clock, CheckCircle2, Package, ArrowRight, ExternalLink, Eye } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { dashboard, shop } from '@/routes';
import resources from '@/routes/resources';
import ordersRoutes from '@/routes/orders';

export default function Dashboard({ orders, stats }: { orders: any[], stats: any }) {
    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'pending': return <Badge variant="outline"><Clock className="mr-1 h-3 w-3" /> Pending</Badge>;
            case 'processing': return <Badge variant="secondary" className="bg-blue-100 text-blue-700 border-none">Processing</Badge>;
            case 'shipped': return <Badge variant="secondary" className="bg-amber-100 text-amber-700 border-none">Shipped</Badge>;
            case 'delivered': return <Badge variant="default" className="bg-emerald-500">Delivered</Badge>;
            case 'cancelled': return <Badge variant="destructive">Cancelled</Badge>;
            default: return <Badge variant="secondary">{status}</Badge>;
        }
    };

    return (
        <>
            <Head title="My Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-6 p-4">
                {/* Stats Grid */}
                <div className="grid gap-4 md:grid-cols-3">
                    <Card className="rounded-2xl border-neutral-100 dark:border-neutral-800">
                        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                            <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
                            <ShoppingBag className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.total_orders}</div>
                        </CardContent>
                    </Card>
                    <Card className="rounded-2xl border-neutral-100 dark:border-neutral-800">
                        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                            <CardTitle className="text-sm font-medium">Pending Orders</CardTitle>
                            <Clock className="h-4 w-4 text-amber-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.pending_orders}</div>
                        </CardContent>
                    </Card>
                    <Card className="rounded-2xl border-neutral-100 dark:border-neutral-800">
                        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                            <CardTitle className="text-sm font-medium">Total Saved</CardTitle>
                            <CheckCircle2 className="h-4 w-4 text-brand-moss" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-brand-moss">₦{stats.total_spent.toLocaleString()}</div>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                    {/* Recent Orders */}
                    <div className="lg:col-span-2">
                        <Card className="rounded-3xl border-neutral-100 dark:border-neutral-800">
                            <CardHeader className="flex flex-row items-center justify-between">
                                <div>
                                    <CardTitle>My Orders</CardTitle>
                                    <CardDescription>Track and manage your recent purchases</CardDescription>
                                </div>
                                <Button variant="ghost" size="sm" asChild>
                                    <Link href={shop().url}>
                                        Order More <ArrowRight className="ml-1 h-3 w-3" />
                                    </Link>
                                </Button>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Reference</TableHead>
                                            <TableHead>Amount</TableHead>
                                            <TableHead>Status</TableHead>
                                            <TableHead>Date</TableHead>
                                            <TableHead className="text-right">Action</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {orders.length === 0 ? (
                                            <TableRow>
                                                <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                                                    You haven't placed any orders yet.
                                                </TableCell>
                                            </TableRow>
                                        ) : (
                                            orders.map((order) => (
                                                <TableRow key={order.id}>
                                                    <TableCell className="font-mono font-bold text-xs">{order.reference}</TableCell>
                                                    <TableCell className="font-bold text-sm">₦{parseFloat(order.total_amount).toLocaleString()}</TableCell>
                                                    <TableCell>{getStatusBadge(order.status)}</TableCell>
                                                    <TableCell className="text-xs">
                                                        {new Date(order.created_at).toLocaleDateString()}
                                                    </TableCell>
                                                    <TableCell className="text-right">
                                                        <Button variant="ghost" size="icon" asChild>
                                                            <Link href={ordersRoutes.show(order.id).url}>
                                                                <Eye className="h-4 w-4" />
                                                            </Link>
                                                        </Button>
                                                    </TableCell>
                                                </TableRow>
                                            ))
                                        )}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Quick Actions / Links */}
                    <div className="space-y-6">
                        <Card className="rounded-3xl border-neutral-100 dark:border-neutral-800">
                            <CardHeader>
                                <CardTitle>Explore More</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <Link
                                    href={shop().url}
                                    className="flex items-center justify-between p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-900 hover:bg-brand-moss/5 transition-colors group"
                                >
                                    <div className="flex items-center gap-3">
                                        <Package className="h-5 w-5 text-brand-moss" />
                                        <span className="font-bold">Browse Products</span>
                                    </div>
                                    <ExternalLink className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                                </Link>

                                <Link
                                    href={resources.index().url}
                                    className="flex items-center justify-between p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-900 hover:bg-brand-moss/5 transition-colors group"
                                >
                                    <div className="flex items-center gap-3">
                                        <Package className="h-5 w-5 text-brand-moss" />
                                        <span className="font-bold">Health Resources</span>
                                    </div>
                                    <ExternalLink className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                                </Link>
                            </CardContent>
                        </Card>

                        <div className="p-6 rounded-3xl bg-brand-moss text-white flex flex-col gap-4">
                            <h4 className="font-bold text-lg leading-tight">Need help with an order?</h4>
                            <p className="text-sm opacity-80">Our support team is here for you. Contact us anytime.</p>
                            <Button variant="outline" className="w-full rounded-full border-white text-white hover:bg-white hover:text-brand-moss">
                                Contact Support
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard().url,
        },
    ],
};
