import { Head, useForm, Link } from '@inertiajs/react';
import { ChevronLeft, Loader2, CreditCard, Truck, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import AppHeaderLayout from '@/layouts/app/app-header-layout';
import { home } from '@/routes';
import { store as checkoutStore } from '@/routes/checkout';

export default function Checkout({ cartItems, user }: { cartItems: any[], user: any }) {
    const { data, setData, post, processing, errors } = useForm({
        name: user?.name || '',
        email: user?.email || '',
        phone: '',
        address: '',
        city: '',
        state: '',
    });

    const subtotal = cartItems.reduce((acc, item) => acc + (parseFloat(item.variant.price) * item.quantity), 0);
    const shippingFee = 2000;
    const total = subtotal + shippingFee;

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
                                <CardDescription>Secure payment via Paystack</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="p-6 rounded-2xl border-2 border-brand-moss bg-brand-moss/5 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="h-10 w-10 rounded-full bg-brand-moss flex items-center justify-center text-white font-bold italic">P</div>
                                        <div>
                                            <p className="font-bold">Paystack</p>
                                            <p className="text-xs opacity-60">Cards, Transfer, USSD</p>
                                        </div>
                                    </div>
                                    <ShieldCheck className="h-5 w-5 text-brand-moss" />
                                </div>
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
                                <Button type="submit" className="w-full rounded-full h-12 text-lg font-bold bg-brand-moss hover:bg-brand-moss/90 text-white" disabled={processing}>
                                    {processing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                    Pay Now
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
