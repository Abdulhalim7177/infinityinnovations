import { Head } from '@inertiajs/react';
import { 
    BarChart3, 
    TrendingUp, 
    ShoppingCart, 
    AlertTriangle, 
    ArrowUpRight, 
    Package,
    PieChart as PieChartIcon
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import AdminLayout from '@/layouts/admin/admin-layout';
import { 
    BarChart, 
    Bar, 
    XAxis, 
    YAxis, 
    CartesianGrid, 
    Tooltip as ChartTooltip, 
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell
} from 'recharts';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

const COLORS = ['#4a5d4e', '#a3b899', '#d98c5f', '#f4e9cd', '#2c3e50'];

export default function Reports({ salesSummary, bestSellers, lowStockItems, revenueByType }: any) {
    const pieData = revenueByType.map((item: any) => ({
        name: item.type === 'no_pain_pal' ? 'No Pain Pal' : 'Infinity Pad',
        value: parseFloat(item.total_revenue)
    }));

    return (
        <>
            <Head title="Performance Reports" />
            <div className="flex h-full flex-1 flex-col gap-6 p-4 pb-20">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Performance Reports</h1>
                    <p className="text-muted-foreground">Detailed insights into sales and inventory performance</p>
                </div>

                {/* 30-Day Summary Cards */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    <Card className="rounded-2xl border-neutral-100 dark:border-neutral-800">
                        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                            <CardTitle className="text-sm font-medium">30-Day Revenue</CardTitle>
                            <TrendingUp className="h-4 w-4 text-brand-moss" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">₦{salesSummary.revenue.toLocaleString()}</div>
                            <p className="text-xs text-muted-foreground">Confirmed paid orders</p>
                        </CardContent>
                    </Card>
                    <Card className="rounded-2xl border-neutral-100 dark:border-neutral-800">
                        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                            <CardTitle className="text-sm font-medium">30-Day Orders</CardTitle>
                            <ShoppingCart className="h-4 w-4 text-brand-moss" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{salesSummary.orders}</div>
                            <p className="text-xs text-muted-foreground">Total volume</p>
                        </CardContent>
                    </Card>
                    <Card className="rounded-2xl border-neutral-100 dark:border-neutral-800">
                        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                            <CardTitle className="text-sm font-medium">Avg. Order Value</CardTitle>
                            <ArrowUpRight className="h-4 w-4 text-brand-moss" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                ₦{salesSummary.orders > 0 ? (salesSummary.revenue / salesSummary.orders).toLocaleString() : 0}
                            </div>
                            <p className="text-xs text-muted-foreground">Revenue per order</p>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
                    {/* Best Sellers */}
                    <Card className="rounded-3xl border-neutral-100 dark:border-neutral-800 shadow-sm">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Package className="h-5 w-5 text-brand-moss" />
                                Best Selling Products
                            </CardTitle>
                            <CardDescription>Top 5 variants by sales volume</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Product</TableHead>
                                        <TableHead className="text-right">Units Sold</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {bestSellers.length === 0 ? (
                                        <TableRow>
                                            <TableCell colSpan={2} className="h-24 text-center text-muted-foreground">
                                                No sales recorded yet.
                                            </TableCell>
                                        </TableRow>
                                    ) : (
                                        bestSellers.map((item: any, idx: number) => (
                                            <TableRow key={idx}>
                                                <TableCell>
                                                    <span className="font-bold text-sm">{item.product_name}</span>
                                                    <span className="ml-2 text-xs opacity-60">({item.variant_label})</span>
                                                </TableCell>
                                                <TableCell className="text-right font-black text-brand-moss">
                                                    {item.total_sold}
                                                </TableCell>
                                            </TableRow>
                                        ))
                                    )}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>

                    {/* Revenue by Type */}
                    <Card className="rounded-3xl border-neutral-100 dark:border-neutral-800 shadow-sm">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <PieChartIcon className="h-5 w-5 text-brand-moss" />
                                Revenue by Brand
                            </CardTitle>
                            <CardDescription>Distribution between No Pain Pal & Infinity Pads</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="h-[250px] w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={pieData}
                                            cx="50%"
                                            cy="50%"
                                            innerRadius={60}
                                            outerRadius={80}
                                            paddingAngle={5}
                                            dataKey="value"
                                        >
                                            {pieData.map((entry: any, index: number) => (
                                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                            ))}
                                        </Pie>
                                        <ChartTooltip 
                                            formatter={(value: number) => [`₦${value.toLocaleString()}`, 'Total Revenue']}
                                        />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                            <div className="flex justify-center gap-6 mt-4">
                                {pieData.map((entry: any, index: number) => (
                                    <div key={index} className="flex items-center gap-2">
                                        <div className="h-3 w-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                                        <span className="text-xs font-medium">{entry.name}</span>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Low Stock Alerts */}
                <Card className="rounded-3xl border-rose-100 bg-rose-50/30 dark:bg-rose-900/10 dark:border-rose-900/50">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-rose-600">
                            <AlertTriangle className="h-5 w-5" />
                            Inventory Alerts
                        </CardTitle>
                        <CardDescription>Items currently at or below low-stock threshold</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Product</TableHead>
                                    <TableHead>Variant</TableHead>
                                    <TableHead className="text-center">Threshold</TableHead>
                                    <TableHead className="text-right text-rose-600">Current Stock</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {lowStockItems.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={4} className="h-24 text-center text-muted-foreground">
                                            All inventory levels are healthy.
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    lowStockItems.map((item: any) => (
                                        <TableRow key={item.id}>
                                            <TableCell className="font-bold">{item.product.name}</TableCell>
                                            <TableCell>{item.label}</TableCell>
                                            <TableCell className="text-center opacity-60">{item.low_stock_threshold}</TableCell>
                                            <TableCell className="text-right">
                                                <Badge variant="destructive" className="font-bold">
                                                    {item.stock_quantity} remaining
                                                </Badge>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

Reports.layout = (page: React.ReactNode) => (
    <AdminLayout children={page} />
);
