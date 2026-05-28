import { Github, Twitter, Linkedin, Youtube, Mail, Phone, MapPin } from 'lucide-react';

const productLinks = ['Phantom X1', 'Atlas Pro', 'SkyWatch Mini', 'Custom Solutions'];
const companyLinks = ['About Us', 'Careers', 'Press', 'Partners'];

const socialIcons = [
  { Icon: Github, href: '#', label: 'GitHub' },
  { Icon: Twitter, href: '#', label: 'Twitter' },
  { Icon: Linkedin, href: '#', label: 'LinkedIn' },
  { Icon: Youtube, href: '#', label: 'YouTube' },
];

const contactInfo = [
  { Icon: Mail, text: 'contact@aerovault.com' },
  { Icon: Phone, text: '+1 (555) 234-5678' },
  { Icon: MapPin, text: 'San Francisco, CA' },
];

export default function Footer() {
  return (
    <footer className="pt-20 pb-8 bg-dark-950 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        {/* Top section — 4-column grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-16">
          {/* Column 1: Logo & description */}
          <div className="md:col-span-1">
            <a href="#" className="font-[Outfit] text-xl tracking-widest inline-block">
              <span className="text-white font-bold">AERO</span>
              <span className="text-neon font-bold">VAULT</span>
            </a>
            <p className="text-white/30 text-sm mt-4 leading-relaxed">
              Pioneering next-generation autonomous UAV solutions for agriculture,
              defense, and enterprise operations worldwide.
            </p>
            <div className="flex gap-4 mt-6">
              {socialIcons.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="text-white/30 hover:text-neon transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Products */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Products</h4>
            <ul className="space-y-3">
              {productLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-white/30 text-sm hover:text-neon transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Company</h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-white/30 text-sm hover:text-neon transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Contact</h4>
            <ul className="space-y-4">
              {contactInfo.map(({ Icon, text }) => (
                <li key={text} className="flex items-center gap-3">
                  <Icon className="w-4 h-4 text-neon/50 shrink-0" />
                  <span className="text-white/30 text-sm">{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 mt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/20 text-xs">
            © 2026 AeroVault Technologies. All rights reserved.
          </p>
          <div className="flex items-center gap-1 text-white/20 text-xs">
            <a href="#" className="hover:text-white/40 transition-colors">
              Privacy Policy
            </a>
            <span>·</span>
            <a href="#" className="hover:text-white/40 transition-colors">
              Terms of Service
            </a>
            <span>·</span>
            <a href="#" className="hover:text-white/40 transition-colors">
              Cookie Settings
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
