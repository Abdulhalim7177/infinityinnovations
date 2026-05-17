import { Head, Link } from '@inertiajs/react';
import { ChevronLeft, Truck, CreditCard, Package, Calendar, MapPin, Phone, Mail, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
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
import { Separator } from '@/components/ui/separator';
import AppLayout from '@/layouts/app-layout';
import ordersRoutes from '@/routes/orders';

export default function Show({ order }: { order: any }) {
    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'pending': return <Badge variant="outline" className="px-4 py-1 text-sm font-bold uppercase tracking-wider border-2">Pending</Badge>;
            case 'processing': return <Badge variant="secondary" className="bg-blue-100 text-blue-700 border-none px-4 py-1 text-sm font-bold uppercase tracking-wider">Processing</Badge>;
            case 'shipped': return <Badge variant="secondary" className="bg-amber-100 text-amber-700 border-none px-4 py-1 text-sm font-bold uppercase tracking-wider">Shipped</Badge>;
            case 'delivered': return <Badge variant="default" className="bg-emerald-500 px-4 py-1 text-sm font-bold uppercase tracking-wider">Delivered</Badge>;
            case 'cancelled': return <Badge variant="destructive" className="px-4 py-1 text-sm font-bold uppercase tracking-wider">Cancelled</Badge>;
            default: return <Badge variant="secondary" className="px-4 py-1 text-sm font-bold uppercase tracking-wider">{status}</Badge>;
        }
    };

    return (
        <>
            <Head title={`Order #${order.reference}`} />
            <div className="flex h-full flex-1 flex-col gap-6 p-4 pb-20">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Button variant="outline" size="icon" className="rounded-full h-10 w-10 border-neutral-100 dark:border-neutral-800" asChild>
                            <Link href={ordersRoutes.index()}>
                                <ChevronLeft className="h-5 w-5" />
                            </Link>
                        </Button>
                        <div>
                            <h1 className="text-2xl font-bold tracking-tight">Order #{order.reference}</h1>
                            <p className="text-xs text-muted-foreground flex items-center gap-2">
                                <Calendar className="h-3 w-3" />
                                {new Date(order.created_at).toLocaleString()}
                            </p>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        {getStatusBadge(order.status)}
                        <Badge variant={order.payment_status === 'paid' ? 'default' : 'secondary'} className={order.payment_status === 'paid' ? 'bg-emerald-500 px-4 py-1 text-sm font-bold uppercase tracking-wider' : 'px-4 py-1 text-sm font-bold uppercase tracking-wider'}>
                            {order.payment_status === 'paid' ? 'PAID' : 'PENDING'}
                        </Badge>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                    <div className="lg:col-span-2 space-y-6">
                        <Card className="rounded-3xl border-neutral-100 dark:border-neutral-800 shadow-sm overflow-hidden">
                            <CardHeader className="bg-neutral-50/50 dark:bg-neutral-900/50 border-b border-neutral-100 dark:border-neutral-800">
                                <CardTitle className="flex items-center gap-2 text-brand-moss">
                                    <Package className="h-5 w-5" />
                                    Purchased Items
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-0">
                                <Table>
                                    <TableHeader>
                                        <TableRow className="hover:bg-transparent border-b border-neutral-100 dark:border-neutral-800">
                                            <TableHead className="px-6 py-4">Product</TableHead>
                                            <TableHead className="text-center py-4">Qty</TableHead>
                                            <TableHead className="text-right py-4">Price</TableHead>
                                            <TableHead className="text-right px-6 py-4">Total</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {order.items.map((item: any) => (
                                            <TableRow key={item.id} className="hover:bg-transparent border-b border-neutral-100 dark:border-neutral-800 last:border-0">
                                                <TableCell className="px-6 py-4">
                                                    <div className="flex flex-col">
                                                        <span className="font-bold text-sm">{item.product_name}</span>
                                                        <span className="text-[10px] opacity-60 uppercase tracking-widest">{item.variant_label}</span>
                                                    </div>
                                                </TableCell>
                                                <TableCell className="text-center font-bold">{item.quantity}</TableCell>
                                                <TableCell className="text-right">₦{parseFloat(item.price).toLocaleString()}</TableCell>
                                                <TableCell className="text-right px-6 py-4 font-black text-brand-moss">₦{(parseFloat(item.price) * item.quantity).toLocaleString()}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                                <div className="p-6 bg-neutral-50/50 dark:bg-neutral-900/50 border-t border-neutral-100 dark:border-neutral-800 space-y-3">
                                    <div className="flex justify-between text-sm">
                                        <span className="opacity-60">Subtotal</span>
                                        <span className="font-bold">₦{parseFloat(order.subtotal).toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="opacity-60">Shipping</span>
                                        <span className="font-bold">₦{parseFloat(order.shipping_fee).toLocaleString()}</span>
                                    </div>
                                    <Separator className="bg-neutral-200 dark:bg-neutral-800" />
                                    <div className="flex justify-between items-center pt-2">
                                        <span className="text-lg font-black uppercase tracking-widest opacity-40">Total</span>
                                        <span className="text-3xl font-black text-brand-moss dark:text-brand-mint">₦{parseFloat(order.total_amount).toLocaleString()}</span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    <div className="space-y-6">
                        <Card className="rounded-3xl border-neutral-100 dark:border-neutral-800 shadow-sm overflow-hidden">
                            <CardHeader className="bg-neutral-50/50 dark:bg-neutral-900/50 border-b border-neutral-100 dark:border-neutral-800">
                                <CardTitle className="flex items-center gap-2 text-brand-moss text-sm uppercase tracking-widest">
                                    <MapPin className="h-4 w-4" />
                                    Shipping Destination
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-6 space-y-6">
                                <div className="space-y-1">
                                    <p className="text-[10px] opacity-40 uppercase font-black tracking-widest">Recipient</p>
                                    <p className="font-bold">{order.shipping_details.name}</p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-[10px] opacity-40 uppercase font-black tracking-widest">Contact</p>
                                    <div className="space-y-1">
                                        <p className="flex items-center gap-2 text-sm">
                                            <Mail className="h-3 w-3 opacity-40" />
                                            {order.shipping_details.email}
                                        </p>
                                        <p className="flex items-center gap-2 text-sm">
                                            <Phone className="h-3 w-3 opacity-40" />
                                            {order.shipping_details.phone}
                                        </p>
                                    </div>
                                </div>
                                <div className="space-y-1 pt-4 border-t border-neutral-100 dark:border-neutral-800">
                                    <p className="text-[10px] opacity-40 uppercase font-black tracking-widest">Address</p>
                                    <p className="text-sm leading-relaxed font-medium">
                                        {order.shipping_details.address},<br />
                                        {order.shipping_details.city},<br />
                                        {order.shipping_details.state}
                                    </p>
                                </div>
                            </CardContent>
                        </Card>

                        <div className="p-8 rounded-3xl bg-brand-moss text-white flex flex-col gap-4 shadow-xl shadow-brand-moss/20">
                            <div className="h-12 w-12 rounded-2xl bg-white/10 flex items-center justify-center">
                                <Truck className="h-6 w-6" />
                            </div>
                            <h4 className="font-bold text-xl leading-tight">Order Tracking</h4>
                            <p className="text-sm opacity-80 leading-relaxed">Your order is being handled with care. You will receive updates as soon as your items are on the way.</p>
                            <Button variant="outline" className="w-full rounded-full border-white/20 text-white hover:bg-white hover:text-brand-moss font-bold">
                                Get Support
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

Show.layout = (page: React.ReactNode) => (
    <AppLayout children={page} />
);
