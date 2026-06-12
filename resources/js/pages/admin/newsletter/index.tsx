import { Head, router } from '@inertiajs/react';
import AdminLayout from '@/layouts/admin/admin-layout';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { format } from 'date-fns';
import { Trash2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useState } from 'react';
import { useDebounce } from 'use-debounce';
import { useEffect } from 'react';

interface Subscriber {
    id: number;
    email: string;
    name: string | null;
    is_active: boolean;
    subscribed_at: string;
}

interface Props {
    subscribers: {
        data: Subscriber[];
        current_page: number;
        last_page: number;
    };
    filters: {
        search?: string;
    };
}

export default function NewsletterIndex({ subscribers, filters }: Props) {
    const [search, setSearch] = useState(filters.search || '');
    const [debouncedSearch] = useDebounce(search, 300);

    useEffect(() => {
        if (debouncedSearch !== filters.search) {
            router.get('/admin/newsletter-subscribers', { search: debouncedSearch }, {
                preserveState: true,
                replace: true,
            });
        }
    }, [debouncedSearch, filters.search]);

    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this subscriber?')) {
            router.delete(`/admin/newsletter-subscribers/${id}`);
        }
    };

    return (
        <AdminLayout
            breadcrumbs={[
                { title: 'Dashboard', href: '/admin/dashboard' },
                { title: 'Newsletter Subscribers', href: '/admin/newsletter-subscribers' },
            ]}
        >
            <Head title="Newsletter Subscribers" />

            <div className="flex flex-col gap-6 p-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold tracking-tight">Newsletter Subscribers</h1>
                </div>

                <div className="flex items-center gap-4">
                    <Input
                        placeholder="Search email or name..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="max-w-sm"
                    />
                </div>

                <div className="rounded-md border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Email</TableHead>
                                <TableHead>Name</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Subscribed At</TableHead>
                                <TableHead className="w-[100px]">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {subscribers.data.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={5} className="py-8 text-center text-neutral-500">
                                        No subscribers found
                                    </TableCell>
                                </TableRow>
                            ) : (
                                subscribers.data.map((subscriber) => (
                                    <TableRow key={subscriber.id}>
                                        <TableCell className="font-medium">{subscriber.email}</TableCell>
                                        <TableCell>{subscriber.name || '-'}</TableCell>
                                        <TableCell>
                                            <span className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${subscriber.is_active ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'}`}>
                                                {subscriber.is_active ? 'Active' : 'Unsubscribed'}
                                            </span>
                                        </TableCell>
                                        <TableCell>
                                            {format(new Date(subscriber.subscribed_at), 'MMM d, yyyy')}
                                        </TableCell>
                                        <TableCell>
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                onClick={() => handleDelete(subscriber.id)}
                                                className="text-red-600 hover:bg-red-50 hover:text-red-700 dark:text-red-400 dark:hover:bg-red-950/50"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </div>
            </div>
        </AdminLayout>
    );
}
