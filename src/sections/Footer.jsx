import { Github, Twitter, Linkedin, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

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
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <footer className={`pt-20 pb-8 border-t ${isDark ? 'bg-dark-950 border-white/5' : 'bg-gray-50 border-gray-200'}`}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Top section — 4-column grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-16">
          {/* Column 1: Logo & description */}
          <div className="md:col-span-1">
            <a href="#" className="font-[Outfit] text-xl tracking-widest inline-block">
              <span className={`font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>AERO</span>
              <span className={`font-bold ${isDark ? 'text-neon' : 'text-emerald-600'}`}>VAULT</span>
            </a>
            <p className={`text-sm mt-4 leading-relaxed ${isDark ? 'text-white/30' : 'text-gray-500'}`}>
              Pioneering next-generation autonomous UAV solutions for agriculture,
              defense, and enterprise operations worldwide.
            </p>
            <div className="flex gap-4 mt-6">
              {socialIcons.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className={`transition-colors ${isDark ? 'text-white/30 hover:text-neon' : 'text-gray-400 hover:text-emerald-600'}`}
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Products */}
          <div>
            <h4 className={`font-semibold text-sm mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>Products</h4>
            <ul className="space-y-3">
              {productLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className={`text-sm transition-colors ${isDark ? 'text-white/30 hover:text-neon' : 'text-gray-500 hover:text-emerald-600'}`}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <h4 className={`font-semibold text-sm mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>Company</h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className={`text-sm transition-colors ${isDark ? 'text-white/30 hover:text-neon' : 'text-gray-500 hover:text-emerald-600'}`}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h4 className={`font-semibold text-sm mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>Contact</h4>
            <ul className="space-y-4">
              {contactInfo.map(({ Icon, text }) => (
                <li key={text} className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 shrink-0 ${isDark ? 'text-neon/50' : 'text-emerald-500'}`} />
                  <span className={`text-sm ${isDark ? 'text-white/30' : 'text-gray-500'}`}>{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className={`border-t pt-8 mt-8 flex flex-col sm:flex-row justify-between items-center gap-4 ${isDark ? 'border-white/5' : 'border-gray-200'}`}>
          <p className={`text-xs ${isDark ? 'text-white/20' : 'text-gray-400'}`}>
            © 2026 AeroVault Technologies. All rights reserved.
          </p>
          <div className={`flex items-center gap-1 text-xs ${isDark ? 'text-white/20' : 'text-gray-400'}`}>
            <a href="#" className={`transition-colors ${isDark ? 'hover:text-white/40' : 'hover:text-gray-600'}`}>
              Privacy Policy
            </a>
            <span>·</span>
            <a href="#" className={`transition-colors ${isDark ? 'hover:text-white/40' : 'hover:text-gray-600'}`}>
              Terms of Service
            </a>
            <span>·</span>
            <a href="#" className={`transition-colors ${isDark ? 'hover:text-white/40' : 'hover:text-gray-600'}`}>
              Cookie Settings
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
