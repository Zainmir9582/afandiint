import React, { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { companyInfo } from '../data/company';
import { useDocumentSEO } from '../hooks/useDocumentSEO';
import {
  Phone,
  Mail,
  MapPin,
  Globe,
  MessageSquare,
  ExternalLink,
  Clock,
  ShieldCheck,
} from 'lucide-react';

const CATEGORY_LABEL_MAP: Record<string, string> = {
  gearwear: 'Gearwear — All Collections',
  gloves: 'Gearwear — Gloves & Handwear',
  impact: 'Gearwear — Impact & Armor Gloves',
  hivis: 'Gearwear — High-Visibility Gloves',
  utility: 'Gearwear — Utility & Mechanics Gloves',
  touchscreen: 'Gearwear — Touchscreen Gloves',
  jackets: 'Gearwear — Jackets & Outerwear',
  pants: 'Gearwear — Trousers & Workwear',
  vests: 'Gearwear — Vests & Mid-Layers',
  accessories: 'Accessories — All Collections',
  wallets: 'Accessories — Wallets & Leather Goods',
  bags: 'Accessories — Backpacks & Carry Bags',
  belts: 'Accessories — Belts & Heavy Webbing',
  hardware: 'Accessories — Solid Bronze Hardware & Clips',
};

export const ContactPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const subjectParam = searchParams.get('subject') || '';
  const categoryParam = (searchParams.get('category') || '').toLowerCase();
  const categoryLabel = CATEGORY_LABEL_MAP[categoryParam] || '';

  useDocumentSEO({
    title: 'Contact AFANDI INTERNATIONAL | Direct Manufacturing Desk',
    description:
      'Contact AFANDI INTERNATIONAL via phone (+92 330 6827907), WhatsApp, or email (info@afandi-int.com) for custom gloves, outerwear, leather goods, and bulk inquiries.',
    keywords:
      'contact AFANDI INTERNATIONAL, custom gloves inquiry, OEM outerwear manufacturer contact, wholesale leather accessories',
    canonicalPath: '/contact',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        name: 'AFANDI INTERNATIONAL Contact Details',
        url: 'https://afandi-int.com/contact',
        email: 'info@afandi-int.com',
        telephone: '+923306827907',
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Portal', item: 'https://afandi-int.com/' },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Contact Us',
            item: 'https://afandi-int.com/contact',
          },
        ],
      },
    ],
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [categoryParam, subjectParam]);

  const contextTopic =
    subjectParam || categoryLabel || 'your product collections and specifications';

  const whatsappUrl = `https://wa.me/${companyInfo.whatsapp.replace(
    /[^0-9]/g,
    ''
  )}?text=${encodeURIComponent(
    `Hello AFANDI INTERNATIONAL, I would like to inquire about ${contextTopic}.`
  )}`;

  const mailtoUrl = `mailto:${companyInfo.email}?subject=${encodeURIComponent(
    subjectParam ||
      (categoryLabel
        ? `[AFANDI INTERNATIONAL] ${categoryLabel} Inquiry`
        : '[AFANDI INTERNATIONAL] Product Inquiry')
  )}`;

  const socialChannels = [
    {
      name: 'WhatsApp',
      handle: companyInfo.phone,
      href: whatsappUrl,
    },
    {
      name: 'Instagram',
      handle: '@afandi.international',
      href: 'https://instagram.com',
    },
    {
      name: 'LinkedIn',
      handle: 'AFANDI INTERNATIONAL',
      href: 'https://linkedin.com',
    },
    {
      name: 'Facebook',
      handle: 'AFANDI INTERNATIONAL',
      href: 'https://facebook.com',
    },
  ];

  return (
    <div className="pt-24 sm:pt-28 pb-20 min-h-screen bg-[#12100E] text-[#FAF6F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Editorial Masthead */}
        <div className="border-b border-[#28231D] pb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#FDAA27]">
              Official Headquarters &amp; Direct Channels
            </p>
            <h1 className="font-serif font-semibold text-4xl sm:text-5xl text-[#FAF6F0] leading-tight">
              Contact Details
            </h1>
            <p className="font-sans text-sm sm:text-base text-[#9E9486] leading-relaxed">
              Connect directly with AFANDI INTERNATIONAL for product specifications, custom manufacturing, sample requests, and corporate partnerships.
            </p>
          </div>

          {(categoryLabel || subjectParam) && (
            <div className="px-4 py-3 bg-[#181512] border border-[#28231D] font-sans text-xs text-[#D6CEC2] shrink-0">
              <span className="text-[#9E9486] block mb-0.5">Selected Reference</span>
              <span className="text-[#FDAA27] font-semibold">
                {categoryLabel || subjectParam}
              </span>
            </div>
          )}
        </div>

        {/* 12-Column Contact Ledger & Location Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column (7 cols): Primary Contact Details */}
          <div className="lg:col-span-7 space-y-10 font-sans">
            {/* Primary Direct Channels */}
            <div className="bg-[#181512] p-6 sm:p-10 border border-[#28231D] space-y-8">
              <div className="border-b border-[#28231D] pb-4 flex items-center justify-between gap-4">
                <div>
                  <h2 className="font-serif font-semibold text-2xl sm:text-3xl text-[#FAF6F0]">
                    AFANDI INTERNATIONAL Desk
                  </h2>
                  <p className="text-xs text-[#9E9486] mt-1">
                    Direct phone, WhatsApp, and official email channels.
                  </p>
                </div>
                <ShieldCheck className="w-5 h-5 text-[#FDAA27] shrink-0" />
              </div>

              <dl className="divide-y divide-[#28231D] text-sm">
                <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <dt className="inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-wider text-[#9E9486]">
                    <Phone className="w-4 h-4 text-[#FDAA27]" />
                    <span>Company Personal Number</span>
                  </dt>
                  <dd>
                    <a
                      href={`tel:${companyInfo.phone.replace(/\s+/g, '')}`}
                      className="text-base sm:text-lg text-[#FAF6F0] hover:text-[#FDAA27] font-semibold tabular-nums transition-colors"
                    >
                      {companyInfo.phone}
                    </a>
                  </dd>
                </div>

                <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <dt className="inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-wider text-[#9E9486]">
                    <MessageSquare className="w-4 h-4 text-[#FDAA27]" />
                    <span>WhatsApp Direct</span>
                  </dt>
                  <dd>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-base sm:text-lg text-[#FDAA27] hover:text-[#FAF6F0] font-semibold tabular-nums transition-colors"
                    >
                      <span>{companyInfo.phone}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </dd>
                </div>

                <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <dt className="inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-wider text-[#9E9486]">
                    <Mail className="w-4 h-4 text-[#FDAA27]" />
                    <span>Official Email</span>
                  </dt>
                  <dd>
                    <a
                      href={mailtoUrl}
                      className="text-base sm:text-lg text-[#FDAA27] hover:text-[#FAF6F0] font-semibold transition-colors"
                    >
                      {companyInfo.email}
                    </a>
                  </dd>
                </div>

                <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <dt className="inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-wider text-[#9E9486]">
                    <Globe className="w-4 h-4 text-[#FDAA27]" />
                    <span>Official Website</span>
                  </dt>
                  <dd>
                    <a
                      href={companyInfo.website}
                      className="font-mono text-sm text-[#D6CEC2] hover:text-[#FDAA27] transition-colors"
                    >
                      {companyInfo.domain}
                    </a>
                  </dd>
                </div>

                <div className="py-4 flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                  <dt className="inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-wider text-[#9E9486] shrink-0">
                    <MapPin className="w-4 h-4 text-[#FDAA27]" />
                    <span>Studio Address</span>
                  </dt>
                  <dd className="text-sm text-[#D6CEC2] sm:text-right max-w-sm">
                    {companyInfo.address}
                  </dd>
                </div>

                <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <dt className="inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-wider text-[#9E9486]">
                    <Clock className="w-4 h-4 text-[#FDAA27]" />
                    <span>Office Hours</span>
                  </dt>
                  <dd className="text-sm text-[#D6CEC2]">
                    Monday – Saturday · 09:00 – 18:00 (PKT / GMT+5)
                  </dd>
                </div>
              </dl>

              {/* Direct Action Buttons */}
              <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#FDAA27] hover:bg-[#E5971C] text-[#12100E] text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WhatsApp Now</span>
                </a>

                <a
                  href={`tel:${companyInfo.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#12100E] hover:border-[#FDAA27] border border-[#28231D] text-[#FAF6F0] hover:text-[#FDAA27] text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#FDAA27]" />
                  <span>Call Direct</span>
                </a>

                <a
                  href={mailtoUrl}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#12100E] hover:border-[#FDAA27] border border-[#28231D] text-[#FAF6F0] hover:text-[#FDAA27] text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#FDAA27]" />
                  <span>Send Email</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column (5 cols): Social Channels & Headquarters Map */}
          <div className="lg:col-span-5 space-y-8 font-sans">
            <div className="space-y-4">
              <h2 className="font-serif font-semibold text-2xl text-[#FAF6F0]">
                Social &amp; Messaging
              </h2>

              <div className="border-y border-[#28231D] divide-y divide-[#28231D]">
                {socialChannels.map((channel) => (
                  <a
                    key={channel.name}
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3.5 flex items-center justify-between gap-4 text-sm group hover:text-[#FDAA27] transition-colors"
                  >
                    <span className="font-medium text-[#FAF6F0] group-hover:text-[#FDAA27]">
                      {channel.name}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#9E9486] group-hover:text-[#D6CEC2]">
                      <span>{channel.handle}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <h2 className="font-serif font-semibold text-2xl text-[#FAF6F0]">
                Headquarters Location
              </h2>
              <div className="border border-[#28231D] overflow-hidden aspect-16/9 bg-[#0E0C0A]">
                <iframe
                  title="AFANDI INTERNATIONAL Headquarters Location"
                  src={companyInfo.googleMapsEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="w-full h-full opacity-90 hover:opacity-100 transition-opacity"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
