import { Head, Link } from '@inertiajs/react';
import { ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import AdminLayout from '@/layouts/admin/admin-layout';
import { ProductForm } from '@/components/admin/products/product-form';
import admin from '@/routes/admin';

export default function Create() {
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

                <ProductForm />
            </div>
        </>
    );
}

Create.layout = (page: React.ReactNode) => (
    <AdminLayout children={page} />
);
