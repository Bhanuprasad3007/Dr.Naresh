import FadeIn from "@/components/FadeIn";
import { Heart, Activity, Zap, Microscope, Brain, Shield, Pill, Stethoscope, TrendingUp } from "lucide-react";

const specializations = [
  {
    icon: Heart,
    title: "Cardiothoracic Surgery",
    description: "Comprehensive surgical care for heart and lung conditions, including coronary artery bypass, aortic and valve surgeries, and congenital heart defect repair.",
    color: "bg-[hsl(0_70%_95%)]",
    iconColor: "text-[hsl(0_70%_55%)]",
  },
  {
    icon: Activity,
    title: "Off-Pump Coronary Artery Bypass (OPCAB)",
    description: "Minimally invasive bypass surgery performed without a heart-lung machine, reducing recovery time and improving outcomes.",
    color: "bg-primary-light",
    iconColor: "text-primary",
  },
  {
    icon: Zap,
    title: "Total Arterial Revascularization",
    description: "Advanced techniques for restoring blood flow to the heart using only arterial grafts for long-term durability.",
    color: "bg-[hsl(42_80%_52%/0.1)]",
    iconColor: "text-gold",
  },
  {
    icon: Shield,
    title: "Minimal Access & Thoracoscopic Surgeries",
    description: "Keyhole and video-assisted procedures for heart and thoracic conditions, reducing pain, scarring, and hospital stay.",
    color: "bg-teal-light",
    iconColor: "text-teal",
  },
  {
    icon: Microscope,
    title: "Aortic Surgery",
    description: "Surgical management of aortic aneurysms, dissections, and other complex aortic pathologies using advanced operative techniques.",
    color: "bg-primary-light",
    iconColor: "text-primary",
  },
  {
    icon: TrendingUp,
    title: "Heart Transplantation & LVAD Surgery",
    description: "Life-saving interventions for end-stage heart failure, including heart transplant and left ventricular assist device (LVAD) implantation.",
    color: "bg-teal-light",
    iconColor: "text-teal",
  },
  {
    icon: Brain,
    title: "Congenital Heart Defect Surgery",
    description: "Repair of congenital heart anomalies in children and adults using both traditional and minimally invasive approaches.",
    color: "bg-[hsl(0_70%_95%)]",
    iconColor: "text-[hsl(0_70%_55%)]",
  },
  {
    icon: Stethoscope,
    title: "Post-Operative & Cardiac Rehabilitation",
    description: "Structured recovery programs to optimize healing, improve heart function, and support long-term lifestyle modification.",
    color: "bg-[hsl(42_80%_52%/0.1)]",
    iconColor: "text-gold",
  },
  
];

export default function Specializations() {
  return (
    <div className="pt-[70px]">
      {/* Header */}
      <div className="bg-[hsl(var(--blue-soft))] py-20">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <FadeIn>
            <div className="section-divider" />
            <h1 className="section-title text-4xl md:text-5xl">Specializations</h1>
            <p className="section-subtitle mt-2">
              Comprehensive expertise across all domains of cardiothoracic surgery and advanced cardiac procedures.
            </p>
          </FadeIn>
        </div>
      </div>

      {/* Cards */}
      <section className="section-container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {specializations.map(({ icon: Icon, title, description, color, iconColor }, i) => (
            <FadeIn key={title} delay={i * 0.07}>
              <div className="bg-card rounded-2xl p-7 border border-border shadow-sm card-hover h-full flex flex-col">
                <div className={`w-12 h-12 rounded-2xl ${color} flex items-center justify-center mb-5`}>
                  <Icon size={22} className={iconColor} />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-3 text-lg leading-snug">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1">{description}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-surface">
        <FadeIn className="max-w-2xl mx-auto text-center px-6">
          <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
            Have Questions About Your Condition?
          </h2>
          <p className="text-muted-foreground mb-8">
            Dr. Carter is accepting new patients. Schedule a consultation to discuss your cardiac health needs.
          </p>
          <a href="/contact" className="btn-primary">Book a Consultation</a>
        </FadeIn>
      </section>
    </div>
  );
}
