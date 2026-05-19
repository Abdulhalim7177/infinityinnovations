import { Head, useForm, Link } from '@inertiajs/react';
import { ChevronLeft, Loader2, CreditCard, Truck, ShieldCheck, Building2, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import AppHeaderLayout from '@/layouts/app/app-header-layout';
import { home } from '@/routes';
import { store as checkoutStore } from '@/routes/checkout';
import { useState } from 'react';

interface PaymentMethod {
    id: number;
    name: string;
    type: string;
    is_active: boolean;
    credentials: any;
    instructions: string | null;
}

export default function Checkout({ 
    cartItems, 
    user, 
    paymentMethods = [] 
}: { 
    cartItems: any[], 
    user: any,
    paymentMethods?: PaymentMethod[]
}) {
    const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<number | null>(
        paymentMethods.length > 0 ? paymentMethods[0].id : null
    );

    const { data, setData, post, processing, errors } = useForm({
        name: user?.name || '',
        email: user?.email || '',
        phone: '',
        address: '',
        city: '',
        state: '',
        payment_method_id: paymentMethods.length > 0 ? paymentMethods[0].id : null,
        payment_proof: '',
    });

    const subtotal = cartItems.reduce((acc, item) => acc + (parseFloat(item.variant.price) * item.quantity), 0);
    const shippingFee = 2000;
    const total = subtotal + shippingFee;

    const selectedMethod = paymentMethods.find(m => m.id === selectedPaymentMethod);

    const handlePaymentMethodChange = (methodId: number) => {
        setSelectedPaymentMethod(methodId);
        setData('payment_method_id', methodId);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(checkoutStore().url);
    };

    return (
        <>
            <Head title="Checkout" />
            
            <main className="mx-auto max-w-7xl px-6 py-12">
                <div className="mb-8">
                    <Button variant="ghost" className="p-0 hover:bg-transparent hover:text-brand-moss" asChild>
                        <Link href={home().url}>
                            <ChevronLeft className="mr-2 h-4 w-4" />
                            Back to Shopping
                        </Link>
                    </Button>
                    <h1 className="text-3xl font-extrabold mt-4">Checkout</h1>
                </div>

                <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-6">
                        <Card className="rounded-3xl border-neutral-100 dark:border-neutral-800 shadow-sm">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Truck className="h-5 w-5 text-brand-moss" />
                                    Shipping Information
                                </CardTitle>
                                <CardDescription>Where should we send your order?</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="name">Full Name</Label>
                                        <Input
                                            id="name"
                                            value={data.name}
                                            onChange={(e) => setData('name', e.target.value)}
                                            required
                                        />
                                        {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="email">Email Address</Label>
                                        <Input
                                            id="email"
                                            type="email"
                                            value={data.email}
                                            onChange={(e) => setData('email', e.target.value)}
                                            required
                                        />
                                        {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
                                    </div>
                                </div>
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="phone">Phone Number</Label>
                                        <Input
                                            id="phone"
                                            value={data.phone}
                                            onChange={(e) => setData('phone', e.target.value)}
                                            required
                                        />
                                        {errors.phone && <p className="text-sm text-destructive">{errors.phone}</p>}
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="city">City</Label>
                                        <Input
                                            id="city"
                                            value={data.city}
                                            onChange={(e) => setData('city', e.target.value)}
                                            required
                                        />
                                        {errors.city && <p className="text-sm text-destructive">{errors.city}</p>}
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="address">Street Address</Label>
                                    <Input
                                        id="address"
                                        value={data.address}
                                        onChange={(e) => setData('address', e.target.value)}
                                        required
                                    />
                                    {errors.address && <p className="text-sm text-destructive">{errors.address}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="state">State</Label>
                                    <Input
                                        id="state"
                                        value={data.state}
                                        onChange={(e) => setData('state', e.target.value)}
                                        required
                                    />
                                    {errors.state && <p className="text-sm text-destructive">{errors.state}</p>}
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="rounded-3xl border-neutral-100 dark:border-neutral-800 shadow-sm">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <CreditCard className="h-5 w-5 text-brand-moss" />
                                    Payment Method
                                </CardTitle>
                                <CardDescription>Choose your preferred payment method</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {paymentMethods.length === 0 ? (
                                    <div className="p-6 rounded-2xl border-2 border-dashed border-neutral-200 text-center">
                                        <p className="text-sm text-muted-foreground">No payment methods available</p>
                                    </div>
                                ) : (
                                    paymentMethods.map((method) => (
                                        <button
                                            key={method.id}
                                            type="button"
                                            onClick={() => handlePaymentMethodChange(method.id)}
                                            className={`w-full p-4 rounded-2xl border-2 transition-all text-left ${
                                                selectedPaymentMethod === method.id
                                                    ? 'border-brand-moss bg-brand-moss/5 dark:border-brand-mint dark:bg-brand-mint/5'
                                                    : 'border-neutral-200 hover:border-neutral-300 dark:border-neutral-800'
                                            }`}
                                        >
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-3">
                                                    <div className={`h-10 w-10 rounded-full flex items-center justify-center font-bold ${
                                                        selectedPaymentMethod === method.id
                                                            ? 'bg-brand-moss text-white dark:bg-brand-mint dark:text-neutral-900'
                                                            : 'bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400'
                                                    }`}>
                                                        {method.type === 'gateway' ? (
                                                            <CreditCard className="h-5 w-5" />
                                                        ) : (
                                                            <Building2 className="h-5 w-5" />
                                                        )}
                                                    </div>
                                                    <div>
                                                        <p className="font-bold">{method.name}</p>
                                                        <p className="text-xs opacity-60">
                                                            {method.type === 'gateway' 
                                                                ? 'Cards, Transfer, USSD' 
                                                                : 'Bank Transfer'}
                                                        </p>
                                                    </div>
                                                </div>
                                                {selectedPaymentMethod === method.id && (
                                                    <CheckCircle2 className="h-5 w-5 text-brand-moss dark:text-brand-mint" />
                                                )}
                                            </div>
                                        </button>
                                    ))
                                )}

                                {/* Show bank details for manual payment */}
                                {selectedMethod && selectedMethod.type === 'manual' && (
                                    <div className="mt-4 p-6 rounded-2xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
                                        <div className="flex items-center gap-2 mb-4">
                                            <ShieldCheck className="h-5 w-5 text-brand-moss dark:text-brand-mint" />
                                            <h3 className="font-bold">Bank Account Details</h3>
                                        </div>
                                        <div className="space-y-3 mb-4">
                                            <div>
                                                <p className="text-xs opacity-60 mb-1">Bank Name</p>
                                                <p className="font-bold">{selectedMethod.credentials?.bank_name || 'N/A'}</p>
                                            </div>
                                            <div>
                                                <p className="text-xs opacity-60 mb-1">Account Number</p>
                                                <p className="font-bold text-lg">{selectedMethod.credentials?.account_number || 'N/A'}</p>
                                            </div>
                                            <div>
                                                <p className="text-xs opacity-60 mb-1">Account Name</p>
                                                <p className="font-bold">{selectedMethod.credentials?.account_name || 'N/A'}</p>
                                            </div>
                                        </div>
                                        {selectedMethod.instructions && (
                                            <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800">
                                                <p className="text-sm opacity-80 whitespace-pre-wrap">{selectedMethod.instructions}</p>
                                            </div>
                                        )}
                                    </div>
                                )}

                                {errors.payment_method_id && (
                                    <p className="text-sm text-destructive">{errors.payment_method_id}</p>
                                )}
                            </CardContent>
                        </Card>
                    </div>

                    <div className="space-y-6">
                        <Card className="rounded-3xl border-neutral-100 dark:border-neutral-800 shadow-sm sticky top-32">
                            <CardHeader>
                                <CardTitle>Order Summary</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2">
                                    {cartItems.map((item) => (
                                        <div key={item.id} className="flex justify-between gap-4 text-sm">
                                            <div className="flex-1">
                                                <p className="font-bold">{item.variant.product.name}</p>
                                                <p className="text-xs opacity-60">{item.variant.label} × {item.quantity}</p>
                                            </div>
                                            <p className="font-medium">₦{(parseFloat(item.variant.price) * item.quantity).toLocaleString()}</p>
                                        </div>
                                    ))}
                                </div>
                                <Separator />
                                <div className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span className="opacity-60">Subtotal</span>
                                        <span>₦{subtotal.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="opacity-60">Shipping</span>
                                        <span>₦{shippingFee.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between text-lg font-black pt-2">
                                        <span>Total</span>
                                        <span className="text-brand-moss dark:text-brand-mint">₦{total.toLocaleString()}</span>
                                    </div>
                                </div>
                            </CardContent>
                            <CardFooter>
                                <Button type="submit" className="w-full rounded-full h-12 text-lg font-bold bg-brand-moss hover:bg-brand-moss/90 text-white" disabled={processing || !selectedPaymentMethod}>
                                    {processing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                    {selectedMethod?.type === 'manual' ? 'Place Order' : 'Pay Now'}
                                </Button>
                            </CardFooter>
                        </Card>
                    </div>
                </form>
            </main>
        </>
    );
}

Checkout.layout = (page: React.ReactNode) => (
    <AppHeaderLayout children={page} />
);
