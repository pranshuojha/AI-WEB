import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { BrandMark } from './BrandMark';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#161513] text-[#F6F3ED] border-t border-[#F6F3ED]/10 drafting-grid-dark">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-[#F6F3ED]/12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-6">
            <BrandMark variant="dark" />
            <p className="text-[#B8B2A6] text-sm leading-relaxed max-w-sm">
              Dream Drafter is an architectural interior design studio shaping thoughtful residential
              and commercial spaces through precision spatial drafting, tactile stone and timber
              materiality, and effortless livability.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <span className="inline-block w-2 h-2 rounded-full bg-[#C4912C]" />
              <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#B8B2A6]">
                Accepting Q1 &amp; Q2 Commissions
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#C4912C]">
              Studio
            </h3>
            <ul className="space-y-3 text-sm text-[#D8D2C7]">
              <li>
                <Link to="/portfolio" className="hover:text-[#D6A542] transition-colors">
                  Selected Portfolio
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#D6A542] transition-colors">
                  Design Services &amp; Packages
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#D6A542] transition-colors">
                  About &amp; Philosophy
                </Link>
              </li>
              <li>
                <Link
                  to="/consultation"
                  className="inline-flex items-center gap-1.5 text-[#D6A542] hover:text-white transition-colors"
                >
                  Book a Consultation
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Disciplines */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#C4912C]">
              Direct Studio Contact
            </h3>
            <ul className="space-y-3 text-sm text-[#D8D2C7]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C4912C] shrink-0 mt-0.5" />
                <span>480 Jackson Street, Suite 300, San Francisco &amp; Remote Worldwide</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C4912C] shrink-0" />
                <a
                  href="mailto:studio@dreamdrafter.com"
                  className="hover:text-[#D6A542] transition-colors"
                >
                  studio@dreamdrafter.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C4912C] shrink-0" />
                <span>+1 (415) 890-4310</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#8E887E]">
          <p>&copy; {new Date().getFullYear()} Dream Drafter Studio. All rights reserved.</p>
          <p className="font-mono tracking-[0.14em] uppercase text-[10px]">
            Drafted With Purpose &middot; Residential &amp; Commercial Architecture
          </p>
        </div>
      </div>
    </footer>
  );
};
