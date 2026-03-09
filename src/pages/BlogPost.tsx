import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "react-router-dom";
import { Calendar, ArrowLeft, BookOpen } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import FadeIn from "@/components/FadeIn";

export default function BlogPost() {
  const { id } = useParams<{ id: string }>();

  const { data: post, isLoading } = useQuery({
    queryKey: ["blog-post", id],
    queryFn: async () => {
      const { data } = await supabase
        .from("blog_posts")
        .select("*")
        .eq("id", id!)
        .single();
      return data;
    },
    enabled: !!id,
  });

  const { data: related } = useQuery({
    queryKey: ["related-posts", id],
    queryFn: async () => {
      const { data } = await supabase
        .from("blog_posts")
        .select("*")
        .eq("is_published", true)
        .neq("id", id!)
        .order("published_at", { ascending: false })
        .limit(2);
      return data || [];
    },
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="pt-[70px] section-container">
        <div className="max-w-3xl mx-auto space-y-4">
          <div className="h-8 bg-muted rounded animate-pulse w-2/3" />
          <div className="h-5 bg-muted rounded animate-pulse w-1/3" />
          <div className="h-72 bg-muted rounded-2xl animate-pulse" />
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="pt-[70px] section-container text-center">
        <h2 className="font-display text-2xl font-semibold mb-4">Article Not Found</h2>
        <Link to="/blog" className="btn-primary">Back to Blog</Link>
      </div>
    );
  }

  return (
    <div className="pt-[70px]">
      <article className="section-container">
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8">
              <ArrowLeft size={14} /> Back to Blog
            </Link>

            <div className="tag mb-4">Cardiology</div>
            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground leading-tight mb-5">
              {post.title}
            </h1>

            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-10 pb-10 border-b border-border">
              <div className="flex items-center gap-1.5">
                <Calendar size={14} />
                {post.published_at ? new Date(post.published_at).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }) : ""}
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                  <BookOpen size={10} className="text-primary-foreground" />
                </div>
                Dr. James Carter, MD, FACC
              </div>
            </div>
          </FadeIn>

          {post.image_url && (
            <FadeIn delay={0.1} className="mb-10">
              <img src={post.image_url} alt={post.title} className="w-full rounded-2xl object-cover shadow-md" style={{ maxHeight: "420px" }} />
            </FadeIn>
          )}

          <FadeIn delay={0.15}>
            <div className="prose prose-lg max-w-none text-foreground/80 leading-relaxed space-y-5">
              {post.content.split('\n').map((para, i) => (
                para.trim() ? <p key={i} className="text-foreground/80 leading-[1.85] text-base md:text-[17px]">{para}</p> : null
              ))}
            </div>
          </FadeIn>

          {/* Author card */}
          <FadeIn delay={0.2} className="mt-16 p-6 bg-surface rounded-2xl border border-border flex items-start gap-5">
            <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center shrink-0 text-primary-foreground font-display font-semibold text-lg">JC</div>
            <div>
              <div className="font-semibold text-foreground">Dr. James Carter, MD, FACC</div>
              <div className="text-xs text-muted-foreground mb-2">Director of Interventional Cardiology · New York Heart Institute</div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Board-certified cardiologist with 20+ years of experience. Harvard Medical School graduate and Fellow of the American College of Cardiology.
              </p>
            </div>
          </FadeIn>
        </div>
      </article>

      {/* Related Posts */}
      {related && related.length > 0 && (
        <section className="py-16 bg-surface">
          <div className="max-w-6xl mx-auto px-6 md:px-10">
            <h2 className="font-display text-2xl font-semibold text-foreground mb-8">Related Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {related.map((p) => (
                <Link key={p.id} to={`/blog/${p.id}`} className="group bg-card rounded-2xl overflow-hidden border border-border card-hover flex gap-5 p-4">
                  {p.image_url ? (
                    <img src={p.image_url} alt={p.title} className="w-24 h-24 rounded-xl object-cover shrink-0" />
                  ) : (
                    <div className="w-24 h-24 rounded-xl bg-[hsl(var(--blue-mid))] flex items-center justify-center shrink-0">
                      <BookOpen size={20} className="text-primary/40" />
                    </div>
                  )}
                  <div>
                    <h3 className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors leading-snug">{p.title}</h3>
                    <p className="text-xs text-muted-foreground mt-1">
                      {p.published_at ? new Date(p.published_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : ""}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
