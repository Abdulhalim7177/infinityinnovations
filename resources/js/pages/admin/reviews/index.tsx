import { Head, Link, router } from '@inertiajs/react';
import { Star, CheckCircle, XCircle, Trash2, Search, Filter } from 'lucide-react';
import AdminLayout from '@/layouts/admin/admin-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { useState } from 'react';
import admin from '@/routes/admin';

export default function ReviewsIndex({ reviews, filters }: { reviews: any; filters: any }) {
    const [search, setSearch] = useState(filters.search || '');
    const [status, setStatus] = useState(filters.status || 'all');

    const handleSearch = () => {
        const params: any = { search };
        if (status !== 'all') {
            params.status = status;
        }
        router.get(admin.reviews.index().url, params, { preserveState: true });
    };

    const handleApprove = (reviewId: number) => {
        router.patch(admin.reviews.approve(reviewId).url, {}, {
            preserveScroll: true,
        });
    };

    const handleReject = (reviewId: number) => {
        router.patch(admin.reviews.reject(reviewId).url, {}, {
            preserveScroll: true,
        });
    };

    const handleDelete = (reviewId: number) => {
        if (confirm('Are you sure you want to delete this review?')) {
            router.delete(admin.reviews.destroy(reviewId).url, {
                preserveScroll: true,
            });
        }
    };

    const renderStars = (rating: number) => {
        return (
            <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                        key={star}
                        className={`h-4 w-4 ${
                            star <= rating
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-gray-300'
                        }`}
                    />
                ))}
            </div>
        );
    };

    return (
        <>
            <Head title="Product Reviews" />

            <div className="flex h-full flex-1 flex-col gap-6 p-4">
                <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold">Product Reviews</h1>
                        <p className="text-muted-foreground">
                            Manage and moderate customer product reviews
                        </p>
                    </div>
                </div>

                {/* Filters */}
                <div className="flex gap-4">
                    <div className="flex-1">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                placeholder="Search reviews..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                                className="pl-10"
                            />
                        </div>
                    </div>
                    <Select value={status} onValueChange={setStatus}>
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Filter by status" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Statuses</SelectItem>
                            <SelectItem value="pending">Pending</SelectItem>
                            <SelectItem value="approved">Approved</SelectItem>
                            <SelectItem value="rejected">Rejected</SelectItem>
                        </SelectContent>
                    </Select>
                    <Button onClick={handleSearch}>
                        <Filter className="mr-2 h-4 w-4" />
                        Apply Filters
                    </Button>
                </div>

                {/* Reviews Table */}
                <div className="rounded-lg border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Product</TableHead>
                                <TableHead>Customer</TableHead>
                                <TableHead>Rating</TableHead>
                                <TableHead>Review</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Date</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {reviews.data.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                                        No reviews found
                                    </TableCell>
                                </TableRow>
                            ) : (
                                reviews.data.map((review: any) => (
                                    <TableRow key={review.id}>
                                        <TableCell className="font-medium">
                                            {review.product?.name || 'N/A'}
                                        </TableCell>
                                        <TableCell>
                                            <div>
                                                <div className="font-medium">
                                                    {review.user?.name || review.guest_name || 'Guest'}
                                                </div>
                                                {review.verified_purchase && (
                                                    <Badge variant="outline" className="text-xs mt-1">
                                                        Verified Purchase
                                                    </Badge>
                                                )}
                                            </div>
                                        </TableCell>
                                        <TableCell>{renderStars(review.rating)}</TableCell>
                                        <TableCell>
                                            <div className="max-w-md">
                                                <div className="font-semibold text-sm mb-1">
                                                    {review.title}
                                                </div>
                                                <p className="text-sm text-muted-foreground line-clamp-2">
                                                    {review.comment}
                                                </p>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <Badge
                                                variant={
                                                    review.status === 'approved'
                                                        ? 'default'
                                                        : review.status === 'rejected'
                                                        ? 'destructive'
                                                        : 'secondary'
                                                }
                                            >
                                                {review.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-sm text-muted-foreground">
                                            {new Date(review.created_at).toLocaleDateString()}
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <div className="flex justify-end gap-2">
                                                {review.status !== 'approved' && (
                                                    <Button
                                                        size="sm"
                                                        variant="ghost"
                                                        onClick={() => handleApprove(review.id)}
                                                        className="text-green-600 hover:text-green-700 hover:bg-green-50"
                                                    >
                                                        <CheckCircle className="h-4 w-4" />
                                                    </Button>
                                                )}
                                                {review.status !== 'rejected' && (
                                                    <Button
                                                        size="sm"
                                                        variant="ghost"
                                                        onClick={() => handleReject(review.id)}
                                                        className="text-orange-600 hover:text-orange-700 hover:bg-orange-50"
                                                    >
                                                        <XCircle className="h-4 w-4" />
                                                    </Button>
                                                )}
                                                <Button
                                                    size="sm"
                                                    variant="ghost"
                                                    onClick={() => handleDelete(review.id)}
                                                    className="text-destructive hover:bg-destructive/10"
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </div>

                {/* Pagination */}
                {reviews.links.length > 3 && (
                    <div className="flex justify-center gap-2">
                        {reviews.links.map((link: any, idx: number) => (
                            <Link
                                key={idx}
                                href={link.url || '#'}
                                className={`px-4 py-2 rounded-lg text-sm transition-colors ${
                                    link.active
                                        ? 'bg-primary text-primary-foreground'
                                        : 'bg-secondary hover:bg-secondary/80'
                                } ${!link.url ? 'opacity-50 cursor-not-allowed' : ''}`}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                        ))}
                    </div>
                )}
                </div>
            </div>
        </>
    );
}

ReviewsIndex.layout = (page: React.ReactNode) => (
    <AdminLayout children={page} />
);
