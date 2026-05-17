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
        title: 'Edit Post',
        href: '#',
    },
];

export default function Edit({ post, categories, tags }: { post: any, categories: any[], tags: any[] }) {
    return (
        <>
            <Head title={`Edit Post: ${post.title}`} />
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <div className="flex items-center gap-4">
                    <Button variant="outline" size="icon" asChild>
                        <Link href={admin.blogPosts.index().url}>
                            <ChevronLeft className="h-4 w-4" />
                        </Link>
                    </Button>
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Edit Post</h1>
                        <p className="text-muted-foreground">Modify your resource content</p>
                    </div>
                </div>

                <BlogPostForm post={post} categories={categories} tags={tags} />
            </div>
        </>
    );
}

Edit.layout = (page: React.ReactNode) => (
    <AdminLayout children={page} breadcrumbs={breadcrumbs} />
);
