import { Head, Link } from '@inertiajs/react';
import { ChevronLeft, Edit } from 'lucide-react';
import { Button } from '@/components/ui/button';
import AdminLayout from '@/layouts/admin/admin-layout';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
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
        title: 'Product Details',
        href: '#',
    },
];

export default function Show({ product }: { product: any }) {
    return (
        <>
            <Head title={product.name} />
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Button variant="outline" size="icon" asChild>
                            <Link href={admin.products.index().url}>
                                <ChevronLeft className="h-4 w-4" />
                            </Link>
                        </Button>
                        <div>
                            <h1 className="text-2xl font-bold tracking-tight">{product.name}</h1>
                            <div className="flex gap-2 mt-1">
                                <Badge variant="outline">
                                    {product.type === 'no_pain_pal' ? 'No Pain Pal' : 'Infinity Pad'}
                                </Badge>
                                <Badge variant={product.is_active ? 'default' : 'secondary'}>
                                    {product.is_active ? 'Active' : 'Inactive'}
                                </Badge>
                            </div>
                        </div>
                    </div>
                    <Button asChild>
                        <Link href={admin.products.edit(product.id).url}>
                            <Edit className="mr-2 h-4 w-4" />
                            Edit Product
                        </Link>
                    </Button>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                    <div className="space-y-6 lg:col-span-2">
                        <Card>
                            <CardHeader>
                                <CardTitle>Description</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div>
                                    <h4 className="font-semibold text-sm uppercase text-muted-foreground tracking-wider mb-2">Short Description</h4>
                                    <p>{product.short_description}</p>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-sm uppercase text-muted-foreground tracking-wider mb-2">Full Description</h4>
                                    <p className="whitespace-pre-wrap">{product.full_description}</p>
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>Variants</CardTitle>
                                <CardDescription>SKUs and pricing for this product</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Label</TableHead>
                                            <TableHead>SKU</TableHead>
                                            <TableHead>Price</TableHead>
                                            <TableHead>Stock</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {product.variants.map((variant: any) => (
                                            <TableRow key={variant.id}>
                                                <TableCell className="font-medium">{variant.label}</TableCell>
                                                <TableCell>{variant.sku}</TableCell>
                                                <TableCell>₦{parseFloat(variant.price).toLocaleString()}</TableCell>
                                                <TableCell>
                                                    <span className={variant.stock_quantity <= variant.low_stock_threshold ? 'text-destructive font-bold' : ''}>
                                                        {variant.stock_quantity}
                                                    </span>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>FAQs</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {product.faqs.length === 0 ? (
                                    <p className="text-muted-foreground text-center py-4">No FAQs added.</p>
                                ) : (
                                    product.faqs.map((faq: any) => (
                                        <div key={faq.id} className="space-y-1">
                                            <p className="font-bold">{faq.question}</p>
                                            <p className="text-muted-foreground">{faq.answer}</p>
                                        </div>
                                    ))
                                )}
                            </CardContent>
                        </Card>
                    </div>

                    <div className="space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>Impact Metrics</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-2">
                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">Label:</span>
                                        <span className="font-medium">{product.impact_metric_label || 'N/A'}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">Value per Unit:</span>
                                        <span className="font-medium">{product.impact_metric_value_per_unit || 0}</span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>Images</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-2 gap-2">
                                    {product.images.map((image: any) => (
                                        <div key={image.id} className="relative aspect-square rounded-md overflow-hidden border">
                                            <img src={image.url} alt={image.alt_text} className="object-cover w-full h-full" />
                                        </div>
                                    ))}
                                    {product.images.length === 0 && (
                                        <p className="col-span-2 text-center text-muted-foreground py-4 text-sm">No images.</p>
                                    )}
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
    <AdminLayout children={page} breadcrumbs={breadcrumbs} />
);
