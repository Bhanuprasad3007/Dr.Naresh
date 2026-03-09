import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { PlusCircle, Trash2, LogOut, Eye, EyeOff, Upload, Star, Calendar, CheckCircle, XCircle } from "lucide-react";
import type { User } from "@supabase/supabase-js";

type Tab = "posts" | "reviews" | "appointments";

export default function Admin() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const qc = useQueryClient();
  const [user, setUser] = useState<User | null>(null);
  const [tab, setTab] = useState<Tab>("posts");

  // Auth check
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) navigate("/admin/login");
      else setUser(session.user);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_, session) => {
      if (!session) navigate("/admin/login");
      else setUser(session.user);
    });
    return () => subscription.unsubscribe();
  }, [navigate]);

  // Blog form
  const [post, setPost] = useState({ title: "", content: "", excerpt: "", image_url: "", is_published: true });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  const { data: posts } = useQuery({
    queryKey: ["admin-posts"],
    queryFn: async () => {
      const { data } = await supabase.from("blog_posts").select("*").order("created_at", { ascending: false });
      return data || [];
    },
  });

  const { data: reviews } = useQuery({
    queryKey: ["admin-reviews"],
    queryFn: async () => {
      const { data } = await supabase.from("reviews").select("*").order("created_at", { ascending: false });
      return data || [];
    },
  });

  const { data: appointments } = useQuery({
    queryKey: ["admin-appointments"],
    queryFn: async () => {
      const { data } = await supabase.from("appointments").select("*").order("created_at", { ascending: false });
      return data || [];
    },
  });

  const uploadImage = async (file: File): Promise<string> => {
    const ext = file.name.split(".").pop();
    const path = `${Date.now()}.${ext}`;
    const { error } = await supabase.storage.from("blog-images").upload(path, file);
    if (error) throw error;
    const { data } = supabase.storage.from("blog-images").getPublicUrl(path);
    return data.publicUrl;
  };

  const createPost = useMutation({
    mutationFn: async () => {
      if (!post.title || !post.content) throw new Error("Title and content are required.");
      let image_url = post.image_url;
      if (imageFile) {
        setUploading(true);
        image_url = await uploadImage(imageFile);
        setUploading(false);
      }
      const slug = post.title.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
      const { error } = await supabase.from("blog_posts").insert([{ ...post, image_url, slug }]);
      if (error) throw error;
    },
    onSuccess: () => {
      toast({ title: "Post created!" });
      setPost({ title: "", content: "", excerpt: "", image_url: "", is_published: true });
      setImageFile(null);
      qc.invalidateQueries({ queryKey: ["admin-posts"] });
    },
    onError: (e: Error) => toast({ title: "Error", description: e.message, variant: "destructive" }),
  });

  const deletePost = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("blog_posts").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => { toast({ title: "Post deleted" }); qc.invalidateQueries({ queryKey: ["admin-posts"] }); },
  });

  const toggleReview = useMutation({
    mutationFn: async ({ id, is_approved }: { id: string; is_approved: boolean }) => {
      const { error } = await supabase.from("reviews").update({ is_approved }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-reviews"] }),
  });

  const deleteReview = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("reviews").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-reviews"] }),
  });

  const updateApptStatus = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const { error } = await supabase.from("appointments").update({ status }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-appointments"] }),
  });

  if (!user) return <div className="min-h-screen flex items-center justify-center bg-background"><div className="text-muted-foreground">Loading...</div></div>;

  const tabs: { key: Tab; label: string; count?: number }[] = [
    { key: "posts", label: "Blog Posts", count: posts?.length },
    { key: "reviews", label: "Reviews", count: reviews?.length },
    { key: "appointments", label: "Appointments", count: appointments?.length },
  ];

  return (
    <div className="min-h-screen bg-surface">
      {/* Admin Navbar */}
      <div className="bg-card border-b border-border px-6 md:px-10 h-[64px] flex items-center justify-between">
        <div className="font-display font-semibold text-foreground">Admin Dashboard</div>
        <div className="flex items-center gap-4">
          <span className="text-xs text-muted-foreground">{user.email}</span>
          <button
            onClick={() => supabase.auth.signOut()}
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <LogOut size={14} /> Sign Out
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 md:px-10 py-10">
        {/* Tabs */}
        <div className="flex gap-2 mb-8 bg-card rounded-xl p-1.5 border border-border w-fit">
          {tabs.map(({ key, label, count }) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${
                tab === key ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {label} {count !== undefined && <span className="ml-1 opacity-70">({count})</span>}
            </button>
          ))}
        </div>

        {/* Posts Tab */}
        {tab === "posts" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Create Form */}
            <div className="bg-card rounded-2xl p-7 border border-border shadow-sm">
              <h2 className="font-display text-lg font-semibold mb-5 flex items-center gap-2">
                <PlusCircle size={18} className="text-primary" /> New Article
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground block mb-1.5">Title *</label>
                  <input className="input-field" value={post.title} onChange={(e) => setPost({ ...post, title: e.target.value })} placeholder="Article title..." />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground block mb-1.5">Excerpt</label>
                  <input className="input-field" value={post.excerpt} onChange={(e) => setPost({ ...post, excerpt: e.target.value })} placeholder="Short summary..." />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground block mb-1.5">Content *</label>
                  <textarea className="input-field resize-none" rows={7} value={post.content} onChange={(e) => setPost({ ...post, content: e.target.value })} placeholder="Write your article content..." />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground block mb-1.5">Image Upload</label>
                  <label className="flex items-center gap-2 cursor-pointer border-2 border-dashed border-border rounded-xl p-4 hover:border-primary transition-colors">
                    <Upload size={16} className="text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">{imageFile ? imageFile.name : "Click to upload image"}</span>
                    <input type="file" accept="image/*" className="hidden" onChange={(e) => setImageFile(e.target.files?.[0] || null)} />
                  </label>
                </div>
                <div className="flex items-center gap-2">
                  <input type="checkbox" id="pub" checked={post.is_published} onChange={(e) => setPost({ ...post, is_published: e.target.checked })} className="w-4 h-4 accent-primary" />
                  <label htmlFor="pub" className="text-sm text-foreground">Publish immediately</label>
                </div>
                <button onClick={() => createPost.mutate()} disabled={createPost.isPending || uploading} className="btn-primary w-full text-center">
                  {uploading ? "Uploading image..." : createPost.isPending ? "Publishing..." : "Publish Article"}
                </button>
              </div>
            </div>

            {/* Posts List */}
            <div className="space-y-3">
              <h2 className="font-display text-lg font-semibold text-foreground">All Articles ({posts?.length || 0})</h2>
              {posts?.map((p) => (
                <div key={p.id} className="bg-card rounded-xl p-4 border border-border flex items-start justify-between gap-3 shadow-sm">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      {p.is_published ? (
                        <span className="flex items-center gap-1 text-[10px] text-teal font-medium"><Eye size={10} /> Published</span>
                      ) : (
                        <span className="flex items-center gap-1 text-[10px] text-muted-foreground font-medium"><EyeOff size={10} /> Draft</span>
                      )}
                    </div>
                    <div className="font-medium text-sm text-foreground truncate">{p.title}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">
                      {p.published_at ? new Date(p.published_at).toLocaleDateString() : "No date"}
                    </div>
                  </div>
                  <button onClick={() => deletePost.mutate(p.id)} className="text-destructive hover:scale-110 transition-transform shrink-0 p-1">
                    <Trash2 size={15} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Reviews Tab */}
        {tab === "reviews" && (
          <div className="space-y-4">
            <h2 className="font-display text-lg font-semibold">All Reviews ({reviews?.length || 0})</h2>
            {reviews?.map((r) => (
              <div key={r.id} className="bg-card rounded-xl p-5 border border-border shadow-sm flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="font-semibold text-sm text-foreground">{r.patient_name}</div>
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={12} className={s <= r.rating ? "star-filled fill-current" : "star-empty"} />)}
                    </div>
                    <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${r.is_approved ? "bg-teal-light text-teal" : "bg-muted text-muted-foreground"}`}>
                      {r.is_approved ? "Approved" : "Hidden"}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{r.comment}</p>
                  <div className="text-xs text-muted-foreground mt-1">{new Date(r.created_at).toLocaleDateString()}</div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button onClick={() => toggleReview.mutate({ id: r.id, is_approved: !r.is_approved })} className={`p-1.5 rounded-lg transition-colors ${r.is_approved ? "text-muted-foreground hover:text-destructive" : "text-teal hover:text-teal"}`}>
                    {r.is_approved ? <XCircle size={16} /> : <CheckCircle size={16} />}
                  </button>
                  <button onClick={() => deleteReview.mutate(r.id)} className="p-1.5 text-destructive hover:scale-110 transition-transform">
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Appointments Tab */}
        {tab === "appointments" && (
          <div className="space-y-4">
            <h2 className="font-display text-lg font-semibold">Appointment Requests ({appointments?.length || 0})</h2>
            {appointments?.map((a) => (
              <div key={a.id} className="bg-card rounded-xl p-5 border border-border shadow-sm">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="font-semibold text-sm text-foreground">{a.patient_name}</div>
                      <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${
                        a.status === "confirmed" ? "bg-teal-light text-teal" :
                        a.status === "cancelled" ? "bg-destructive/10 text-destructive" :
                        "bg-[hsl(42_80%_52%/0.12)] text-gold"
                      }`}>
                        {a.status}
                      </span>
                    </div>
                    <div className="text-xs text-muted-foreground space-y-0.5">
                      <div>📧 {a.email} · 📞 {a.phone}</div>
                      {a.preferred_date && <div className="flex items-center gap-1"><Calendar size={10} /> {a.preferred_date}</div>}
                      {a.message && <div className="mt-1 text-foreground/70">{a.message}</div>}
                    </div>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    {["pending", "confirmed", "cancelled"].map((s) => (
                      <button
                        key={s}
                        onClick={() => updateApptStatus.mutate({ id: a.id, status: s })}
                        className={`text-xs px-2.5 py-1 rounded-lg border transition-colors ${
                          a.status === s ? "bg-primary text-primary-foreground border-primary" : "border-border text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {s.charAt(0).toUpperCase() + s.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
