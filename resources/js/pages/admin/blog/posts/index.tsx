import { Head, Link, useForm } from '@inertiajs/react';
import { Edit, Plus, Trash2, Eye, Calendar, User } from 'lucide-react';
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
import { BreadcrumbItem } from '@/types';
import admin from '@/routes/admin';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: admin.dashboard().url,
    },
    {
        title: 'Blog Posts',
        href: admin.blogPosts.index().url,
    },
];

interface Post {
    id: number;
    title: string;
    slug: string;
    status: 'draft' | 'published' | 'scheduled';
    published_at: string;
    category: { name: string };
    author: { name: string };
    view_count: number;
}

export default function Index({ posts }: { posts: Post[] }) {
    const { delete: destroy } = useForm();

    const deletePost = (id: number) => {
        if (confirm('Are you sure you want to delete this post?')) {
            destroy(admin.blogPosts.destroy(id).url);
        }
    };

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'published':
                return <Badge variant="default" className="bg-emerald-500">Published</Badge>;
            case 'draft':
                return <Badge variant="secondary">Draft</Badge>;
            case 'scheduled':
                return <Badge variant="outline" className="border-amber-500 text-amber-500">Scheduled</Badge>;
            default:
                return <Badge variant="secondary">{status}</Badge>;
        }
    };

    return (
        <>
            <Head title="Blog Posts" />
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Blog Posts</h1>
                        <p className="text-muted-foreground">Manage your resources and articles</p>
                    </div>
                    <Button asChild>
                        <Link href={admin.blogPosts.create().url}>
                            <Plus className="mr-2 h-4 w-4" />
                            New Post
                        </Link>
                    </Button>
                </div>

                <div className="rounded-md border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Title</TableHead>
                                <TableHead>Category</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Author</TableHead>
                                <TableHead>Views</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {posts.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                                        No posts found.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                posts.map((post) => (
                                    <TableRow key={post.id}>
                                        <TableCell className="font-medium max-w-[300px] truncate">
                                            {post.title}
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant="outline">{post.category.name}</Badge>
                                        </TableCell>
                                        <TableCell>
                                            {getStatusBadge(post.status)}
                                            {post.status === 'published' && post.published_at && (
                                                <div className="flex items-center mt-1 text-[10px] text-muted-foreground">
                                                    <Calendar className="h-3 w-3 mr-1" />
                                                    {new Date(post.published_at).toLocaleDateString()}
                                                </div>
                                            )}
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex items-center text-sm">
                                                <User className="h-3 w-3 mr-1" />
                                                {post.author.name}
                                            </div>
                                        </TableCell>
                                        <TableCell>{post.view_count}</TableCell>
                                        <TableCell className="text-right">
                                            <div className="flex justify-end gap-2">
                                                <Button variant="ghost" size="icon" asChild>
                                                    <a href={`/resources/${post.slug}`} target="_blank" rel="noopener noreferrer">
                                                        <Eye className="h-4 w-4" />
                                                    </a>
                                                </Button>
                                                <Button variant="ghost" size="icon" asChild>
                                                    <Link href={admin.blogPosts.edit(post.id).url}>
                                                        <Edit className="h-4 w-4" />
                                                    </Link>
                                                </Button>
                                                <Button variant="ghost" size="icon" className="text-destructive" onClick={() => deletePost(post.id)}>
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
