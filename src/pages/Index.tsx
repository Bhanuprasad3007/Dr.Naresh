import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Star, BookOpen, Award, Users, Clock } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import FadeIn from "@/components/FadeIn";
import doctorHero from "@/assets/Dr.Naresh.png";

const highlights = [
  { icon: Clock, value: "12+", label: "Years Experience" },
  { icon: Users, value: "10,000+", label: "Patients Treated" },
  { icon: Award, value: "12+", label: "Awards & Honors" },
  { icon: BookOpen, value: "50+", label: "Publications" },
];

const StarRating = ({ rating }: { rating: number }) => (
  <div className="flex gap-0.5">
    {[1, 2, 3, 4, 5].map((s) => (
      <Star
        key={s}
        size={14}
        className={s <= rating ? "star-filled fill-current" : "star-empty"}
      />
    ))}
  </div>
);

export default function Index() {
  const { data: reviews } = useQuery({
    queryKey: ["featured-reviews"],
    queryFn: async () => {
      const { data } = await supabase
        .from("reviews")
        .select("*")
        .eq("is_approved", true)
        .order("created_at", { ascending: false })
        .limit(3);
      return data || [];
    },
  });

  const { data: posts } = useQuery({
    queryKey: ["featured-posts"],
    queryFn: async () => {
      const { data } = await supabase
        .from("blog_posts")
        .select("*")
        .eq("is_published", true)
        .order("published_at", { ascending: false })
        .limit(3);
      return data || [];
    },
  });

  return (
    <div className="pt-[70px]">
      {/* Hero Section */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-[hsl(var(--blue-soft))]">
        <div className="absolute inset-0 bg-gradient-to-br from-[hsl(204_80%_38%/0.04)] via-transparent to-[hsl(172_50%_40%/0.04)]" />
        <div className="max-w-6xl mx-auto px-6 md:px-10 w-full py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Text */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="tag mb-6"
              >
                Board Certified Cardiologist
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.2 }}
                className="font-display text-5xl md:text-6xl lg:text-[4.2rem] font-semibold text-foreground leading-[1.15] mb-6"
              >
                Expert Cardiac Care{" "}
                <span className="text-primary">You Can Trust</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.35 }}
                className="text-muted-foreground text-lg leading-relaxed mb-10 max-w-lg"
              >
                With over 12 years of experience, Dr. Naresh Kumar combines advanced cardiothoracic surgical techniques with personalized, compassionate patient care at AIG Hospitals, Hyderabad.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.5 }}
                className="flex flex-wrap gap-4"
              >
                <Link to="/contact" className="btn-primary">
                  Book Appointment
                </Link>
                <Link to="/about" className="btn-outline flex items-center gap-2">
                  Learn More <ArrowRight size={15} />
                </Link>
              </motion.div>

              {/* Trust badges */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.65 }}
                className="mt-10 flex flex-wrap items-center gap-6"
              >
                <div className="text-xs text-muted-foreground flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-teal" />
                  AIG Hospitals, Hyderabad
                </div>
                <div className="text-xs text-muted-foreground flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-teal" />
                  NIMS Hyderabad
                </div>
                <div className="text-xs text-muted-foreground flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-teal" />
                  Leipzig Heart Centre Fellow
                </div>
              </motion.div>
            </div>

            {/* Doctor Photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative flex justify-center"
            >
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-primary/15 to-teal/10 rounded-[2.5rem] blur-xl" />
                <img
                  src={doctorHero}
                  alt="Dr. James Carter"
                  className="relative w-full max-w-[420px] rounded-[2rem] shadow-lg object-cover object-top"
                  style={{ aspectRatio: "4/5" }}
                />
                {/* Floating card */}
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                  className="absolute -bottom-6 -left-6 bg-card rounded-2xl p-4 shadow-lg border border-border"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary-light flex items-center justify-center">
                      <Star size={16} className="text-primary fill-current" />
                    </div>
                    <div>
                      <div className="font-semibold text-sm text-foreground">4.9 / 5.0</div>
                      <div className="text-xs text-muted-foreground">1,200+ Reviews</div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-16 bg-card border-y border-border">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {highlights.map(({ icon: Icon, value, label }, i) => (
              <FadeIn key={label} delay={i * 0.08}>
                <div className="text-center">
                  <div className="w-12 h-12 rounded-2xl bg-primary-light flex items-center justify-center mx-auto mb-3">
                    <Icon size={20} className="text-primary" />
                  </div>
                  <div className="font-display text-3xl font-bold text-foreground mb-1">{value}</div>
                  <div className="text-sm text-muted-foreground">{label}</div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* About snippet */}
      <section className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <FadeIn direction="right">
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 rounded-full bg-primary/6 blur-2xl" />
              <div className="grid grid-cols-2 gap-3">
                {[
                  { bg: "bg-primary-light", icon: "🏥", title: "Hospital Affiliation", desc: "AIG Hospitals, Hyderabad" },
                  { bg: "bg-teal-light", icon: "🎓", title: "Education", desc: "NIMS Hyderabad (MCh), Fellowship at Leipzig Heart Centre, Germany" },
                  { bg: "bg-teal-light", icon: "🧪", title: "Research", desc: "Contributed to multiple peer-reviewed articles in cardiothoracic surgery and minimally invasive cardiac procedures" },
                  { bg: "bg-primary-light", icon: "🏆", title: "Recognition", desc: "Part of the first Heart-Lung and LVAD surgeries in Andhra Pradesh & Telangana; recognized for excellence in advanced cardiac surgery" },
                ].map(({ bg, icon, title, desc }, i) => (
                  <motion.div
                    key={title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className={`${bg} rounded-2xl p-5`}
                  >
                    <div className="text-2xl mb-2">{icon}</div>
                    <div className="font-semibold text-sm text-foreground mb-1">{title}</div>
                    <div className="text-xs text-muted-foreground leading-relaxed">{desc}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </FadeIn>

          <FadeIn direction="left">
            <div>
              <div className="section-divider" />
              <h2 className="section-title mb-4">Dedicated to Your Heart Health</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Dr. Naresh Kumar is a highly skilled cardiothoracic surgeon with specialized training in minimally invasive cardiac procedures, aortic surgery, and heart transplantation. His patient-focused approach combines cutting-edge surgical techniques with compassionate, personalized care.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Recognized regionally as a leading expert in complex cardiac and thoracic surgeries, Dr. Kumar has transformed the lives of countless patients through advanced surgical interventions and comprehensive post-operative management.
              </p>
              <Link to="/about" className="btn-outline inline-flex items-center gap-2">
                Full Biography <ArrowRight size={15} />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Reviews Preview */}
      <section className="py-20 bg-surface">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <FadeIn className="text-center mb-14">
            <div className="section-divider mx-auto" />
            <h2 className="section-title">What Patients Say</h2>
            <p className="section-subtitle mx-auto mt-2 text-center">Real experiences from real patients</p>
          </FadeIn>

          {reviews && reviews.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {reviews.map((review, i) => (
                <FadeIn key={review.id} delay={i * 0.1}>
                  <div className="bg-card rounded-2xl p-7 shadow-sm border border-border card-hover h-full flex flex-col">
                    <StarRating rating={review.rating} />
                    <p className="text-foreground/80 mt-4 text-sm leading-relaxed flex-1">"{review.comment}"</p>
                    <div className="mt-5 pt-5 border-t border-border flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-primary-light flex items-center justify-center text-sm font-semibold text-primary">
                        {review.patient_name.charAt(0)}
                      </div>
                      <div className="font-medium text-sm">{review.patient_name}</div>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { name: "Sarah M.", rating: 5, comment: "Dr. Carter changed my life. His thorough approach and clear explanations made me feel completely at ease. Highly recommend." },
                { name: "Robert K.", rating: 5, comment: "Exceptional physician. Took the time to listen and explained every step of my treatment. The entire team is outstanding." },
                { name: "Linda P.", rating: 5, comment: "After 3 other opinions, Dr. Carter finally gave me the correct diagnosis. His expertise and professionalism are unmatched." },
              ].map((review, i) => (
                <FadeIn key={review.name} delay={i * 0.1}>
                  <div className="bg-card rounded-2xl p-7 shadow-sm border border-border card-hover h-full flex flex-col">
                    <StarRating rating={review.rating} />
                    <p className="text-foreground/80 mt-4 text-sm leading-relaxed flex-1">"{review.comment}"</p>
                    <div className="mt-5 pt-5 border-t border-border flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-primary-light flex items-center justify-center text-sm font-semibold text-primary">
                        {review.name.charAt(0)}
                      </div>
                      <div className="font-medium text-sm">{review.name}</div>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          )}

          <FadeIn className="text-center mt-12">
            <Link to="/reviews" className="btn-outline inline-flex items-center gap-2">
              See All Reviews <ArrowRight size={15} />
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* Blog Preview */}
      <section className="section-container">
        <FadeIn className="mb-14">
          <div className="section-divider" />
          <div className="flex items-end justify-between">
            <div>
              <h2 className="section-title">Latest Articles</h2>
              <p className="section-subtitle mt-1">Insights on heart health from Dr. Carter</p>
            </div>
            <Link to="/blog" className="hidden md:flex items-center gap-2 text-sm text-primary font-medium hover:underline">
              All Articles <ArrowRight size={14} />
            </Link>
          </div>
        </FadeIn>

        {posts && posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {posts.map((post, i) => (
              <FadeIn key={post.id} delay={i * 0.1}>
                <Link to={`/blog/${post.id}`} className="block group">
                  <div className="bg-card rounded-2xl overflow-hidden shadow-sm border border-border card-hover h-full flex flex-col">
                    {post.image_url && (
                      <img src={post.image_url} alt={post.title} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" />
                    )}
                    <div className="p-6 flex flex-col flex-1">
                      <div className="tag mb-3 self-start">Cardiology</div>
                      <h3 className="font-display font-semibold text-foreground group-hover:text-primary transition-colors mb-2 leading-snug">{post.title}</h3>
                      {post.excerpt && <p className="text-sm text-muted-foreground leading-relaxed flex-1">{post.excerpt}</p>}
                      <div className="mt-4 text-xs text-muted-foreground">
                        {post.published_at ? new Date(post.published_at).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }) : ""}
                      </div>
                    </div>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "Understanding Atrial Fibrillation: A Guide for Patients", excerpt: "What every patient should know about the most common heart arrhythmia.", date: "March 5, 2026" },
              { title: "Heart-Healthy Eating: The Mediterranean Diet Evidence", excerpt: "New research confirms the Mediterranean diet's significant cardiac benefits.", date: "February 18, 2026" },
              { title: "When to See a Cardiologist: Key Warning Signs", excerpt: "Symptoms you should never ignore when it comes to your heart health.", date: "February 3, 2026" },
            ].map((post, i) => (
              <FadeIn key={post.title} delay={i * 0.1}>
                <div className="bg-card rounded-2xl overflow-hidden shadow-sm border border-border card-hover h-full flex flex-col">
                  <div className="w-full h-48 bg-[hsl(var(--blue-mid))] flex items-center justify-center">
                    <BookOpen size={32} className="text-primary/40" />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="tag mb-3 self-start">Cardiology</div>
                    <h3 className="font-display font-semibold text-foreground mb-2 leading-snug">{post.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed flex-1">{post.excerpt}</p>
                    <div className="mt-4 text-xs text-muted-foreground">{post.date}</div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        )}

        <FadeIn className="text-center mt-12 md:hidden">
          <Link to="/blog" className="btn-outline inline-flex items-center gap-2">
            All Articles <ArrowRight size={15} />
          </Link>
        </FadeIn>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-primary">
        <FadeIn className="text-center max-w-2xl mx-auto px-6">
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-primary-foreground mb-4">
            Ready to Take Control of Your Heart Health?
          </h2>
          <p className="text-primary-foreground/75 mb-8 leading-relaxed">
            Schedule a consultation with Dr. Carter today. Early detection saves lives.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-2 bg-card text-primary px-8 py-3.5 rounded-full font-semibold text-sm hover:shadow-lg transition-all duration-300 hover:scale-[1.03]">
            Book Your Appointment <ArrowRight size={16} />
          </Link>
        </FadeIn>
      </section>
    </div>
  );
}
