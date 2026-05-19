import { Head, router, useForm } from '@inertiajs/react';
import { CreditCard, ToggleLeft, ToggleRight, Save } from 'lucide-react';
import AdminLayout from '@/layouts/admin/admin-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useState } from 'react';
import admin from '@/routes/admin';

interface PaymentMethod {
    id: number;
    name: string;
    type: string;
    is_active: boolean;
    credentials: any;
    instructions: string | null;
    sort_order: number;
}

export default function PaymentMethodsIndex({ paymentMethods }: { paymentMethods: PaymentMethod[] }) {
    const [editingMethod, setEditingMethod] = useState<number | null>(null);

    const toggleStatus = (methodId: number) => {
        router.post(admin.paymentMethods.toggle(methodId).url, {}, {
            preserveScroll: true,
        });
    };

    return (
        <>
            <Head title="Payment Methods" />

            <div className="flex h-full flex-1 flex-col gap-6 p-4">
                <div className="space-y-6">
                    <div>
                        <h1 className="text-3xl font-bold">Payment Methods</h1>
                        <p className="text-muted-foreground">
                            Manage payment gateways and manual payment options
                        </p>
                    </div>

                    <div className="grid gap-6">
                        {paymentMethods.map((method) => (
                            <PaymentMethodCard
                                key={method.id}
                                method={method}
                                isEditing={editingMethod === method.id}
                                onEdit={() => setEditingMethod(method.id)}
                                onCancel={() => setEditingMethod(null)}
                                onToggle={() => toggleStatus(method.id)}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}

function PaymentMethodCard({
    method,
    isEditing,
    onEdit,
    onCancel,
    onToggle,
}: {
    method: PaymentMethod;
    isEditing: boolean;
    onEdit: () => void;
    onCancel: () => void;
    onToggle: () => void;
}) {
    const { data, setData, patch, processing } = useForm({
        credentials: method.credentials || {},
        instructions: method.instructions || '',
        sort_order: method.sort_order,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        patch(admin.paymentMethods.update(method.id).url, {
            preserveScroll: true,
            onSuccess: () => onCancel(),
        });
    };

    return (
        <Card>
            <CardHeader>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <CreditCard className="h-6 w-6" />
                        <div>
                            <CardTitle>{method.name}</CardTitle>
                            <CardDescription className="capitalize">{method.type} Payment</CardDescription>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <Badge variant={method.is_active ? 'default' : 'secondary'}>
                            {method.is_active ? 'Active' : 'Inactive'}
                        </Badge>
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={onToggle}
                            className="gap-2"
                        >
                            {method.is_active ? (
                                <>
                                    <ToggleRight className="h-4 w-4" />
                                    Disable
                                </>
                            ) : (
                                <>
                                    <ToggleLeft className="h-4 w-4" />
                                    Enable
                                </>
                            )}
                        </Button>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                {isEditing ? (
                    <form onSubmit={handleSubmit} className="space-y-4">
                        {method.type === 'gateway' && (
                            <>
                                {method.name === 'Paystack' && (
                                    <>
                                        <div className="space-y-2">
                                            <Label htmlFor="public_key">Public Key</Label>
                                            <Input
                                                id="public_key"
                                                value={data.credentials.public_key || ''}
                                                onChange={(e) =>
                                                    setData('credentials', {
                                                        ...data.credentials,
                                                        public_key: e.target.value,
                                                    })
                                                }
                                                placeholder="pk_test_xxxxx or pk_live_xxxxx"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="secret_key">Secret Key</Label>
                                            <Input
                                                id="secret_key"
                                                type="password"
                                                value={data.credentials.secret_key || ''}
                                                onChange={(e) =>
                                                    setData('credentials', {
                                                        ...data.credentials,
                                                        secret_key: e.target.value,
                                                    })
                                                }
                                                placeholder="sk_test_xxxxx or sk_live_xxxxx"
                                            />
                                        </div>
                                    </>
                                )}

                                {method.name === 'Flutterwave' && (
                                    <>
                                        <div className="space-y-2">
                                            <Label htmlFor="public_key">Public Key</Label>
                                            <Input
                                                id="public_key"
                                                value={data.credentials.public_key || ''}
                                                onChange={(e) =>
                                                    setData('credentials', {
                                                        ...data.credentials,
                                                        public_key: e.target.value,
                                                    })
                                                }
                                                placeholder="FLWPUBK_TEST-xxxxx"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="secret_key">Secret Key</Label>
                                            <Input
                                                id="secret_key"
                                                type="password"
                                                value={data.credentials.secret_key || ''}
                                                onChange={(e) =>
                                                    setData('credentials', {
                                                        ...data.credentials,
                                                        secret_key: e.target.value,
                                                    })
                                                }
                                                placeholder="FLWSECK_TEST-xxxxx"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="encryption_key">Encryption Key</Label>
                                            <Input
                                                id="encryption_key"
                                                type="password"
                                                value={data.credentials.encryption_key || ''}
                                                onChange={(e) =>
                                                    setData('credentials', {
                                                        ...data.credentials,
                                                        encryption_key: e.target.value,
                                                    })
                                                }
                                                placeholder="FLWSECK_TESTxxxxx"
                                            />
                                        </div>
                                    </>
                                )}
                            </>
                        )}

                        {method.type === 'manual' && (
                            <>
                                <div className="space-y-2">
                                    <Label htmlFor="bank_name">Bank Name</Label>
                                    <Input
                                        id="bank_name"
                                        value={data.credentials.bank_name || ''}
                                        onChange={(e) =>
                                            setData('credentials', {
                                                ...data.credentials,
                                                bank_name: e.target.value,
                                            })
                                        }
                                        placeholder="First Bank of Nigeria"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="account_number">Account Number</Label>
                                    <Input
                                        id="account_number"
                                        value={data.credentials.account_number || ''}
                                        onChange={(e) =>
                                            setData('credentials', {
                                                ...data.credentials,
                                                account_number: e.target.value,
                                            })
                                        }
                                        placeholder="1234567890"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="account_name">Account Name</Label>
                                    <Input
                                        id="account_name"
                                        value={data.credentials.account_name || ''}
                                        onChange={(e) =>
                                            setData('credentials', {
                                                ...data.credentials,
                                                account_name: e.target.value,
                                            })
                                        }
                                        placeholder="A.S. Rajah Infinity Innovations"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="instructions">Payment Instructions</Label>
                                    <Textarea
                                        id="instructions"
                                        value={data.instructions}
                                        onChange={(e) => setData('instructions', e.target.value)}
                                        placeholder="Instructions for customers on how to complete payment..."
                                        rows={4}
                                    />
                                </div>
                            </>
                        )}

                        <div className="flex gap-2">
                            <Button type="submit" disabled={processing}>
                                <Save className="mr-2 h-4 w-4" />
                                Save Changes
                            </Button>
                            <Button type="button" variant="outline" onClick={onCancel}>
                                Cancel
                            </Button>
                        </div>
                    </form>
                ) : (
                    <div className="space-y-4">
                        {method.type === 'gateway' && (
                            <div className="space-y-2">
                                <p className="text-sm text-muted-foreground">
                                    Public Key: {method.credentials?.public_key ? '••••••••' : 'Not configured'}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                    Secret Key: {method.credentials?.secret_key ? '••••••••' : 'Not configured'}
                                </p>
                            </div>
                        )}

                        {method.type === 'manual' && (
                            <div className="space-y-2">
                                <p className="text-sm">
                                    <span className="font-medium">Bank:</span> {method.credentials?.bank_name || 'Not set'}
                                </p>
                                <p className="text-sm">
                                    <span className="font-medium">Account Number:</span> {method.credentials?.account_number || 'Not set'}
                                </p>
                                <p className="text-sm">
                                    <span className="font-medium">Account Name:</span> {method.credentials?.account_name || 'Not set'}
                                </p>
                                {method.instructions && (
                                    <div className="mt-4 rounded-lg bg-muted p-4">
                                        <p className="text-sm font-medium mb-2">Instructions:</p>
                                        <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                                            {method.instructions}
                                        </p>
                                    </div>
                                )}
                            </div>
                        )}

                        <Button variant="outline" onClick={onEdit}>
                            Edit Configuration
                        </Button>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}

PaymentMethodsIndex.layout = (page: React.ReactNode) => (
    <AdminLayout children={page} />
);
