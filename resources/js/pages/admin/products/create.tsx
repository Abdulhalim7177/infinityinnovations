import { Head, Link } from '@inertiajs/react';
import { ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import AdminLayout from '@/layouts/admin/admin-layout';
import { ProductForm } from '@/components/admin/products/product-form';
import { BreadcrumbItem } from '@/types';
import admin from '@/routes/admin';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: admin.dashboard().url,
    },
    {
        title: 'Products',
        href: admin.products.index().url,
    },
    {
        title: 'Create Product',
        href: admin.products.create().url,
    },
];

export default function Create({ types = [] }: { types?: string[] }) {
    return (
        <>
            <Head title="Add Product" />
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <div className="flex items-center gap-4">
                    <Button variant="outline" size="icon" asChild>
                        <Link href={admin.products.index().url}>
                            <ChevronLeft className="h-4 w-4" />
                        </Link>
                    </Button>
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Add Product</h1>
                        <p className="text-muted-foreground">Create a new product in your catalog</p>
                    </div>
                </div>

                <ProductForm types={types} />
            </div>
        </>
    );
}

Create.layout = (page: React.ReactNode) => (
    <AdminLayout children={page} breadcrumbs={breadcrumbs} />
);
