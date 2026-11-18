import React from 'react';
import { Link } from 'react-router-dom';
import { Logo } from '../ui/Logo';
import { companyInfo } from '../../data/company';
import { ArrowUp, ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinks = [
    {
      label: 'WhatsApp',
      href: `https://wa.me/${companyInfo.whatsapp.replace(/[^0-9]/g, '')}`,
    },
    { label: 'Instagram', href: 'https://instagram.com' },
    { label: 'LinkedIn', href: 'https://linkedin.com' },
    { label: 'Facebook', href: 'https://facebook.com' },
  ];

  return (
    <footer className="bg-[#0E0C0A] text-[#FAF6F0] border-t border-[#28231D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-[#28231D]">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-5">
            <Logo variant="light" showTagline size="md" />
            <p className="text-sm text-[#9E9486] leading-relaxed max-w-sm font-sans">
              International manufacturing house presenting tailored gearwear and carry accessory collections built on durable materials and disciplined construction.
            </p>
            <p className="text-xs font-mono text-[#D6CEC2] tracking-wide">
              ISO 9001:2015 Certified Manufacturing · Est. {companyInfo.foundedYear}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-sans text-xs font-semibold uppercase tracking-widest text-[#9E9486]">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm text-[#D6CEC2] font-sans">
              <li>
                <Link to="/" className="hover:text-[#FDAA27] transition-colors">
                  Showroom Portal
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#FDAA27] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#FDAA27] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact?type=product_inquiry"
                  className="inline-flex items-center gap-1 text-[#FDAA27] hover:text-[#FAF6F0] font-medium transition-colors"
                >
                  <span>Product Inquiry</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Headquarters Contact Column */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-sans text-xs font-semibold uppercase tracking-widest text-[#9E9486]">
              Headquarters &amp; Contact
            </h4>
            <div className="space-y-2.5 text-sm text-[#D6CEC2] font-sans">
              <p className="text-[#9E9486] leading-relaxed">{companyInfo.address}</p>
              <div className="pt-1 flex flex-col gap-1.5">
                <a
                  href={`tel:${companyInfo.phone.replace(/\s+/g, '')}`}
                  className="hover:text-[#FDAA27] transition-colors tabular-nums w-fit"
                >
                  {companyInfo.phone}
                </a>
                <a
                  href={`mailto:${companyInfo.email}`}
                  className="text-[#FDAA27] hover:text-[#FAF6F0] font-medium transition-colors w-fit"
                >
                  {companyInfo.email}
                </a>
                <a
                  href={companyInfo.website}
                  className="text-xs font-mono text-[#9E9486] hover:text-[#FAF6F0] transition-colors w-fit"
                >
                  {companyInfo.domain}
                </a>
              </div>

              <div className="pt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#9E9486]">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#FDAA27] transition-colors"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Scroll Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9E9486] font-sans">
          <p>
            &copy; {new Date().getFullYear()} AFANDI INTERNATIONAL ({companyInfo.domain}). All rights reserved.
          </p>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-[#D6CEC2] hover:text-[#FDAA27] transition-colors focus:outline-none cursor-pointer font-medium"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
