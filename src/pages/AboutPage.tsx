import React, { useEffect } from 'react';
import { companyInfo } from '../data/company';
import { ImageFallback } from '../components/ui/ImageFallback';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDocumentSEO } from '../hooks/useDocumentSEO';

export const AboutPage: React.FC = () => {
  useDocumentSEO({
    title: 'About AFANDI INTERNATIONAL | Custom Manufacturing Heritage',
    description:
      'Discover AFANDI INTERNATIONAL manufacturing heritage, ISO 9001 quality inspection, and custom production of workwear gloves, outerwear, and leather carry goods.',
    keywords:
      'about AFANDI INTERNATIONAL, ISO 9001 manufacturer, leather gloves factory, outerwear supplier, OEM apparel manufacturer',
    canonicalPath: '/about',
    image: '/images/company/factory.jpg',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        name: 'About AFANDI INTERNATIONAL',
        url: 'https://afandi-int.com/about',
        description:
          'Design heritage, ISO 9001 quality standards, and manufacturing capabilities of AFANDI INTERNATIONAL.',
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Portal', item: 'https://afandi-int.com/' },
          { '@type': 'ListItem', position: 2, name: 'About Us', item: 'https://afandi-int.com/about' },
        ],
      },
    ],
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-24 sm:pt-28 min-h-screen bg-[#12100E] text-[#FAF6F0]">
      {/* 1. Asymmetric Editorial Masthead */}
      <section className="border-b border-[#28231D] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-8 space-y-4">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#FDAA27]">
                About AFANDI INTERNATIONAL
              </p>
              <h1 className="font-serif font-semibold text-4xl sm:text-5xl lg:text-6xl text-[#FAF6F0] leading-[1.06]">
                Quality in Every Detail. Excellence in Every Product.
              </h1>
            </div>

            <div className="lg:col-span-4">
              <p className="font-sans text-sm sm:text-base text-[#9E9486] leading-relaxed">
                Our design approach, material sourcing philosophy, and manufacturing discipline across gearwear and carry accessories.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Design Heritage & Atelier Split */}
      <section className="py-16 sm:py-20 border-b border-[#28231D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-center space-y-5">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#9E9486]">
                Design Heritage
              </p>
              <h2 className="font-serif font-semibold text-3xl sm:text-4xl text-[#FAF6F0] leading-tight">
                Built around purpose, precision, and endurance
              </h2>
              <p className="font-sans text-sm sm:text-base text-[#D6CEC2] leading-relaxed">
                Founded in {companyInfo.foundedYear}, AFANDI INTERNATIONAL is an international manufacturing house dedicated to two primary divisions: Gearwear and Accessories. We develop utilitarian goods that pair restrained form with practical physical performance.
              </p>
              <p className="font-sans text-sm sm:text-base text-[#9E9486] leading-relaxed">
                Maintaining direct oversight over material selection, pattern engineering, and physical stress testing ensures every piece fulfills our foundational promise: <em>Quality in Every Detail.</em>
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="h-full border border-[#28231D] overflow-hidden bg-[#181512]">
                <ImageFallback
                  src="/images/company/factory.jpg"
                  alt="AFANDI INTERNATIONAL Production Atelier"
                  aspectRatio="aspect-4/3"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* 4-Column Horizontal KPI Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 border-y border-[#28231D] divide-y lg:divide-y-0 lg:divide-x divide-[#28231D]">
            {companyInfo.stats.map((stat) => (
              <div key={stat.label} className="py-6 px-4 sm:px-6 first:pl-0 last:pr-0 space-y-1.5">
                <p className="font-serif font-semibold text-3xl sm:text-4xl text-[#FDAA27] tabular-nums">
                  {stat.value}
                </p>
                <p className="font-sans text-xs font-semibold uppercase tracking-wider text-[#FAF6F0]">
                  {stat.label}
                </p>
                {stat.description && (
                  <p className="font-sans text-xs text-[#9E9486] leading-relaxed">
                    {stat.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Guiding Principles: Editorial 2-Column Spread */}
      <section className="py-16 sm:py-20 bg-[#151310] border-b border-[#28231D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#FDAA27]">
            Guiding Principles
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-0 md:divide-x divide-[#28231D]">
            <div className="md:pr-12 space-y-3">
              <h3 className="font-serif font-semibold text-2xl sm:text-3xl text-[#FAF6F0]">
                01. Our Mission
              </h3>
              <p className="font-sans text-sm sm:text-base text-[#D6CEC2] leading-relaxed max-w-prose">
                To produce thoughtfully engineered gearwear, handwear gloves, and carrying accessories that unite honest materials, dependable physical functionality, and enduring form for corporate and outdoor partners worldwide.
              </p>
            </div>

            <div className="md:pl-12 space-y-3">
              <h3 className="font-serif font-semibold text-2xl sm:text-3xl text-[#FAF6F0]">
                02. Our Vision
              </h3>
              <p className="font-sans text-sm sm:text-base text-[#D6CEC2] leading-relaxed max-w-prose">
                To serve as a trusted international benchmark for disciplined product design and consistent manufacturing quality across technical apparel and everyday carry goods.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Quality & Compliance Ledger */}
      <section className="py-16 sm:py-20 border-b border-[#28231D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#FDAA27]">
                Compliance &amp; Testing
              </p>
              <h2 className="font-serif font-semibold text-3xl sm:text-4xl text-[#FAF6F0]">
                Manufacturing Quality Standards
              </h2>
            </div>
            <p className="font-sans text-sm text-[#9E9486] max-w-md">
              Every batch is governed by verifiable material safety, thermal performance, and abrasion protocols.
            </p>
          </div>

          <div className="border-y border-[#28231D] divide-y divide-[#28231D]">
            {companyInfo.qualityStandards.map((std) => (
              <div
                key={std.code}
                className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline"
              >
                <div className="md:col-span-3 font-mono text-xs font-medium text-[#FDAA27] tabular-nums">
                  {std.code}
                </div>
                <div className="md:col-span-4 font-serif font-semibold text-xl text-[#FAF6F0]">
                  {std.title}
                </div>
                <div className="md:col-span-5 font-sans text-sm text-[#9E9486] leading-relaxed">
                  {std.description}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Direct Partnership CTA */}
      <section className="py-16 sm:py-20 bg-[#151310]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-2 max-w-xl">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#FDAA27]">
              Corporate Inquiries
            </p>
            <h2 className="font-serif font-semibold text-3xl sm:text-4xl text-[#FAF6F0]">
              Connect with our product development desk
            </h2>
            <p className="font-sans text-sm sm:text-base text-[#9E9486]">
              Discuss production runs, material specifications, sample reviews, or wholesale catalogue inquiries directly with our team.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/gearwear"
              className="inline-flex items-center gap-2 px-5 py-4 bg-[#181512] border border-[#28231D] hover:border-[#FDAA27] text-[#FAF6F0] hover:text-[#FDAA27] font-sans font-semibold text-xs uppercase tracking-wider transition-colors"
            >
              <span>Gearwear Collection</span>
            </Link>
            <Link
              to="/accessories"
              className="inline-flex items-center gap-2 px-5 py-4 bg-[#181512] border border-[#28231D] hover:border-[#FDAA27] text-[#FAF6F0] hover:text-[#FDAA27] font-sans font-semibold text-xs uppercase tracking-wider transition-colors"
            >
              <span>Accessories Collection</span>
            </Link>
            <Link
              to="/contact?type=product_inquiry"
              className="inline-flex items-center gap-2 px-7 py-4 bg-[#FDAA27] hover:bg-[#E5971C] text-[#12100E] font-sans font-semibold text-xs uppercase tracking-wider transition-colors"
            >
              <span>Submit Product Inquiry</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
