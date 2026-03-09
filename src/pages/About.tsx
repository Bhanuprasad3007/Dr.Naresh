import FadeIn from "@/components/FadeIn";
import { Award, GraduationCap, Building2, Clock } from "lucide-react";

const timeline = [
  { year: "2015–Present", role: "Senior Consultant Cardiothoracic Surgeon", place: "AIG Hospitals, Hyderabad" },
  { year: "2012–2015", role: "Consultant Cardiothoracic Surgeon", place: "Nizam's Institute of Medical Sciences (NIMS), Hyderabad" },
  { year: "2010–2012", role: "Fellowship — Advanced Cardiac Surgery", place: "Leipzig Heart Centre, Germany" },
  { year: "2007–2010", role: "Residency — Cardiothoracic Surgery", place: "Nizam's Institute of Medical Sciences (NIMS), Hyderabad" },
];

const education = [
  {
    degree: "MBBS",
    institution: "JSS Medical College, Mysore (RGUHS, Bangalore)",
    year: "2008"
  },
  {
    degree: "MS — General Surgery",
    institution: "Vijayanagara Institute of Medical Sciences, Bellary (RGUHS, Bangalore)",
    year: "2012"
  },
  {
    degree: "M.Ch — Cardiothoracic Surgery",
    institution: "Nizam's Institute of Medical Sciences (NIMS), Hyderabad",
    year: "2015"
  },
  {
    degree: "Observership — Minimally Invasive Cardiac Surgery",
    institution: "Leipzig Heart Centre, Germany",
    year: "2018"
  },
  {
    degree: "FARIS — Fellowship in Advanced Robotic and Innovative Surgery",
    institution: "",
    year: "2025"
  }
];

const awards = [
  {
    title: "Main Pulmonary Artery Aneurysm with Chronic Rheumatic Mitral Stenosis — A Case Report",
    description:
      "Published in the Indian Journal of Thoracic and Cardiovascular Surgery (March 2015, Volume 31, Issue 1, Pages 31–33). This report discusses the rare occurrence of a main pulmonary artery aneurysm associated with chronic rheumatic mitral stenosis and its surgical management."
  },
  {
    title: "Patch Closure of Right Aortic Arch with Left-Sided Patent Ductus Arteriosus",
    description:
      "Featured in Images in Cardiothoracic Medicine and Surgery, Asian Cardiovascular & Thoracic Annals. The publication presents the surgical technique and clinical insights into managing a rare congenital cardiovascular anomaly."
  },
  {
    title: "Pulmonary Carcinoid — A Descriptive Study",
    description:
      "A clinical descriptive study analyzing cases of pulmonary carcinoid tumors, focusing on diagnosis, surgical management, and outcomes in cardiothoracic surgical practice."
  },
  {
    title: "Unravelling Extraluminal Coronary Stent Migration — Case Series of Complications and Management",
    description:
      "Submitted to the Indian Journal of Thoracic and Cardiovascular Surgery. This case series explores complications related to extraluminal coronary stent migration and discusses strategies used for effective clinical management."
  }
];

