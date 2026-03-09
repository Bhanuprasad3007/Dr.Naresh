import FadeIn from "@/components/FadeIn";
import { Heart, Activity, Zap, Microscope, Brain, Shield, Pill, Stethoscope, TrendingUp } from "lucide-react";

const specializations = [
  {
    icon: Heart,
    title: "Heart & Lung Transplant",
    description:
      "Advanced surgical treatment for end-stage heart and lung diseases including heart and lung transplantation when conventional therapies are no longer effective.",
    color: "bg-[hsl(0_70%_95%)]",
    iconColor: "text-[hsl(0_70%_55%)]",
  },
  {
    icon: Activity,
    title: "Coronary Artery Bypass Surgery",
    description:
      "A surgical procedure that restores blood flow to the heart by bypassing blocked coronary arteries using graft vessels.",
    color: "bg-primary-light",
    iconColor: "text-primary",
  },
  {
    icon: Zap,
    title: "Minimally Invasive Cardiac Surgery",
    description:
      "Advanced heart surgery performed through small incisions using specialized instruments for reduced pain, minimal scarring, and faster recovery.",
    color: "bg-[hsl(42_80%_52%/0.1)]",
    iconColor: "text-gold",
  },
  {
    icon: Shield,
    title: "Total Arterial Revascularisation Surgery",
    description:
      "A sophisticated coronary bypass technique using arterial grafts to restore blood flow to the heart with improved long-term durability.",
    color: "bg-teal-light",
    iconColor: "text-teal",
  },
  {
    icon: Microscope,
    title: "Aortic Dissection Surgery",
    description:
      "Emergency surgical treatment for life-threatening tears in the aorta aimed at restoring normal blood flow and preventing complications.",
    color: "bg-primary-light",
    iconColor: "text-primary",
  },
  {
    icon: TrendingUp,
    title: "Thoracic & Vascular Surgery",
    description:
      "Comprehensive surgical management of diseases affecting the chest and blood vessels including lung conditions and vascular disorders.",
    color: "bg-teal-light",
    iconColor: "text-teal",
  },
  {
    icon: Brain,
    title: "Ventricular Assist Devices",
    description:
      "Mechanical pumps implanted to support heart function and blood circulation in patients with severe heart failure.",
    color: "bg-[hsl(0_70%_95%)]",
    iconColor: "text-[hsl(0_70%_55%)]",
  },
  {
    icon: Stethoscope,
    title: "Mechanical Circulatory Support & ECMO",
    description:
      "Advanced life-support technologies used in critical cardiac or respiratory failure to stabilize patients and support organ function.",
    color: "bg-[hsl(42_80%_52%/0.1)]",
    iconColor: "text-gold",
  },
  {
    icon: Heart,
    title: "Valvular Surgery",
    description:
      "Surgical repair or replacement of diseased heart valves to restore proper blood flow and improve cardiovascular function.",
    color: "bg-primary-light",
    iconColor: "text-primary",
  }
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
