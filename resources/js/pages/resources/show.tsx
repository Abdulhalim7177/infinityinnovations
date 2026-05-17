import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { Calendar, User, ArrowLeft, MessageSquare, Tag, Facebook, Twitter, Linkedin, Heart, Trash2 } from 'lucide-react';
import MarketingNavbar from '@/components/marketing-navbar';
import MarketingFooter from '@/components/marketing-footer';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { login } from '@/routes';
import resources from '@/routes/resources';
import { router } from '@inertiajs/react';

export default function Show({ post, relatedPosts }: { post: any, relatedPosts: any[] }) {
    const { auth } = usePage().props as any;
    const isAdmin = auth.admin !== undefined && auth.admin !== null;
    
    const { data, setData, post: storeComment, processing, reset, errors } = useForm({
        body: '',
        guest_name: '',
        guest_email: '',
    });

    const handleSubmitComment = (e: React.FormEvent) => {
        e.preventDefault();
        storeComment(resources.comment(post.slug).url, {
            onSuccess: () => reset(),
        });
    };

    const handleDeleteComment = (commentId: number) => {
        if (confirm('Are you sure you want to delete this comment?')) {
            router.delete(resources.comment.delete({ slug: post.slug, comment: commentId }).url);
        }
    };

    return (
        <div className="min-h-screen bg-white text-neutral-900 dark:bg-[#0a0a0a] dark:text-[#EDEDEC]">
            <Head>
                <title>{post.meta_title || `${post.title} - Infinity Innovations`}</title>
                <meta name="description" content={post.meta_description} />
                <meta property="og:image" content={post.og_image || post.featured_image} />
            </Head>
            
            <MarketingNavbar />

            <main className="mx-auto max-w-4xl px-6 py-32">
                <Button variant="ghost" className="mb-8 p-0 hover:bg-transparent hover:text-brand-blue" asChild>
                    <Link href={resources.index().url}>
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to Resources
                    </Link>
                </Button>

                <article>
                    <div className="mb-10 text-center">
                        <Badge variant="secondary" className="mb-4 bg-brand-blue/10 text-brand-blue border-none px-4 py-1">
                            {post.category.name}
                        </Badge>
                        <h1 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
                            {post.title}
                        </h1>
                        <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
                            <div className="flex items-center">
                                <User className="h-4 w-4 mr-2" />
                                {post.author.name}
                            </div>
                            <div className="flex items-center">
                                <Calendar className="h-4 w-4 mr-2" />
                                {new Date(post.published_at).toLocaleDateString(undefined, { dateStyle: 'long' })}
                            </div>
                            <div className="flex items-center">
                                <MessageSquare className="h-4 w-4 mr-2" />
                                {post.comments.length} Comments
                            </div>
                        </div>
                    </div>

                    {post.featured_image && (
                        <div className="mb-12 aspect-video rounded-[2.5rem] overflow-hidden shadow-2xl">
                            <img src={post.featured_image} alt={post.title} className="w-full h-full object-cover" />
                        </div>
                    )}

                    <div className="prose prose-lg dark:prose-invert max-w-none mb-16 whitespace-pre-wrap font-sans leading-relaxed">
                        {post.body}
                    </div>

                    {/* Tags */}
                    {post.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-12">
                            {post.tags.map((tag: any) => (
                                <Badge key={tag.id} variant="outline" className="flex items-center gap-1 rounded-full px-3 py-1">
                                    <Tag className="h-3 w-3" />
                                    {tag.name}
                                </Badge>
                            ))}
                        </div>
                    )}

                    <Separator className="mb-12" />

                    {/* Share & Like */}
                    <div className="flex items-center justify-between mb-16">
                        <div className="flex gap-4">
                            <Button variant="outline" size="icon" className="rounded-full">
                                <Facebook className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="icon" className="rounded-full">
                                <Twitter className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="icon" className="rounded-full">
                                <Linkedin className="h-4 w-4" />
                            </Button>
                        </div>
                        <Button variant="outline" className="rounded-full gap-2">
                            <Heart className="h-4 w-4" />
                            Helpful
                        </Button>
                    </div>
                </article>

                {/* Related Posts */}
                {relatedPosts.length > 0 && (
                    <div className="mb-24">
                        <h3 className="text-2xl font-bold mb-8">Related Articles</h3>
                        <div className="grid md:grid-cols-3 gap-6">
                            {relatedPosts.map((rp) => (
                                <Link key={rp.id} href={resources.show(rp.slug).url} className="group space-y-3">
                                    <div className="aspect-video rounded-2xl overflow-hidden border border-neutral-100 dark:border-neutral-800">
                                        <img src={rp.featured_image || 'https://placehold.co/600x400?text=Resources'} className="w-full h-full object-cover transition-transform group-hover:scale-105" alt={rp.title} />
                                    </div>
                                    <h4 className="font-bold line-clamp-2 group-hover:text-brand-blue transition-colors">{rp.title}</h4>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}

                {/* Comments Section */}
                {post.comments_enabled && (
                    <div className="space-y-12">
                        <h3 className="text-2xl font-bold">Comments ({post.comments.length})</h3>

                        <form onSubmit={handleSubmitComment} className="space-y-4">
                            {!auth.user && (
                                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                                    <div className="space-y-1">
                                        <Label htmlFor="guest_name">Name</Label>
                                        <Input
                                            id="guest_name"
                                            value={data.guest_name}
                                            onChange={(e) => setData('guest_name', e.target.value)}
                                            placeholder="Your name"
                                            required={!auth.user}
                                        />
                                        {errors.guest_name && <p className="text-sm text-destructive">{errors.guest_name}</p>}
                                    </div>
                                    <div className="space-y-1">
                                        <Label htmlFor="guest_email">Email</Label>
                                        <Input
                                            id="guest_email"
                                            type="email"
                                            value={data.guest_email}
                                            onChange={(e) => setData('guest_email', e.target.value)}
                                            placeholder="Your email"
                                            required={!auth.user}
                                        />
                                        {errors.guest_email && <p className="text-sm text-destructive">{errors.guest_email}</p>}
                                    </div>
                                </div>
                            )}
                            <div className="space-y-1">
                                <Label htmlFor="body">Comment</Label>
                                <Textarea
                                    id="body"
                                    value={data.body}
                                    onChange={(e) => setData('body', e.target.value)}
                                    placeholder="Add a comment..."
                                    className="min-h-[120px] rounded-2xl"
                                    required
                                />
                                {errors.body && <p className="text-sm text-destructive">{errors.body}</p>}
                            </div>
                            <Button type="submit" className="rounded-full px-8" disabled={processing}>
                                Post Comment
                            </Button>
                        </form>

                        <div className="space-y-8">
                            {post.comments.map((comment: any) => (
                                <div key={comment.id} className="flex gap-4">
                                    <div className="h-10 w-10 rounded-full bg-brand-blue/10 flex items-center justify-center shrink-0">
                                        <User className="h-5 w-5 text-brand-blue" />
                                    </div>
                                    <div className="space-y-2 flex-1">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <span className="font-bold">{comment.user ? comment.user.name : comment.guest_name || 'Guest'}</span>
                                                <span className="text-[10px] text-muted-foreground">
                                                    {new Date(comment.created_at).toLocaleDateString()}
                                                </span>
                                                {comment.status === 'pending' && (
                                                    <Badge variant="outline" className="text-[10px] px-2 py-0">Pending</Badge>
                                                )}
                                                {comment.status === 'rejected' && (
                                                    <Badge variant="destructive" className="text-[10px] px-2 py-0">Rejected</Badge>
                                                )}
                                            </div>
                                            {isAdmin && (
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    className="h-8 w-8 p-0 text-destructive hover:text-destructive hover:bg-destructive/10"
                                                    onClick={() => handleDeleteComment(comment.id)}
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            )}
                                        </div>
                                        <p className="text-muted-foreground">{comment.body}</p>
                                        <button className="text-xs font-bold text-muted-foreground hover:text-brand-blue transition-colors flex items-center gap-1">
                                            <Heart className="h-3 w-3" /> Like
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </main>

            <MarketingFooter />
        </div>
    );
}