export default function About() {
  return (
    <div className="pt-[70px]">
      {/* Header */}
      <div className="bg-[hsl(var(--blue-soft))] py-20">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <FadeIn>
            <div className="section-divider" />
            <h1 className="section-title text-4xl md:text-5xl">Dr. Naresh Kumar, MS, MCh</h1>
            <p className="section-subtitle mt-2">
              A distinguished career built on clinical excellence, research, and patient compassion.
            </p>
          </FadeIn>
        </div>
      </div>

      {/* Biography */}
      <section className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2 space-y-5">
            <FadeIn>
              <h2 className="font-display text-2xl font-semibold mb-4">Biography</h2>
              <p className="text-muted-foreground leading-relaxed">
                Dr. Naresh Kumar is a highly experienced cardiothoracic surgeon with over 12 years of clinical expertise in advanced cardiac care. Currently serving as a Senior Consultant at AIG Hospitals, Hyderabad, Dr. Kumar is widely recognized for his proficiency in off-pump coronary artery bypass surgery, total arterial revascularization, minimal access cardiac procedures, aortic surgeries, congenital heart defect repair, and heart transplantation. He was also part of the pioneering team that performed the first Heart-Lung and LVAD surgeries in Andhra Pradesh and Telangana.
              </p>
            </FadeIn>
            <FadeIn delay={0.1}>
              <p className="text-muted-foreground leading-relaxed">
                A graduate of NIMS Hyderabad, Dr. Kumar further honed his skills at the Leipzig Heart Centre, Germany, gaining specialized training in complex cardiac procedures and minimally invasive surgical techniques. His approach combines cutting-edge surgical innovation with a patient-centered focus, ensuring optimal outcomes for each individual.
              </p>
            </FadeIn>
            <FadeIn delay={0.15}>
              <p className="text-muted-foreground leading-relaxed">
                Dr. Kumar has a particular interest in aortic surgeries, thoracoscopic procedures, and heart transplantation. He is committed to advancing cardiac surgical care through clinical excellence, research, and mentoring the next generation of cardiac surgeons.
              </p>
            </FadeIn>
          </div>

          <FadeIn direction="left" delay={0.1} className="space-y-4">
            {[
              { label: "Specialty", value: "Cardiothoracic Surgery" },
              { label: "Sub-specialty", value: "Aortic Surgery, Minimal Access Cardiac Surgery, Thoracoscopic Surgery, Heart Transplantation" },
              { label: "Languages", value: "English, Hindi, Telugu, Kannada" },
              { label: "Accepting New Patients", value: "Yes" },
              { label: "Telemedicine", value: "Available" },
              { label: "Hospital", value: "AIG Hospitals, Hyderabad" },
              { label: "Insurance", value: "Most major plans accepted" },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between py-3 border-b border-border last:border-0">
                <span className="text-sm text-muted-foreground">{label}</span>
                <span className="text-sm font-medium text-foreground text-right max-w-[55%]">{value}</span>
              </div>
            ))}
          </FadeIn>
        </div>
      </section>

      {/* Education */}
      <section className="py-16 bg-surface">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <FadeIn className="mb-10">
            <div className="flex items-center gap-3 mb-2">
              <GraduationCap className="text-primary" size={22} />
              <h2 className="font-display text-2xl font-semibold">Education & Training</h2>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {education.map((edu, i) => (
              <FadeIn key={edu.degree} delay={i * 0.1}>
                <div className="bg-card rounded-2xl p-6 border border-border shadow-sm">
                  <div className="tag mb-3">{edu.year}</div>
                  <h3 className="font-semibold text-foreground mb-1">{edu.degree}</h3>
                  <p className="text-sm text-muted-foreground">{edu.institution}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="section-container">
        <FadeIn className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <Clock className="text-primary" size={22} />
            <h2 className="font-display text-2xl font-semibold">Career Timeline</h2>
          </div>
        </FadeIn>
        <div className="relative ml-4 md:ml-8">
          <div className="absolute left-0 top-0 bottom-0 w-px bg-border" />
          <div className="space-y-8">
            {timeline.map((item, i) => (
              <FadeIn key={item.year} delay={i * 0.1}>
                <div className="relative pl-8">
                  <div className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-primary border-2 border-card shadow" />
                  <div className="tag mb-2">{item.year}</div>
                  <h3 className="font-semibold text-foreground">{item.role}</h3>
                  <p className="text-sm text-muted-foreground mt-0.5 flex items-center gap-1.5">
                    <Building2 size={12} /> {item.place}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
<section className="py-16 bg-surface">
  <div className="max-w-6xl mx-auto px-6 md:px-10">

    <FadeIn className="mb-10">
      <div className="flex items-center gap-3 mb-2">
        <Award className="text-primary" size={22} />
        <h2 className="font-display text-2xl font-semibold">
          Publications
        </h2>
      </div>
    </FadeIn>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
      {awards.map((award, i) => (
        <FadeIn key={award.title} delay={i * 0.08} className="h-full">
          
          <div className="bg-card rounded-xl p-5 border border-border flex gap-4 shadow-sm h-full">

            <div className="w-10 h-10 rounded-xl bg-[hsl(42_80%_52%/0.12)] flex items-center justify-center shrink-0">
              <Award size={18} className="text-gold" />
            </div>

            <div className="flex flex-col">
              <h4 className="font-semibold text-sm text-foreground">
                {award.title}
              </h4>

              <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                {award.description}
              </p>
            </div>

          </div>

        </FadeIn>
      ))}
    </div>

  </div>
</section>
    </div>
  );
}
