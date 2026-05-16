import { Head } from '@inertiajs/react';
import { Package, ShoppingCart, Users, TrendingUp, FileText } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AdminLayout from '@/layouts/admin/admin-layout';
import { BreadcrumbItem } from '@/types';
import admin from '@/routes/admin';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: admin.dashboard().url,
    },
];

export default function Dashboard() {
    const stats = [
        { name: 'Total Revenue', value: '₦0', icon: TrendingUp, change: '+0%', changeType: 'positive' },
        { name: 'Total Orders', value: '0', icon: ShoppingCart, change: '+0%', changeType: 'positive' },
        { name: 'Total Products', value: '2', icon: Package, change: '0', changeType: 'neutral' },
        { name: 'Blog Posts', value: '2', icon: FileText, change: '0', changeType: 'neutral' },
    ];

    return (
        <>
            <Head title="Admin Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    {stats.map((stat) => (
                        <Card key={stat.name}>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">{stat.name}</CardTitle>
                                <stat.icon className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{stat.value}</div>
                                <p className="text-xs text-muted-foreground">
                                    <span className={stat.changeType === 'positive' ? 'text-emerald-500' : 'text-rose-500'}>
                                        {stat.change}
                                    </span>{' '}
                                    from last month
                                </p>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                    <Card className="col-span-4">
                        <CardHeader>
                            <CardTitle>Overview</CardTitle>
                        </CardHeader>
                        <CardContent className="pl-2">
                            <div className="flex h-[200px] items-center justify-center text-muted-foreground">
                                Revenue chart placeholder
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="col-span-3">
                        <CardHeader>
                            <CardTitle>Recent Sales</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex h-[200px] items-center justify-center text-muted-foreground">
                                No recent sales
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}

Dashboard.layout = (page: React.ReactNode) => (
    <AdminLayout children={page} />
);
