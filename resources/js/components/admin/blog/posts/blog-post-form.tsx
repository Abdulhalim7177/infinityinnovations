import { useForm } from '@inertiajs/react';
import { Loader2, ArrowLeft, Image as ImageIcon } from 'lucide-react';
import { FormEventHandler, useState } from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import admin from '@/routes/admin';

interface BlogPostFormProps {
    post?: any;
    categories: any[];
    tags: any[];
}

export function BlogPostForm({ post, categories, tags }: BlogPostFormProps) {
    const isEditing = !!post;
    const [tagInput, setTagInput] = useState('');

    const { data, setData, post: store, put, processing, errors } = useForm({
        blog_category_id: post?.blog_category_id || '',
        title: post?.title || '',
        slug: post?.slug || '',
        excerpt: post?.excerpt || '',
        body: post?.body || '',
        status: post?.status || 'draft',
        published_at: post?.published_at ? new Date(post.published_at).toISOString().slice(0, 16) : '',
        featured_image: post?.featured_image || '',
        meta_title: post?.meta_title || '',
        meta_description: post?.meta_description || '',
        og_image: post?.og_image || '',
        comments_enabled: post?.comments_enabled ?? true,
        tags: post?.tags?.map((t: any) => t.name) || [],
    });

    const handleSubmit: FormEventHandler = (e) => {
        e.preventDefault();
        if (isEditing) {
            put(admin.blogPosts.update(post.id).url);
        } else {
            store(admin.blogPosts.store().url);
        }
    };

    const addTag = () => {
        if (tagInput.trim() && !data.tags.includes(tagInput.trim())) {
            setData('tags', [...data.tags, tagInput.trim()]);
            setTagInput('');
        }
    };

    const removeTag = (tagToRemove: string) => {
        setData('tags', data.tags.filter((tag: string) => tag !== tagToRemove));
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-8 pb-10">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                <div className="space-y-6 lg:col-span-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Post Content</CardTitle>
                            <CardDescription>The main content of your article</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="title">Title</Label>
                                <Input
                                    id="title"
                                    value={data.title}
                                    onChange={(e) => {
                                        setData('title', e.target.value);
                                        if (!isEditing) {
                                            setData('slug', e.target.value.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, ''));
                                        }
                                    }}
                                    placeholder="e.g., How to use No Pain Pal"
                                    required
                                />
                                {errors.title && <p className="text-sm text-destructive">{errors.title}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="slug">Slug</Label>
                                <Input
                                    id="slug"
                                    value={data.slug}
                                    onChange={(e) => setData('slug', e.target.value)}
                                    placeholder="how-to-use-no-pain-pal"
                                    required
                                />
                                {errors.slug && <p className="text-sm text-destructive">{errors.slug}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="excerpt">Excerpt</Label>
                                <Textarea
                                    id="excerpt"
                                    value={data.excerpt}
                                    onChange={(e) => setData('excerpt', e.target.value)}
                                    placeholder="A short summary of the post..."
                                    rows={3}
                                />
                                {errors.excerpt && <p className="text-sm text-destructive">{errors.excerpt}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="body">Body</Label>
                                {/* TODO: Replace with TipTap Editor */}
                                <Textarea
                                    id="body"
                                    value={data.body}
                                    onChange={(e) => setData('body', e.target.value)}
                                    placeholder="Write your content here..."
                                    className="min-h-[400px] font-mono text-sm"
                                    required
                                />
                                {errors.body && <p className="text-sm text-destructive">{errors.body}</p>}
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>SEO Metadata</CardTitle>
                            <CardDescription>Optimize your post for search engines</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="meta_title">Meta Title</Label>
                                <Input
                                    id="meta_title"
                                    value={data.meta_title}
                                    onChange={(e) => setData('meta_title', e.target.value)}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="meta_description">Meta Description</Label>
                                <Textarea
                                    id="meta_description"
                                    value={data.meta_description}
                                    onChange={(e) => setData('meta_description', e.target.value)}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="og_image">OG Image URL</Label>
                                <Input
                                    id="og_image"
                                    value={data.og_image}
                                    onChange={(e) => setData('og_image', e.target.value)}
                                />
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Publishing</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="status">Status</Label>
                                <Select value={data.status} onValueChange={(value) => setData('status', value)}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="draft">Draft</SelectItem>
                                        <SelectItem value="published">Published</SelectItem>
                                        <SelectItem value="scheduled">Scheduled</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            {data.status === 'scheduled' && (
                                <div className="space-y-2">
                                    <Label htmlFor="published_at">Publish At</Label>
                                    <Input
                                        id="published_at"
                                        type="datetime-local"
                                        value={data.published_at}
                                        onChange={(e) => setData('published_at', e.target.value)}
                                    />
                                </div>
                            )}

                            <div className="flex items-center justify-between">
                                <Label htmlFor="comments_enabled">Enable Comments</Label>
                                <Switch
                                    id="comments_enabled"
                                    checked={data.comments_enabled}
                                    onCheckedChange={(checked) => setData('comments_enabled', checked)}
                                />
                            </div>

                            <Separator />

                            <div className="space-y-2">
                                <Label htmlFor="blog_category_id">Category</Label>
                                <Select value={data.blog_category_id.toString()} onValueChange={(value) => setData('blog_category_id', value)}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select category" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {categories.map((cat) => (
                                            <SelectItem key={cat.id} value={cat.id.toString()}>{cat.name}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                {errors.blog_category_id && <p className="text-sm text-destructive">{errors.blog_category_id}</p>}
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Images</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="featured_image">Featured Image URL</Label>
                                <Input
                                    id="featured_image"
                                    value={data.featured_image}
                                    onChange={(e) => setData('featured_image', e.target.value)}
                                    placeholder="/images/blog/..."
                                />
                                {data.featured_image && (
                                    <div className="mt-2 aspect-video rounded-md overflow-hidden border">
                                        <img src={data.featured_image} className="w-full h-full object-cover" alt="Featured preview" />
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Tags</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex gap-2">
                                <Input
                                    value={tagInput}
                                    onChange={(e) => setTagInput(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                            e.preventDefault();
                                            addTag();
                                        }
                                    }}
                                    placeholder="Add a tag..."
                                />
                                <Button type="button" variant="outline" onClick={addTag}>Add</Button>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {data.tags.map((tag: string) => (
                                    <Badge key={tag} variant="secondary" className="flex items-center gap-1 px-2 py-1">
                                        {tag}
                                        <button type="button" onClick={() => removeTag(tag)} className="hover:text-destructive">
                                            ×
                                        </button>
                                    </Badge>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    <Button type="submit" className="w-full" disabled={processing}>
                        {processing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        {isEditing ? 'Update Post' : 'Publish Post'}
                    </Button>
                </div>
            </div>
        </form>
    );
}
