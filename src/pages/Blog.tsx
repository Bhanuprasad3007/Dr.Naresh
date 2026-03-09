import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { BookOpen, Calendar, ArrowRight } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import FadeIn from "@/components/FadeIn";

export default function Blog() {
  const { data: posts, isLoading } = useQuery({
    queryKey: ["blog-posts"],
    queryFn: async () => {
      const { data } = await supabase
        .from("blog_posts")
        .select("*")
        .eq("is_published", true)
        .order("published_at", { ascending: false });
      return data || [];
    },
  });

  return (
    <div className="pt-[70px]">
      {/* Header */}
      <div className="bg-[hsl(var(--blue-soft))] py-20">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <FadeIn>
            <div className="section-divider" />
            <h1 className="section-title text-4xl md:text-5xl">Medical Blog</h1>
            <p className="section-subtitle mt-2">
              Expert insights, patient education, and the latest advances in cardiovascular medicine.
            </p>
          </FadeIn>
        </div>
      </div>

      <section className="section-container">
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-card rounded-2xl overflow-hidden border border-border">
                <div className="w-full h-52 bg-muted animate-pulse" />
                <div className="p-6 space-y-3">
                  <div className="h-4 bg-muted rounded animate-pulse w-1/4" />
                  <div className="h-5 bg-muted rounded animate-pulse w-3/4" />
                  <div className="h-4 bg-muted rounded animate-pulse w-full" />
                </div>
              </div>
            ))}
          </div>
        ) : posts && posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post, i) => (
              <FadeIn key={post.id} delay={i * 0.07}>
                <Link to={`/blog/${post.id}`} className="block group h-full">
                  <div className="bg-card rounded-2xl overflow-hidden border border-border shadow-sm card-hover h-full flex flex-col">
                    {post.image_url ? (
                      <img src={post.image_url} alt={post.title} className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-300" />
                    ) : (
                      <div className="w-full h-52 bg-[hsl(var(--blue-mid))] flex items-center justify-center">
                        <BookOpen size={36} className="text-primary/30" />
                      </div>
                    )}
                    <div className="p-6 flex flex-col flex-1">
                      <div className="tag mb-3 self-start">Cardiology</div>
                      <h2 className="font-display font-semibold text-foreground group-hover:text-primary transition-colors mb-2 leading-snug text-lg">{post.title}</h2>
                      {post.excerpt && (
                        <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-4">{post.excerpt}</p>
                      )}
                      <div className="flex items-center justify-between mt-auto">
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <Calendar size={12} />
                          {post.published_at ? new Date(post.published_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : ""}
                        </div>
                        <span className="text-xs text-primary flex items-center gap-1 group-hover:gap-2 transition-all">Read more <ArrowRight size={12} /></span>
                      </div>
                    </div>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        ) : (
          <FadeIn className="text-center py-24">
            <div className="w-16 h-16 rounded-full bg-primary-light flex items-center justify-center mx-auto mb-4">
              <BookOpen size={28} className="text-primary" />
            </div>
            <h3 className="font-display text-xl font-semibold text-foreground mb-2">No Articles Yet</h3>
            <p className="text-muted-foreground text-sm max-w-md mx-auto">
              Dr. Carter's articles will appear here. Check back soon for expert insights on cardiovascular health.
            </p>
          </FadeIn>
        )}
      </section>
    </div>
  );
}
