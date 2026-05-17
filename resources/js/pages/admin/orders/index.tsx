import { Head, Link, useForm } from '@inertiajs/react';
import { Eye, Trash2, Clock, CheckCircle2, Truck, XCircle, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import AdminLayout from '@/layouts/admin/admin-layout';
import admin from '@/routes/admin';

interface Order {
    id: number;
    reference: string;
    status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
    payment_status: 'pending' | 'paid' | 'failed';
    total_amount: string;
    created_at: string;
    user: { name: string, email: string } | null;
}

export default function Index({ orders }: { orders: Order[] }) {
    const { delete: destroy } = useForm();

    const deleteOrder = (id: number) => {
        if (confirm('Are you sure you want to delete this order?')) {
            destroy(admin.orders.destroy(id).url);
        }
    };

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'pending': return <Badge variant="outline"><Clock className="mr-1 h-3 w-3" /> Pending</Badge>;
            case 'processing': return <Badge variant="secondary" className="bg-blue-100 text-blue-700 border-none">Processing</Badge>;
            case 'shipped': return <Badge variant="secondary" className="bg-amber-100 text-amber-700 border-none"><Truck className="mr-1 h-3 w-3" /> Shipped</Badge>;
            case 'delivered': return <Badge variant="default" className="bg-emerald-500">Delivered</Badge>;
            case 'cancelled': return <Badge variant="destructive">Cancelled</Badge>;
            default: return <Badge variant="secondary">{status}</Badge>;
        }
    };

    const getPaymentBadge = (status: string) => {
        switch (status) {
            case 'paid': return <Badge variant="default" className="bg-emerald-500">Paid</Badge>;
            case 'pending': return <Badge variant="outline" className="text-amber-600 border-amber-200">Pending</Badge>;
            case 'failed': return <Badge variant="destructive">Failed</Badge>;
            default: return <Badge variant="secondary">{status}</Badge>;
        }
    };

    return (
        <>
            <Head title="Manage Orders" />
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Orders</h1>
                    <p className="text-muted-foreground">Manage customer purchases and fulfillment</p>
                </div>

                <div className="rounded-md border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Reference</TableHead>
                                <TableHead>Customer</TableHead>
                                <TableHead>Amount</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Payment</TableHead>
                                <TableHead>Date</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {orders.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={7} className="h-24 text-center text-muted-foreground">
                                        No orders found.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                orders.map((order) => (
                                    <TableRow key={order.id}>
                                        <TableCell className="font-mono font-bold">{order.reference}</TableCell>
                                        <TableCell>
                                            <div className="flex flex-col">
                                                <span className="font-medium text-sm">{order.user?.name || 'Guest'}</span>
                                                <span className="text-[10px] text-muted-foreground">{order.user?.email}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell className="font-bold">₦{parseFloat(order.total_amount).toLocaleString()}</TableCell>
                                        <TableCell>{getStatusBadge(order.status)}</TableCell>
                                        <TableCell>{getPaymentBadge(order.payment_status)}</TableCell>
                                        <TableCell className="text-xs">
                                            {new Date(order.created_at).toLocaleDateString()}
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <div className="flex justify-end gap-2">
                                                <Button variant="ghost" size="icon" asChild>
                                                    <Link href={admin.orders.show(order.id).url}>
                                                        <Eye className="h-4 w-4" />
                                                    </Link>
                                                </Button>
                                                <Button variant="ghost" size="icon" className="text-destructive" onClick={() => deleteOrder(order.id)}>
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </div>
            </div>
        </>
    );
}

Index.layout = (page: React.ReactNode) => (
    <AdminLayout children={page} />
);
