import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Star } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import FadeIn from "@/components/FadeIn";
import { useToast } from "@/hooks/use-toast";

const StarRating = ({ rating, interactive = false, onRate }: { rating: number; interactive?: boolean; onRate?: (r: number) => void }) => (
  <div className="flex gap-1">
    {[1, 2, 3, 4, 5].map((s) => (
      <button
        key={s}
        type="button"
        disabled={!interactive}
        onClick={() => onRate?.(s)}
        className={interactive ? "cursor-pointer hover:scale-110 transition-transform" : "cursor-default"}
      >
        <Star
          size={interactive ? 24 : 16}
          className={s <= rating ? "star-filled fill-current" : "star-empty"}
        />
      </button>
    ))}
  </div>
);

export default function Reviews() {
  const { toast } = useToast();
  const qc = useQueryClient();
  const [form, setForm] = useState({ patient_name: "", rating: 0, comment: "" });

  const { data: reviews, isLoading } = useQuery({
    queryKey: ["all-reviews"],
    queryFn: async () => {
      const { data } = await supabase
        .from("reviews")
        .select("*")
        .eq("is_approved", true)
        .order("created_at", { ascending: false });
      return data || [];
    },
  });

  const avgRating = reviews?.length ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : "0";

  const submit = useMutation({
    mutationFn: async () => {
      if (!form.patient_name || form.rating === 0 || !form.comment) throw new Error("Please fill all fields and select a rating.");
      const { error } = await supabase.from("reviews").insert([form]);
      if (error) throw error;
    },
    onSuccess: () => {
      toast({ title: "Review submitted!", description: "Thank you for your feedback." });
      setForm({ patient_name: "", rating: 0, comment: "" });
      qc.invalidateQueries({ queryKey: ["all-reviews"] });
    },
    onError: (e: Error) => {
      toast({ title: "Error", description: e.message, variant: "destructive" });
    },
  });

  return (
    <div className="pt-[70px]">
      {/* Header */}
      <div className="bg-[hsl(var(--blue-soft))] py-20">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <FadeIn>
            <div className="section-divider" />
            <h1 className="section-title text-4xl md:text-5xl">Patient Reviews</h1>
            <p className="section-subtitle mt-2">Real experiences from Dr. Naresh's patients.</p>
          </FadeIn>
        </div>
      </div>

      <section className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-14">
          {/* Reviews */}
          <div className="lg:col-span-2 space-y-6">
            {/* Average */}
            <FadeIn className="bg-primary rounded-2xl p-8 text-primary-foreground flex items-center gap-8">
              <div className="text-center">
                <div className="font-display text-6xl font-bold">{avgRating}</div>
                <div className="text-primary-foreground/70 text-sm mt-1">out of 5</div>
              </div>
              <div>
                <StarRating rating={Math.round(Number(avgRating))} />
                <div className="text-primary-foreground/80 text-sm mt-2">{reviews?.length || 0} verified patient reviews</div>
              </div>
            </FadeIn>

            {isLoading ? (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-card rounded-2xl p-6 border border-border animate-pulse">
                    <div className="h-4 bg-muted rounded w-1/4 mb-3" />
                    <div className="h-4 bg-muted rounded w-3/4 mb-2" />
                    <div className="h-4 bg-muted rounded w-1/2" />
                  </div>
                ))}
              </div>
            ) : reviews && reviews.length > 0 ? (
              reviews.map((review, i) => (
                <FadeIn key={review.id} delay={i * 0.05}>
                  <div className="bg-card rounded-2xl p-7 border border-border shadow-sm">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary-light flex items-center justify-center font-semibold text-primary">
                          {review.patient_name.charAt(0)}
                        </div>
                        <div>
                          <div className="font-semibold text-sm text-foreground">{review.patient_name}</div>
                          <div className="text-xs text-muted-foreground">
                            {new Date(review.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                          </div>
                        </div>
                      </div>
                      <StarRating rating={review.rating} />
                    </div>
                    <p className="text-foreground/80 text-sm leading-relaxed">"{review.comment}"</p>
                  </div>
                </FadeIn>
              ))
            ) : (
              <div className="text-center py-16 text-muted-foreground">No reviews yet. Be the first!</div>
            )}
          </div>

          {/* Submit Form */}
          <FadeIn direction="left" className="lg:sticky lg:top-24 self-start">
            <div className="bg-card rounded-2xl p-8 border border-border shadow-sm">
              <h3 className="font-display text-xl font-semibold text-foreground mb-1">Leave a Review</h3>
              <p className="text-sm text-muted-foreground mb-6">Share your experience with Dr. Naresh.</p>

              <div className="space-y-5">
                <div>
                  <label className="text-sm font-medium text-foreground block mb-1.5">Your Name</label>
                  <input
                    className="input-field"
                    placeholder="Full name"
                    value={form.patient_name}
                    onChange={(e) => setForm({ ...form, patient_name: e.target.value })}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground block mb-2">Rating</label>
                  <StarRating rating={form.rating} interactive onRate={(r) => setForm({ ...form, rating: r })} />
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground block mb-1.5">Your Experience</label>
                  <textarea
                    className="input-field resize-none"
                    rows={4}
                    placeholder="Tell us about your visit..."
                    value={form.comment}
                    onChange={(e) => setForm({ ...form, comment: e.target.value })}
                  />
                </div>

                <button
                  onClick={() => submit.mutate()}
                  disabled={submit.isPending}
                  className="btn-primary w-full text-center"
                >
                  {submit.isPending ? "Submitting..." : "Submit Review"}
                </button>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
