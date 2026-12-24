import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { companyInfo } from '../data/company';
import { useDocumentSEO } from '../hooks/useDocumentSEO';

export const HomePage: React.FC = () => {
  useDocumentSEO({
    title: 'AFANDI INTERNATIONAL | Gearwear, Gloves & Carry Goods',
    description:
      'Official showcase of AFANDI INTERNATIONAL. Custom manufacturer of leather workwear gloves, outerwear shells, leather wallets, carry bags, and bronze hardware.',
    keywords:
      'AFANDI INTERNATIONAL, leather gloves manufacturer, workwear gloves, tactical gloves, outerwear jackets, leather wallets, carry backpacks, bronze hardware, OEM supplier',
    canonicalPath: '/',
    image: '/images/logo/brand-logo.png',
    type: 'website',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'AFANDI INTERNATIONAL',
        url: 'https://afandi-int.com',
        description:
          'Official digital product showcase of AFANDI INTERNATIONAL featuring custom Gearwear and Accessories.',
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'AFANDI INTERNATIONAL',
        url: 'https://afandi-int.com',
        logo: 'https://afandi-int.com/images/logo/brand-logo.png',
        email: 'info@afandi-int.com',
        telephone: '+923306827907',
      },
    ],
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const divisions = [
    {
      id: 'gearwear',
      title: 'GEARWEAR',
      to: '/gearwear',
      image: '/images/gearwear/gearwear_profile.jpg',
      alt: 'AFANDI INTERNATIONAL Gearwear — Protective Gloves & Outerwear with AFANDI Logo',
    },
    {
      id: 'accessories',
      title: 'ACCESSORIES',
      to: '/accessories',
      image: '/images/accessories/edc_wallet.jpg',
      alt: 'AFANDI INTERNATIONAL Accessories — Leather Wallets, Bags, Belts & Bronze Hardware',
    },
  ];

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
    <main className="min-h-screen bg-[#12100E] text-[#FAF6F0] flex flex-col justify-between selection:bg-[#FDAA27] selection:text-[#12100E]">
      {/* 1. Centered Top Brand Lockup */}
      <header className="pt-8 sm:pt-10 pb-5 px-4 sm:px-6 text-center">
        <div className="max-w-3xl mx-auto flex flex-col items-center">
          <img
            src="/images/logo/brand-logo.png"
            alt="AFANDI INTERNATIONAL Logo"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="h-14 sm:h-16 md:h-20 w-auto object-contain mb-3.5"
          />

          <h1 className="font-serif font-semibold text-2xl sm:text-3xl md:text-[34px] text-[#FAF6F0] tracking-[0.18em] uppercase leading-none">
            AFANDI INTERNATIONAL
          </h1>
          <p className="mt-2 font-sans text-xs text-[#9E9486] tracking-[0.2em] uppercase">
            Quality in Every Detail
          </p>
        </div>
      </header>

      {/* 2. Dual Architectural Showcase Windows */}
      <section
        aria-label="Product Divisions"
        className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-5 flex items-center"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-7 w-full">
          {divisions.map((division) => (
            <Link
              key={division.id}
              to={division.to}
              className="group relative block w-full h-[320px] sm:h-[410px] lg:h-[490px] overflow-hidden border border-[#28231D] hover:border-[#FDAA27]/80 bg-[#181512] transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FDAA27]"
            >
              {/* Full-Bleed Division Wallpaper */}
              <img
                src={division.image}
                alt={division.alt}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center opacity-90 group-hover:opacity-100 group-hover:scale-[1.03] transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
              />

              {/* Measured Contrast Scrim */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#12100E]/90 via-[#12100E]/25 to-[#12100E]/15 transition-opacity duration-300 group-hover:opacity-90"
              />

              {/* Centered Division Name with Clean Hairline Rule */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-10">
                <h2 className="font-serif font-semibold text-4xl sm:text-5xl lg:text-[56px] text-[#FAF6F0] tracking-[0.14em] uppercase leading-none transition-colors duration-200 group-hover:text-[#FDAA27]">
                  {division.title}
                </h2>
                <span
                  aria-hidden="true"
                  className="mt-4 h-[1px] w-12 bg-[#FDAA27]/80 transition-all duration-300 group-hover:w-24 group-hover:bg-[#FDAA27]"
                />
              </div>

              {/* Subtle Bottom-Right Entry Affordance */}
              <div className="absolute bottom-5 right-6 z-10 inline-flex items-center gap-1.5 text-xs font-sans font-medium tracking-[0.14em] uppercase text-[#D6CEC2] group-hover:text-[#FDAA27] transition-colors duration-200">
                <span>View Collection</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Quiet Minimal Contact & Social Footer */}
      <footer className="w-full border-t border-[#28231D] bg-[#12100E] py-6 px-4 sm:px-6 lg:px-8 mt-4">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-4 text-xs sm:text-sm font-sans text-[#D6CEC2]">
          {/* Direct Contact Details */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2">
            <a
              href={`tel:${companyInfo.phone.replace(/\s+/g, '')}`}
              className="hover:text-[#FDAA27] transition-colors tabular-nums"
            >
              {companyInfo.phone}
            </a>
            <span aria-hidden="true" className="text-[#3A332B]">
              ·
            </span>
            <a
              href={`mailto:${companyInfo.email}`}
              className="text-[#FDAA27] hover:text-[#FAF6F0] font-medium transition-colors"
            >
              {companyInfo.email}
            </a>
            <span aria-hidden="true" className="hidden sm:inline text-[#3A332B]">
              ·
            </span>
            <a
              href={companyInfo.website}
              className="font-mono text-xs text-[#9E9486] hover:text-[#FAF6F0] transition-colors"
            >
              {companyInfo.domain}
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-5 text-xs text-[#9E9486]">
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

          {/* Copyright */}
          <p className="text-xs text-[#9E9486]">
            &copy; {new Date().getFullYear()} AFANDI INTERNATIONAL
          </p>
        </div>
      </footer>
    </main>
  );
};
