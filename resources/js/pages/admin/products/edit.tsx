import { Head, Link } from '@inertiajs/react';
import { ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import AdminLayout from '@/layouts/admin/admin-layout';
import { ProductForm } from '@/components/admin/products/product-form';
import admin from '@/routes/admin';

export default function Edit({ product }: { product: any }) {
    return (
        <>
            <Head title={`Edit ${product.name}`} />
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <div className="flex items-center gap-4">
                    <Button variant="outline" size="icon" asChild>
                        <Link href={admin.products.index().url}>
                            <ChevronLeft className="h-4 w-4" />
                        </Link>
                    </Button>
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Edit Product</h1>
                        <p className="text-muted-foreground">Modify product details and variants</p>
                    </div>
                </div>

                <ProductForm product={product} />
            </div>
        </>
    );
}

Edit.layout = (page: React.ReactNode) => (
    <AdminLayout children={page} />
);
