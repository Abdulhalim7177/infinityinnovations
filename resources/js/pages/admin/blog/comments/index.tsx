import { Head, useForm } from '@inertiajs/react';
import { Check, X, Trash2, MessageSquare, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import AdminLayout from '@/layouts/admin/admin-layout';
import admin from '@/routes/admin';
import { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: admin.dashboard().url,
    },
    {
        title: 'Blog Comments',
        href: admin.blogComments.index().url,
    },
];

interface Comment {
    id: number;
    body: string;
    status: 'pending' | 'approved' | 'rejected';
    created_at: string;
    post: { title: string, slug: string };
    user: { name: string, email: string } | null;
    guest_name?: string;
    guest_email?: string;
}

export default function Index({ comments }: { comments: Comment[] }) {
    const { patch, delete: destroy } = useForm();

    const approveComment = (id: number) => {
        patch(admin.blogComments.approve(id).url);
    };

    const rejectComment = (id: number) => {
        patch(admin.blogComments.reject(id).url);
    };

    const deleteComment = (id: number) => {
        if (confirm('Are you sure you want to delete this comment?')) {
            destroy(admin.blogComments.destroy(id).url);
        }
    };

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'approved':
                return <Badge variant="default" className="bg-emerald-500">Approved</Badge>;
            case 'pending':
                return <Badge variant="secondary" className="bg-amber-500">Pending</Badge>;
            case 'rejected':
                return <Badge variant="destructive">Rejected</Badge>;
            default:
                return <Badge variant="secondary">{status}</Badge>;
        }
    };

    return (
        <>
            <Head title="Blog Comments" />
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <div className="flex flex-col">
                    <h1 className="text-2xl font-bold tracking-tight">Blog Comments</h1>
                    <p className="text-muted-foreground">Moderate user discussions on your resources</p>
                </div>

                <div className="rounded-md border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Comment</TableHead>
                                <TableHead>User</TableHead>
                                <TableHead>Post</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {comments.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                                        No comments found.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                comments.map((comment) => (
                                    <TableRow key={comment.id}>
                                        <TableCell className="max-w-[400px]">
                                            <p className="text-sm line-clamp-3">{comment.body}</p>
                                            <span className="text-[10px] text-muted-foreground">
                                                {new Date(comment.created_at).toLocaleString()}
                                            </span>
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex flex-col">
                                                <span className="font-medium">
                                                    {comment.user ? comment.user.name : (comment.guest_name || 'Guest')}
                                                </span>
                                                <span className="text-xs text-muted-foreground">
                                                    {comment.user ? comment.user.email : (comment.guest_email || 'N/A')}
                                                </span>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex items-center text-sm max-w-[200px] truncate">
                                                <span className="truncate">{comment.post.title}</span>
                                                <a href={`/resources/${comment.post.slug}`} target="_blank" className="ml-1 text-brand-blue">
                                                    <ExternalLink className="h-3 w-3" />
                                                </a>
                                            </div>
                                        </TableCell>
                                        <TableCell>{getStatusBadge(comment.status)}</TableCell>
                                        <TableCell className="text-right">
                                            <div className="flex justify-end gap-2">
                                                {comment.status !== 'approved' && (
                                                    <Button variant="ghost" size="icon" className="text-emerald-500" onClick={() => approveComment(comment.id)}>
                                                        <Check className="h-4 w-4" />
                                                    </Button>
                                                )}
                                                {comment.status !== 'rejected' && (
                                                    <Button variant="ghost" size="icon" className="text-amber-500" onClick={() => rejectComment(comment.id)}>
                                                        <X className="h-4 w-4" />
                                                    </Button>
                                                )}
                                                <Button variant="ghost" size="icon" className="text-destructive" onClick={() => deleteComment(comment.id)}>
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
            </div>
        </>
    );
}

Index.layout = (page: React.ReactNode) => (
    <AdminLayout children={page} breadcrumbs={breadcrumbs} />
);
