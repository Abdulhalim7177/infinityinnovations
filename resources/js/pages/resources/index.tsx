import { Head, Link } from '@inertiajs/react';
import { Calendar, User, ArrowRight, MessageSquare, Tag } from 'lucide-react';
import MarketingNavbar from '@/components/marketing-navbar';
import MarketingFooter from '@/components/marketing-footer';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import resources from '@/routes/resources';

export default function Index({ posts, categories }: { posts: any, categories: any[] }) {
    return (
        <div className="min-h-screen bg-white text-neutral-900 dark:bg-[#0a0a0a] dark:text-[#EDEDEC]">
            <Head title="Resources - Infinity Innovations" />
            
            <MarketingNavbar />

            <main className="mx-auto max-w-7xl px-6 py-32">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-extrabold mb-4">Resources & Articles</h1>
                    <p className="text-xl opacity-60">Insights, guides, and stories on health and sustainability.</p>
                </div>

                {/* Categories Filter */}
                <div className="flex flex-wrap justify-center gap-2 mb-12">
                    <Button variant="secondary" className="rounded-full" asChild>
                        <Link href={resources.index().url}>All</Link>
                    </Button>
                    {categories.map((cat) => (
                        <Button key={cat.id} variant="outline" className="rounded-full" asChild>
                            <Link href={`${resources.index().url}?category=${cat.slug}`}>{cat.name}</Link>
                        </Button>
                    ))}
                </div>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {posts.data.map((post: any) => (
                        <Card key={post.id} className="overflow-hidden group flex flex-col h-full rounded-3xl border-neutral-100 dark:border-neutral-800 hover:shadow-xl transition-all">
                            <Link href={resources.show(post.slug).url} className="block overflow-hidden aspect-video">
                                <img 
                                    src={post.featured_image || 'https://placehold.co/600x400?text=Resources'} 
                                    alt={post.title}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                            </Link>
                            <CardHeader className="flex-1">
                                <div className="flex items-center gap-2 mb-3">
                                    <Badge variant="secondary" className="bg-brand-blue/10 text-brand-blue border-none">
                                        {post.category.name}
                                    </Badge>
                                    <span className="text-[10px] text-muted-foreground flex items-center">
                                        <Calendar className="h-3 w-3 mr-1" />
                                        {new Date(post.published_at).toLocaleDateString()}
                                    </span>
                                </div>
                                <CardTitle className="text-xl group-hover:text-brand-blue transition-colors mb-2">
                                    <Link href={resources.show(post.slug).url}>
                                        {post.title}
                                    </Link>
                                </CardTitle>
                                <p className="text-sm text-muted-foreground line-clamp-3">
                                    {post.excerpt}
                                </p>
                            </CardHeader>
                            <CardFooter className="pt-0 flex justify-between items-center">
                                <div className="flex items-center text-xs text-muted-foreground">
                                    <User className="h-3 w-3 mr-1" />
                                    {post.author.name}
                                </div>
                                <Button variant="link" className="p-0 text-brand-blue h-auto" asChild>
                                    <Link href={resources.show(post.slug).url}>
                                        Read More <ArrowRight className="ml-1 h-3 w-3" />
                                    </Link>
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>

                {/* Pagination */}
                {posts.links.length > 3 && (
                    <div className="mt-16 flex justify-center gap-2">
                        {posts.links.map((link: any, idx: number) => (
                            <Link
                                key={idx}
                                href={link.url || '#'}
                                className={`px-4 py-2 rounded-lg text-sm transition-colors ${
                                    link.active 
                                        ? 'bg-brand-blue text-white' 
                                        : 'bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800'
                                } ${!link.url ? 'opacity-50 cursor-not-allowed' : ''}`}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                        ))}
                    </div>
                )}
            </main>

            <MarketingFooter />
        </div>
    );
}
