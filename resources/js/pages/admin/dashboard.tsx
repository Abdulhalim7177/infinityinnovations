import { Head, Link } from '@inertiajs/react';
import { Package, ShoppingCart, Users, TrendingUp, FileText, ArrowRight, Eye } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import AdminLayout from '@/layouts/admin/admin-layout';
import { BreadcrumbItem } from '@/types';
import admin from '@/routes/admin';
import { 
    BarChart, 
    Bar, 
    XAxis, 
    YAxis, 
    CartesianGrid, 
    Tooltip as ChartTooltip, 
    ResponsiveContainer,
    Cell
} from 'recharts';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: admin.dashboard().url,
    },
];

interface Stat {
    name: string;
    value: string;
    icon: string;
    change: string;
    changeType: 'positive' | 'negative' | 'neutral';
}

const iconMap: Record<string, any> = {
    TrendingUp,
    ShoppingCart,
    Package,
    FileText,
    Users,
};

export default function Dashboard({ stats, recentSales, overviewData }: { stats: Stat[], recentSales: any[], overviewData: any[] }) {
    return (
        <>
            <Head title="Admin Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-6 p-4">
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
                    {stats.map((stat) => {
                        const Icon = iconMap[stat.icon] || Package;
                        return (
                            <Card key={stat.name} className="rounded-2xl border-neutral-100 dark:border-neutral-800">
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium">{stat.name}</CardTitle>
                                    <Icon className="h-4 w-4 text-muted-foreground" />
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">{stat.value}</div>
                                    <p className="text-xs text-muted-foreground">
                                        <span className={stat.changeType === 'positive' ? 'text-emerald-500' : stat.changeType === 'negative' ? 'text-rose-500' : ''}>
                                            {stat.change}
                                        </span>{' '}
                                        from last month
                                    </p>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
                    <Card className="col-span-4 rounded-3xl border-neutral-100 dark:border-neutral-800 shadow-sm">
                        <CardHeader>
                            <CardTitle>Revenue Overview</CardTitle>
                            <CardDescription>Monthly revenue generated over the last 6 months</CardDescription>
                        </CardHeader>
                        <CardContent className="pl-2">
                            <div className="h-[350px] w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={overviewData}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.3} />
                                        <XAxis 
                                            dataKey="name" 
                                            stroke="#888888" 
                                            fontSize={12} 
                                            tickLine={false} 
                                            axisLine={false} 
                                        />
                                        <YAxis
                                            stroke="#888888"
                                            fontSize={12}
                                            tickLine={false}
                                            axisLine={false}
                                            tickFormatter={(value) => `₦${value.toLocaleString()}`}
                                        />
                                        <ChartTooltip 
                                            cursor={{ fill: 'rgba(0,0,0,0.05)' }}
                                            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                                            formatter={(value: number) => [`₦${value.toLocaleString()}`, 'Revenue']}
                                        />
                                        <Bar 
                                            dataKey="total" 
                                            fill="var(--color-brand-moss)" 
                                            radius={[6, 6, 0, 0]} 
                                            barSize={40}
                                        >
                                            {overviewData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={index === overviewData.length - 1 ? '#4a5d4e' : '#a3b899'} />
                                            ))}
                                        </Bar>
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </CardContent>
                    </Card>
                    
                    <Card className="col-span-3 rounded-3xl border-neutral-100 dark:border-neutral-800 shadow-sm">
                        <CardHeader className="flex flex-row items-center justify-between">
                            <div>
                                <CardTitle>Recent Sales</CardTitle>
                                <CardDescription>Latest confirmed transactions</CardDescription>
                            </div>
                            <Button variant="ghost" size="sm" asChild>
                                <Link href={admin.orders.index().url}>
                                    All Orders <ArrowRight className="ml-1 h-3 w-3" />
                                </Link>
                            </Button>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Customer</TableHead>
                                        <TableHead className="text-right">Amount</TableHead>
                                        <TableHead className="text-right">Action</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {recentSales.length === 0 ? (
                                        <TableRow>
                                            <TableCell colSpan={3} className="h-24 text-center text-muted-foreground">
                                                No recent sales.
                                            </TableCell>
                                        </TableRow>
                                    ) : (
                                        recentSales.map((order) => (
                                            <TableRow key={order.id}>
                                                <TableCell>
                                                    <div className="flex flex-col">
                                                        <span className="font-medium text-sm">{order.user?.name || 'Guest'}</span>
                                                        <span className="text-[10px] opacity-60 font-mono uppercase">{order.reference}</span>
                                                    </div>
                                                </TableCell>
                                                <TableCell className="text-right font-bold">
                                                    ₦{parseFloat(order.total_amount).toLocaleString()}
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
            </div>
        </>
    );
}

Dashboard.layout = (page: React.ReactNode) => (
    <AdminLayout children={page} breadcrumbs={breadcrumbs} />
);
