import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import FadeIn from "@/components/FadeIn";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const { toast } = useToast();
  const [form, setForm] = useState({
    patient_name: "",
    phone: "",
    email: "",
    preferred_date: "",
    message: "",
  });

  const submit = useMutation({
    mutationFn: async () => {
      if (!form.patient_name || !form.phone || !form.email) {
        throw new Error("Please fill in all required fields.");
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(form.email)) throw new Error("Please enter a valid email address.");
      const { error } = await supabase.from("appointments").insert([form]);
      if (error) throw error;
    },
    onSuccess: () => {
      toast({ title: "Appointment Requested!", description: "Our team will contact you within 24 hours to confirm." });
      setForm({ patient_name: "", phone: "", email: "", preferred_date: "", message: "" });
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
            <h1 className="section-title text-4xl md:text-5xl">Book an Appointment</h1>
            <p className="section-subtitle mt-2">
              Schedule a consultation with Dr. Naresh. We'll confirm within 24 hours.
            </p>
          </FadeIn>
        </div>
      </div>

      <section className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-14">
          {/* Form */}
          <div className="lg:col-span-3">
            <FadeIn>
              <div className="bg-card rounded-2xl p-8 md:p-10 border border-border shadow-sm">
                <h2 className="font-display text-2xl font-semibold text-foreground mb-1">Appointment Request</h2>
                <p className="text-sm text-muted-foreground mb-8">All fields marked * are required.</p>

                <div className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="text-sm font-medium text-foreground block mb-1.5">Full Name *</label>
                      <input className="input-field" placeholder="Your full name" value={form.patient_name} onChange={(e) => setForm({ ...form, patient_name: e.target.value })} />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground block mb-1.5">Phone Number *</label>
                      <input className="input-field" type="tel" placeholder="+1 (555) 000-0000" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="text-sm font-medium text-foreground block mb-1.5">Email Address *</label>
                      <input className="input-field" type="email" placeholder="your@email.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground block mb-1.5">Preferred Date</label>
                      <input className="input-field" type="date" value={form.preferred_date} onChange={(e) => setForm({ ...form, preferred_date: e.target.value })} />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-foreground block mb-1.5">Message / Reason for Visit</label>
                    <textarea
                      className="input-field resize-none"
                      rows={4}
                      placeholder="Briefly describe your symptoms or reason for consultation..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                    />
                  </div>

                  <button onClick={() => submit.mutate()} disabled={submit.isPending} className="btn-primary w-full text-center py-3.5">
                    {submit.isPending ? "Sending Request..." : "Request Appointment"}
                  </button>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-2 space-y-5">
            <FadeIn direction="left" delay={0.1}>
              <div className="bg-card rounded-2xl p-6 border border-border shadow-sm">
                <h3 className="font-semibold text-foreground mb-4">Clinic Information</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary-light flex items-center justify-center shrink-0 mt-0.5">
                      <MapPin size={14} className="text-primary" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-foreground">Address</div>
                      <div className="text-sm text-muted-foreground">AIG Hospitals
Gachibowli – Miyapur Road, <br />Hyderabad, Telangana 500032, India</div>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary-light flex items-center justify-center shrink-0">
                      <Phone size={14} className="text-primary" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-foreground">Phone</div>
                      <div className="text-sm text-muted-foreground">+1 (212) 555-0198</div>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary-light flex items-center justify-center shrink-0">
                      <Mail size={14} className="text-primary" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-foreground">Email</div>
                      <div className="text-sm text-muted-foreground">dr.carter@heartclinic.com</div>
                    </div>
                  </li>
                </ul>
              </div>
            </FadeIn>

            <FadeIn direction="left" delay={0.15}>
              <div className="bg-card rounded-2xl p-6 border border-border shadow-sm">
                <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                  <Clock size={16} className="text-primary" /> Visiting Hours
                </h3>
                <ul className="space-y-2.5 text-sm">
                  {[
                    { day: "Monday – Friday", time: "8:00 AM – 6:00 PM" },
                    { day: "Saturday", time: "9:00 AM – 2:00 PM" },
                    { day: "Sunday", time: "Closed" },
                  ].map(({ day, time }) => (
                    <li key={day} className="flex justify-between">
                      <span className="text-muted-foreground">{day}</span>
                      <span className="font-medium text-foreground">{time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>

            {/* WhatsApp */}
            <FadeIn direction="left" delay={0.2}>
              <a
                href="https://wa.me/12125550198"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-[hsl(142_70%_45%)] hover:bg-[hsl(142_70%_40%)] text-white rounded-2xl p-5 transition-colors shadow-sm"
              >
                <MessageCircle size={22} />
                <div>
                  <div className="font-semibold text-sm">Chat on WhatsApp</div>
                  <div className="text-xs text-white/80">Quick questions & urgent inquiries</div>
                </div>
              </a>
            </FadeIn>

            {/* Map embed */}
            <FadeIn direction="left" delay={0.25}>
              <div className="rounded-2xl overflow-hidden border border-border shadow-sm h-52">
                <iframe
                  title="Clinic Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2434.131250873526!2d78.36221633159735!3d17.443139144957144!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb93e9fef92467%3A0x8b77882864ac15d7!2sAIG%20Hospitals!5e0!3m2!1sen!2sin!4v1773047675556!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </div>
  );
}
