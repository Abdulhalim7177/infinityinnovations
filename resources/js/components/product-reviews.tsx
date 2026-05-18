import { useForm, usePage } from '@inertiajs/react';
import { Star, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useState } from 'react';
import products from '@/routes/products';

interface Review {
    id: number;
    rating: number;
    title: string;
    comment: string;
    user?: { name: string };
    guest_name?: string;
    verified_purchase: boolean;
    created_at: string;
}

interface ProductReviewsProps {
    productSlug: string;
    reviews?: Review[];
    averageRating?: number;
    totalReviews?: number;
}

export default function ProductReviews({ productSlug, reviews = [], averageRating = 0, totalReviews = 0 }: ProductReviewsProps) {
    const { auth } = usePage().props as any;
    const [selectedRating, setSelectedRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);

    const { data, setData, post, processing, reset, errors } = useForm({
        rating: 0,
        title: '',
        comment: '',
        guest_name: '',
        guest_email: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(products.reviews.store(productSlug).url, {
            onSuccess: () => {
                reset();
                setSelectedRating(0);
            },
        });
    };

    const renderStars = (rating: number, interactive = false, size = 'h-5 w-5') => {
        return (
            <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                        key={star}
                        className={`${size} cursor-${interactive ? 'pointer' : 'default'} transition-colors ${
                            star <= (interactive ? (hoverRating || selectedRating) : rating)
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-gray-300'
                        }`}
                        onClick={() => {
                            if (interactive) {
                                setSelectedRating(star);
                                setData('rating', star);
                            }
                        }}
                        onMouseEnter={() => interactive && setHoverRating(star)}
                        onMouseLeave={() => interactive && setHoverRating(0)}
                    />
                ))}
            </div>
        );
    };

    return (
        <div className="space-y-12">
            {/* Reviews Summary */}
            <div className="text-center">
                <h2 className="text-3xl font-bold mb-4">Customer Reviews</h2>
                {totalReviews > 0 ? (
                    <div className="flex flex-col items-center gap-2">
                        <div className="flex items-center gap-2">
                            {renderStars(averageRating)}
                            <span className="text-2xl font-bold">{averageRating}</span>
                            <span className="text-muted-foreground">out of 5</span>
                        </div>
                        <p className="text-muted-foreground">Based on {totalReviews} review{totalReviews !== 1 ? 's' : ''}</p>
                    </div>
                ) : (
                    <p className="text-muted-foreground">No reviews yet. Be the first to review!</p>
                )}
            </div>

            <Separator />

            {/* Write a Review */}
            <Card>
                <CardHeader>
                    <CardTitle>Write a Review</CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Rating */}
                        <div className="space-y-2">
                            <Label>Your Rating *</Label>
                            <div className="flex items-center gap-2">
                                {renderStars(data.rating, true, 'h-8 w-8')}
                                {selectedRating > 0 && (
                                    <span className="text-sm text-muted-foreground ml-2">
                                        {selectedRating} star{selectedRating !== 1 ? 's' : ''}
                                    </span>
                                )}
                            </div>
                            {errors.rating && <p className="text-sm text-destructive">{errors.rating}</p>}
                        </div>

                        {/* Guest Info */}
                        {!auth.user && (
                            <div className="grid sm:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="guest_name">Your Name *</Label>
                                    <Input
                                        id="guest_name"
                                        value={data.guest_name}
                                        onChange={(e) => setData('guest_name', e.target.value)}
                                        placeholder="John Doe"
                                    />
                                    {errors.guest_name && <p className="text-sm text-destructive">{errors.guest_name}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="guest_email">Your Email *</Label>
                                    <Input
                                        id="guest_email"
                                        type="email"
                                        value={data.guest_email}
                                        onChange={(e) => setData('guest_email', e.target.value)}
                                        placeholder="john@example.com"
                                    />
                                    {errors.guest_email && <p className="text-sm text-destructive">{errors.guest_email}</p>}
                                </div>
                            </div>
                        )}

                        {/* Title */}
                        <div className="space-y-2">
                            <Label htmlFor="title">Review Title *</Label>
                            <Input
                                id="title"
                                value={data.title}
                                onChange={(e) => setData('title', e.target.value)}
                                placeholder="Sum up your experience"
                            />
                            {errors.title && <p className="text-sm text-destructive">{errors.title}</p>}
                        </div>

                        {/* Comment */}
                        <div className="space-y-2">
                            <Label htmlFor="comment">Your Review *</Label>
                            <Textarea
                                id="comment"
                                value={data.comment}
                                onChange={(e) => setData('comment', e.target.value)}
                                placeholder="Share your thoughts about this product..."
                                className="min-h-[120px]"
                            />
                            {errors.comment && <p className="text-sm text-destructive">{errors.comment}</p>}
                        </div>

                        <Button type="submit" disabled={processing} className="rounded-full px-8">
                            {processing ? 'Submitting...' : 'Submit Review'}
                        </Button>
                    </form>
                </CardContent>
            </Card>

            {/* Reviews List */}
            {reviews.length > 0 && (
                <div className="space-y-6">
                    <h3 className="text-2xl font-bold">Reviews ({totalReviews})</h3>
                    <div className="space-y-6">
                        {reviews.map((review) => (
                            <Card key={review.id}>
                                <CardContent className="pt-6">
                                    <div className="flex items-start gap-4">
                                        <div className="h-12 w-12 rounded-full bg-brand-blue/10 flex items-center justify-center shrink-0">
                                            <User className="h-6 w-6 text-brand-blue" />
                                        </div>
                                        <div className="flex-1 space-y-3">
                                            <div className="flex items-start justify-between">
                                                <div>
                                                    <div className="flex items-center gap-2 mb-1">
                                                        <span className="font-bold">
                                                            {review.user?.name || review.guest_name || 'Anonymous'}
                                                        </span>
                                                        {review.verified_purchase && (
                                                            <Badge variant="outline" className="text-xs">
                                                                Verified Purchase
                                                            </Badge>
                                                        )}
                                                    </div>
                                                    {renderStars(review.rating, false, 'h-4 w-4')}
                                                </div>
                                                <span className="text-sm text-muted-foreground">
                                                    {new Date(review.created_at).toLocaleDateString()}
                                                </span>
                                            </div>
                                            <div>
                                                <h4 className="font-semibold mb-2">{review.title}</h4>
                                                <p className="text-muted-foreground leading-relaxed">{review.comment}</p>
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
