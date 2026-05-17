import { Head, Link, useForm } from '@inertiajs/react';
import { ChevronLeft, Truck, CreditCard, User, Package, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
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
import AdminLayout from '@/layouts/admin/admin-layout';
import admin from '@/routes/admin';

export default function Show({ order }: { order: any }) {
    const { data, setData, patch, processing } = useForm({
        status: order.status,
        payment_status: order.payment_status,
    });

    const updateOrder = () => {
        patch(admin.orders.update(order.id).url);
    };

    return (
        <>
            <Head title={`Order #${order.reference}`} />
            <div className="flex h-full flex-1 flex-col gap-4 p-4 pb-20">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Button variant="outline" size="icon" asChild>
                            <Link href={admin.orders.index().url}>
                                <ChevronLeft className="h-4 w-4" />
                            </Link>
                        </Button>
                        <div>
                            <h1 className="text-2xl font-bold tracking-tight">Order #{order.reference}</h1>
                            <p className="text-sm text-muted-foreground">
                                Placed on {new Date(order.created_at).toLocaleString()}
                            </p>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <Badge variant="outline" className="px-4 py-1 text-sm font-bold uppercase tracking-wider border-2">
                            {order.status}
                        </Badge>
                        <Badge variant={order.payment_status === 'paid' ? 'default' : 'secondary'} className={order.payment_status === 'paid' ? 'bg-emerald-500 px-4 py-1 text-sm' : 'px-4 py-1 text-sm'}>
                            {order.payment_status === 'paid' ? 'PAID' : 'PAYMENT PENDING'}
                        </Badge>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                    <div className="lg:col-span-2 space-y-6">
                        <Card className="rounded-3xl border-neutral-100 dark:border-neutral-800">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Package className="h-5 w-5 text-brand-moss" />
                                    Order Items
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Product</TableHead>
                                            <TableHead>SKU</TableHead>
                                            <TableHead className="text-center">Qty</TableHead>
                                            <TableHead className="text-right">Price</TableHead>
                                            <TableHead className="text-right">Total</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {order.items.map((item: any) => (
                                            <TableRow key={item.id}>
                                                <TableCell>
                                                    <div className="flex flex-col">
                                                        <span className="font-bold">{item.product_name}</span>
                                                        <span className="text-[10px] opacity-60">{item.variant_label}</span>
                                                    </div>
                                                </TableCell>
                                                <TableCell className="font-mono text-xs">{item.sku}</TableCell>
                                                <TableCell className="text-center font-bold">{item.quantity}</TableCell>
                                                <TableCell className="text-right">₦{parseFloat(item.price).toLocaleString()}</TableCell>
                                                <TableCell className="text-right font-black text-brand-moss">₦{(parseFloat(item.price) * item.quantity).toLocaleString()}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                                <div className="mt-6 space-y-2 text-sm">
                                    <div className="flex justify-between">
                                        <span className="opacity-60">Subtotal</span>
                                        <span className="font-bold">₦{parseFloat(order.subtotal).toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="opacity-60">Shipping</span>
                                        <span className="font-bold">₦{parseFloat(order.shipping_fee).toLocaleString()}</span>
                                    </div>
                                    <Separator className="my-2" />
                                    <div className="flex justify-between text-lg font-black pt-2">
                                        <span>Total</span>
                                        <span className="text-brand-moss dark:text-brand-mint text-2xl">₦{parseFloat(order.total_amount).toLocaleString()}</span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    <div className="space-y-6">
                        <Card className="rounded-3xl border-neutral-100 dark:border-neutral-800">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <User className="h-5 w-5 text-brand-moss" />
                                    Customer Details
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-1">
                                    <p className="text-xs opacity-60 uppercase font-bold tracking-widest text-brand-moss">Name</p>
                                    <p className="font-bold">{order.shipping_details.name}</p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-xs opacity-60 uppercase font-bold tracking-widest text-brand-moss">Email</p>
                                    <p className="font-medium underline text-blue-500">{order.shipping_details.email}</p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-xs opacity-60 uppercase font-bold tracking-widest text-brand-moss">Phone</p>
                                    <p className="font-bold">{order.shipping_details.phone}</p>
                                </div>
                                <Separator />
                                <div className="space-y-1">
                                    <p className="text-xs opacity-60 uppercase font-bold tracking-widest text-brand-moss flex items-center gap-1">
                                        <Truck className="h-3 w-3" /> Shipping Address
                                    </p>
                                    <p className="text-sm leading-relaxed whitespace-pre-wrap">
                                        {order.shipping_details.address},<br />
                                        {order.shipping_details.city},<br />
                                        {order.shipping_details.state}
                                    </p>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="rounded-3xl border-neutral-100 dark:border-neutral-800">
                            <CardHeader>
                                <CardTitle>Actions</CardTitle>
                                <CardDescription>Update order and payment status</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    <p className="text-xs font-bold uppercase opacity-60">Order Status</p>
                                    <Select value={data.status} onValueChange={(val) => setData('status', val)}>
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="pending">Pending</SelectItem>
                                            <SelectItem value="processing">Processing</SelectItem>
                                            <SelectItem value="shipped">Shipped</SelectItem>
                                            <SelectItem value="delivered">Delivered</SelectItem>
                                            <SelectItem value="cancelled">Cancelled</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <p className="text-xs font-bold uppercase opacity-60">Payment Status</p>
                                    <Select value={data.payment_status} onValueChange={(val) => setData('payment_status', val)}>
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="pending">Pending</SelectItem>
                                            <SelectItem value="paid">Paid</SelectItem>
                                            <SelectItem value="failed">Failed</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <Button className="w-full bg-brand-moss hover:bg-brand-moss/90 font-bold" onClick={updateOrder} disabled={processing}>
                                    Save Changes
                                </Button>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </>
    );
}

Show.layout = (page: React.ReactNode) => (
    <AdminLayout children={page} />
);
