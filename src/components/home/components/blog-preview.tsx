import Image from "next/image";
import Link from "next/link";
import { MOCK_BLOG_POSTS } from "@/data/home/mock-data";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const BlogPreview = () => {
  return (
    <section className="py-24 bg-muted/20">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Resources & Guides
            </h2>
            <p className="text-base text-muted-foreground">
              Helpful articles on navigating grief, planning memorials, and preserving legacies.
            </p>
          </div>
          <Link href="/blog">
            <Button variant="ghost" className="group">
              View All Articles
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {MOCK_BLOG_POSTS.map((post) => (
            <Link href={`/blog/${post.id}`} key={post.id} className="group h-full block">
              <Card className="h-full overflow-hidden border-transparent shadow-none bg-transparent hover:bg-card transition-colors duration-300">
                <div className="relative w-full aspect-[16/9] overflow-hidden rounded-xl bg-muted mb-6">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 33vw"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-background/90 text-foreground hover:bg-background border-none shadow-sm backdrop-blur-sm">
                      {post.category}
                    </Badge>
                  </div>
                </div>
                <CardContent className="px-2 pb-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3 font-medium">
                    <span className="text-xs">{new Date(post.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                    <span>•</span>
                    <span>{post.readTimeMinutes} min read</span>
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {post.excerpt}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
