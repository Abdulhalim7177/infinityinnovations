import { Head, Link } from '@inertiajs/react';
import { ShoppingBag, Clock, Package, Eye, ChevronRight, Calendar } from 'lucide-react';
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
import AppLayout from '@/layouts/app-layout';
import { orders as ordersRoutes } from '@/routes';

export default function Index({ orders }: { orders: any }) {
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
            <Head title="My Orders" />
            <div className="flex h-full flex-1 flex-col gap-6 p-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-brand-moss">My Orders</h1>
                    <p className="text-muted-foreground text-sm">Track your purchase history and order status</p>
                </div>

                <Card className="rounded-3xl border-neutral-100 dark:border-neutral-800">
                    <CardContent className="p-0">
                        <Table>
                            <TableHeader>
                                <TableRow className="hover:bg-transparent border-b border-neutral-100 dark:border-neutral-800">
                                    <TableHead className="px-6 py-4">Reference</TableHead>
                                    <TableHead className="py-4">Date</TableHead>
                                    <TableHead className="py-4">Status</TableHead>
                                    <TableHead className="py-4">Total</TableHead>
                                    <TableHead className="text-right px-6 py-4">Action</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {orders.data.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={5} className="h-40 text-center text-muted-foreground">
                                            <div className="flex flex-col items-center gap-2">
                                                <ShoppingBag className="h-8 w-8 opacity-20" />
                                                <p>You haven't placed any orders yet.</p>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    orders.data.map((order: any) => (
                                        <TableRow key={order.id} className="group hover:bg-neutral-50 dark:hover:bg-neutral-900 border-b border-neutral-100 dark:border-neutral-800 last:border-0">
                                            <TableCell className="px-6 py-4 font-mono font-bold text-xs uppercase">{order.reference}</TableCell>
                                            <TableCell className="py-4 text-xs">
                                                <div className="flex items-center gap-1">
                                                    <Calendar className="h-3 w-3 opacity-40" />
                                                    {new Date(order.created_at).toLocaleDateString()}
                                                </div>
                                            </TableCell>
                                            <TableCell className="py-4">{getStatusBadge(order.status)}</TableCell>
                                            <TableCell className="py-4 font-black text-brand-moss">₦{parseFloat(order.total_amount).toLocaleString()}</TableCell>
                                            <TableCell className="text-right px-6 py-4">
                                                <Button variant="ghost" size="sm" className="rounded-full hover:bg-brand-moss/10 hover:text-brand-moss" asChild>
                                                    <Link href={route('orders.show', order.id)}>
                                                        View <ChevronRight className="ml-1 h-3 w-3" />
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

                {/* Pagination */}
                {orders.links.length > 3 && (
                    <div className="flex justify-center gap-2 mt-4">
                        {orders.links.map((link: any, idx: number) => (
                            <Link
                                key={idx}
                                href={link.url || '#'}
                                className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                                    link.active 
                                        ? 'bg-brand-moss text-white' 
                                        : 'bg-white border border-neutral-100 hover:bg-neutral-50 dark:bg-neutral-900 dark:border-neutral-800'
                                } ${!link.url ? 'opacity-40 cursor-not-allowed' : ''}`}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                        ))}
                    </div>
                )}
            </div>
        </>
    );
}

Index.layout = (page: React.ReactNode) => (
    <AppLayout children={page} />
);
