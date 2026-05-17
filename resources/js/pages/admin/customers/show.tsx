import { Head, Link } from '@inertiajs/react';
import { ChevronLeft, Mail, Calendar, ShoppingCart, TrendingUp, User, Clock, CheckCircle2, Eye } from 'lucide-react';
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
import AdminLayout from '@/layouts/admin/admin-layout';
import admin from '@/routes/admin';

interface Order {
    id: number;
    reference: string;
    status: string;
    payment_status: string;
    total_amount: string;
    created_at: string;
}

interface Customer {
    id: number;
    name: string;
    email: string;
    created_at: string;
    orders: Order[];
}

export default function Show({ customer, ordersCount, totalSpent }: { customer: Customer, ordersCount: number, totalSpent: number }) {
    return (
        <>
            <Head title={`Customer: ${customer.name}`} />
            <div className="flex h-full flex-1 flex-col gap-4 p-4 pb-20">
                <div className="flex items-center gap-4">
                    <Button variant="outline" size="icon" asChild>
                        <Link href={admin.customers.index().url}>
                            <ChevronLeft className="h-4 w-4" />
                        </Link>
                    </Button>
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">{customer.name}</h1>
                        <p className="text-sm text-muted-foreground flex items-center gap-2">
                            <Mail className="h-3 w-3" /> {customer.email}
                        </p>
                    </div>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                    <Card className="rounded-2xl border-neutral-100 dark:border-neutral-800">
                        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                            <CardTitle className="text-sm font-medium">Joined Date</CardTitle>
                            <Calendar className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{new Date(customer.created_at).toLocaleDateString()}</div>
                        </CardContent>
                    </Card>
                    <Card className="rounded-2xl border-neutral-100 dark:border-neutral-800">
                        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                            <CardTitle className="text-sm font-medium">Lifetime Orders</CardTitle>
                            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{ordersCount}</div>
                        </CardContent>
                    </Card>
                    <Card className="rounded-2xl border-neutral-100 dark:border-neutral-800">
                        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                            <CardTitle className="text-sm font-medium">Total Lifetime Spend</CardTitle>
                            <TrendingUp className="h-4 w-4 text-brand-moss" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-brand-moss dark:text-brand-mint">₦{totalSpent.toLocaleString()}</div>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                    <div className="lg:col-span-2">
                        <Card className="rounded-3xl border-neutral-100 dark:border-neutral-800 h-full">
                            <CardHeader>
                                <CardTitle>Recent Orders</CardTitle>
                                <CardDescription>Last 10 orders from this customer</CardDescription>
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
                                        {customer.orders.length === 0 ? (
                                            <TableRow>
                                                <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                                                    No orders yet.
                                                </TableCell>
                                            </TableRow>
                                        ) : (
                                            customer.orders.map((order) => (
                                                <TableRow key={order.id}>
                                                    <TableCell className="font-mono text-xs font-bold">{order.reference}</TableCell>
                                                    <TableCell className="font-bold">₦{parseFloat(order.total_amount).toLocaleString()}</TableCell>
                                                    <TableCell>
                                                        <Badge variant="outline" className="text-[10px] uppercase font-bold tracking-tighter">
                                                            {order.status}
                                                        </Badge>
                                                    </TableCell>
                                                    <TableCell className="text-xs">
                                                        {new Date(order.created_at).toLocaleDateString()}
                                                    </TableCell>
                                                    <TableCell className="text-right">
                                                        <Button variant="ghost" size="icon" asChild>
                                                            <Link href={admin.orders.show(order.id).url}>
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

                    <div className="space-y-6">
                        <Card className="rounded-3xl border-neutral-100 dark:border-neutral-800">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-brand-moss">
                                    <Clock className="h-5 w-5" />
                                    Customer Insights
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="space-y-2">
                                    <p className="text-xs font-bold uppercase opacity-60">Status</p>
                                    <div className="flex items-center gap-2">
                                        <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                                        <span className="font-medium">Active Account</span>
                                    </div>
                                </div>
                                <Separator />
                                <div className="space-y-2">
                                    <p className="text-xs font-bold uppercase opacity-60">Email Verified</p>
                                    <p className="text-sm">Account email is verified.</p>
                                </div>
                                <Separator />
                                <div className="space-y-2">
                                    <p className="text-xs font-bold uppercase opacity-60">Marketing</p>
                                    <p className="text-sm">Subscribed to newsletter (Optional).</p>
                                </div>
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
