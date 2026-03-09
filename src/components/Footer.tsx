import { Link } from "react-router-dom";
import { Stethoscope, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center">
                <Stethoscope size={18} className="text-primary-foreground" />
              </div>
              <div>
                <div className="font-display font-semibold text-[15px] leading-tight">Dr. Naresh Kumar</div>
                <div className="text-[10px] text-primary-foreground/60 tracking-widest uppercase">Cardiothoracic Surgery</div>
              </div>
            </div>
            <p className="text-primary-foreground/60 text-sm leading-relaxed max-w-xs">
              Providing exceptional cardiac care with compassion and expertise. Your heart health is our highest priority.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-sm tracking-wide mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About" },
                { href: "/specializations", label: "Specializations" },
                { href: "/blog", label: "Blog" },
                { href: "/reviews", label: "Patient Reviews" },
                { href: "/contact", label: "Contact" },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link
                    to={href}
                    className="text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-sm tracking-wide mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-sm text-primary-foreground/60">
                <MapPin size={14} className="mt-0.5 shrink-0 text-primary-light" />
                AIG Hospitals<br />Gachibowli – Miyapur Road,
Hyderabad, Telangana 500032, India
              </li>
              <li className="flex items-center gap-2.5 text-sm text-primary-foreground/60">
                <Phone size={14} className="shrink-0 text-primary-light" />
                +1 (212) 555-0198
              </li>
              <li className="flex items-center gap-2.5 text-sm text-primary-foreground/60">
                <Mail size={14} className="shrink-0 text-primary-light" />
                dr.nareshkumar@gmail.com
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-primary-foreground/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-primary-foreground/40">
            © {new Date().getFullYear()} Dr. Naresh Kumar. All rights reserved.
          </p>
          <Link to="/admin" className="text-xs text-primary-foreground/40 hover:text-primary-foreground/70 transition-colors">
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
