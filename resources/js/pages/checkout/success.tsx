import { Head, Link } from '@inertiajs/react';
import { CheckCircle2, ShoppingBag, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import AppHeaderLayout from '@/layouts/app/app-header-layout';
import { home, shop } from '@/routes';

export default function Success({ order }: { order: any }) {
    const isManualPayment = order.payment_method?.type === 'manual' || order.payment_status === 'pending';

    return (
        <>
            <Head title="Order Successful" />
            
            <main className="mx-auto max-w-3xl px-6 py-24">
                <div className="flex flex-col items-center text-center space-y-6">
                    <div className="h-20 w-20 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                        <CheckCircle2 className="h-12 w-12 text-emerald-500" />
                    </div>
                    <h1 className="text-4xl font-black">Thank you for your order!</h1>
                    <p className="text-xl opacity-60 max-w-lg">
                        Your order <span className="font-bold text-foreground">#{order.reference}</span> has been placed successfully{isManualPayment ? ' and is awaiting payment confirmation' : ' and is being processed'}.
                    </p>

                    {isManualPayment && (
                        <div className="w-full p-6 rounded-2xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
                            <p className="text-sm text-amber-900 dark:text-amber-200">
                                <strong>Payment Pending:</strong> Please complete your bank transfer and we will process your order once payment is confirmed. You will receive an email confirmation.
                            </p>
                        </div>
                    )}

                    <Card className="w-full rounded-3xl border-neutral-100 dark:border-neutral-800 bg-white dark:bg-neutral-900 mt-8">
                        <CardHeader>
                            <CardTitle>Order Summary</CardTitle>
                            <CardDescription>Sent to {order.shipping_details.address}, {order.shipping_details.city}</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                {order.items.map((item: any) => (
                                    <div key={item.id} className="flex justify-between text-sm">
                                        <span>{item.product_name} ({item.variant_label}) × {item.quantity}</span>
                                        <span className="font-medium">₦{parseFloat(item.price).toLocaleString()}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="border-t pt-4 flex justify-between font-black text-xl">
                                <span>{isManualPayment ? 'Total Amount' : 'Total Paid'}</span>
                                <span className="text-brand-moss dark:text-brand-mint">₦{parseFloat(order.total_amount).toLocaleString()}</span>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="flex flex-col sm:flex-row gap-4 w-full pt-8">
                        <Button className="flex-1 rounded-full h-12 text-lg font-bold bg-brand-moss hover:bg-brand-moss/90 text-white" asChild>
                            <Link href={shop().url}>
                                Continue Shopping
                                <ShoppingBag className="ml-2 h-5 w-5" />
                            </Link>
                        </Button>
                        <Button variant="outline" className="flex-1 rounded-full h-12 text-lg font-bold border-brand-moss text-brand-moss hover:bg-brand-moss hover:text-white" asChild>
                            <Link href={home().url}>
                                Back to Home
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Link>
                        </Button>
                    </div>
                </div>
            </main>
        </>
    );
}

Success.layout = (page: React.ReactNode) => (
    <AppHeaderLayout children={page} />
);
