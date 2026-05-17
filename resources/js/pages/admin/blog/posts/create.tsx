import { Head, Link } from '@inertiajs/react';
import { ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import AdminLayout from '@/layouts/admin/admin-layout';
import { BlogPostForm } from '@/components/admin/blog/posts/blog-post-form';
import admin from '@/routes/admin';
import { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: admin.dashboard().url,
    },
    {
        title: 'Blog Posts',
        href: admin.blogPosts.index().url,
    },
    {
        title: 'Create Post',
        href: admin.blogPosts.create().url,
    },
];

export default function Create({ categories, tags }: { categories: any[], tags: any[] }) {
    return (
        <>
            <Head title="New Blog Post" />
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <div className="flex items-center gap-4">
                    <Button variant="outline" size="icon" asChild>
                        <Link href={admin.blogPosts.index().url}>
                            <ChevronLeft className="h-4 w-4" />
                        </Link>
                    </Button>
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">New Blog Post</h1>
                        <p className="text-muted-foreground">Create and publish a new resource</p>
                    </div>
                </div>

                <BlogPostForm categories={categories} tags={tags} />
            </div>
        </>
    );
}

Create.layout = (page: React.ReactNode) => (
    <AdminLayout children={page} breadcrumbs={breadcrumbs} />
);
