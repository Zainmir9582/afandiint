import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { companyInfo } from '../data/company';
import { useDocumentSEO } from '../hooks/useDocumentSEO';
import {
  Send,
  CheckCircle2,
  ExternalLink,
  AlertCircle,
  MessageSquare,
} from 'lucide-react';

const contactSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().optional(),
  productCategory: z.string().optional(),
  subject: z.string().min(3, 'Subject must be at least 3 characters'),
  message: z.string().min(10, 'Message details must be at least 10 characters'),
});

type ContactFormData = z.infer<typeof contactSchema>;

export const ContactPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const subjectParam = searchParams.get('subject') || '';
  const isProductInquiry =
    searchParams.get('type') === 'product_inquiry' || subjectParam.length > 0;

  useDocumentSEO({
    title: isProductInquiry
      ? 'Product Related Inquiry Form | AFANDI INTERNATIONAL'
      : 'Contact Us | AFANDI INTERNATIONAL Official Desk',
    description:
      'Get in touch with AFANDI INTERNATIONAL headquarters. Submit formal product inquiries, material specification questions, and custom corporate requests.',
    canonicalPath: '/contact',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        name: 'AFANDI INTERNATIONAL Contact & Product Inquiry Desk',
        url: 'https://afandi-int.com/contact',
        email: 'info@afandi-int.com',
        telephone: '+18005552326',
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Portal', item: 'https://afandi-int.com/' },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Contact & Inquiry',
            item: 'https://afandi-int.com/contact',
          },
        ],
      },
    ],
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [isProductInquiry]);

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [mailtoUrl, setMailtoUrl] = useState('');

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      subject: subjectParam || (isProductInquiry ? 'Product Related Specification Inquiry' : ''),
      productCategory: 'Gearwear - Gloves & Handwear',
    },
  });

  useEffect(() => {
    if (subjectParam) {
      setValue('subject', subjectParam);
    }
  }, [subjectParam, setValue]);

  const onSubmit = (data: ContactFormData) => {
    const subject = encodeURIComponent(`[AFANDI INTERNATIONAL Inquiry] ${data.subject}`);
    const body = encodeURIComponent(
      `Full Name: ${data.fullName}\nEmail: ${data.email}\nPhone: ${
        data.phone || 'N/A'
      }\nProduct Category: ${data.productCategory || 'N/A'}\n\nInquiry Details:\n${data.message}`
    );
    const generatedMailto = `mailto:${companyInfo.email}?subject=${subject}&body=${body}`;

    setMailtoUrl(generatedMailto);
    setFormSubmitted(true);
    window.location.href = generatedMailto;
  };

  const whatsappUrl = `https://wa.me/${companyInfo.whatsapp.replace(
    /[^0-9]/g,
    ''
  )}?text=${encodeURIComponent(
    'Hello AFANDI INTERNATIONAL, I would like to inquire about your product collections and specifications.'
  )}`;

  return (
    <div className="pt-24 sm:pt-28 pb-20 min-h-screen bg-[#12100E] text-[#FAF6F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Editorial Masthead */}
        <div className="border-b border-[#28231D] pb-8 max-w-3xl space-y-3">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#FDAA27]">
            Contact &amp; Product Inquiry Desk
          </p>
          <h1 className="font-serif font-semibold text-4xl sm:text-5xl text-[#FAF6F0] leading-tight">
            {isProductInquiry ? 'Product Related Inquiry' : 'Headquarters Contact'}
          </h1>
          <p className="font-sans text-sm sm:text-base text-[#9E9486] leading-relaxed">
            Submit inquiries regarding gearwear, handwear gloves, outerwear shells, leather goods, or custom production requirements.
          </p>
        </div>

        {/* 12-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Inquiry Form */}
          <div className="lg:col-span-7 bg-[#181512] p-6 sm:p-10 border border-[#28231D] space-y-6">
            <div className="border-b border-[#28231D] pb-4">
              <h2 className="font-serif font-semibold text-2xl text-[#FAF6F0]">
                Inquiry Details
              </h2>
              <p className="font-sans text-xs text-[#9E9486] mt-1">
                Direct dispatch to our product development desk at {companyInfo.email}.
              </p>
            </div>

            {formSubmitted ? (
              <div className="p-8 bg-[#12100E] border border-[#FDAA27]/60 space-y-4 text-center font-sans">
                <CheckCircle2 className="w-10 h-10 text-[#FDAA27] mx-auto" />
                <h3 className="font-serif font-semibold text-2xl text-[#FAF6F0]">
                  Inquiry Ready
                </h3>
                <p className="text-sm text-[#D6CEC2] max-w-md mx-auto">
                  Your default email application has opened with your pre-filled inquiry. If it did not launch automatically, select the button below.
                </p>
                <div className="pt-2">
                  <a
                    href={mailtoUrl}
                    className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#FDAA27] text-[#12100E] text-xs font-semibold uppercase tracking-wider hover:bg-[#E5971C] transition-colors"
                  >
                    <span>Open Email Client</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 font-sans text-sm">
                <div className="space-y-1.5">
                  <label
                    htmlFor="productCategory"
                    className="block text-xs font-medium text-[#D6CEC2]"
                  >
                    Product Division / Category
                  </label>
                  <select
                    id="productCategory"
                    {...register('productCategory')}
                    className="w-full px-3.5 py-3 text-sm bg-[#12100E] border border-[#28231D] text-[#FAF6F0] focus:outline-none focus:border-[#FDAA27] transition-colors"
                  >
                    <option value="Gearwear - Gloves & Handwear">
                      Gearwear: Gloves &amp; Handwear
                    </option>
                    <option value="Gearwear - Jackets & Outerwear">
                      Gearwear: Jackets &amp; Weatherproof Outerwear
                    </option>
                    <option value="Gearwear - Trousers & Workwear">
                      Gearwear: Trousers &amp; Workwear
                    </option>
                    <option value="Gearwear - Vests & Layers">
                      Gearwear: Vests &amp; Mid-Layers
                    </option>
                    <option value="Accessories - Wallets & Leather Pouches">
                      Accessories: Leather Wallets &amp; Folios
                    </option>
                    <option value="Accessories - Bags & Backpacks">
                      Accessories: Canvas &amp; Leather Backpacks
                    </option>
                    <option value="Accessories - Belts & Webbing">
                      Accessories: Woven Webbing &amp; Utility Belts
                    </option>
                    <option value="Accessories - Hardware & Clips">
                      Accessories: Solid Bronze Hardware &amp; Clips
                    </option>
                    <option value="General Corporate Partnership">
                      General Corporate &amp; Manufacturing Partnership
                    </option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-medium text-[#D6CEC2]"
                    >
                      Full Name <span className="text-[#FDAA27]">*</span>
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      {...register('fullName')}
                      placeholder="Julian Vance"
                      className="w-full px-3.5 py-3 text-sm bg-[#12100E] border border-[#28231D] text-[#FAF6F0] placeholder:text-[#9E9486]/50 focus:outline-none focus:border-[#FDAA27] transition-colors"
                    />
                    {errors.fullName && (
                      <span className="text-xs text-red-400 flex items-center gap-1 mt-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.fullName.message}</span>
                      </span>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="email" className="block text-xs font-medium text-[#D6CEC2]">
                      Work Email <span className="text-[#FDAA27]">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      {...register('email')}
                      placeholder="julian@organization.com"
                      className="w-full px-3.5 py-3 text-sm bg-[#12100E] border border-[#28231D] text-[#FAF6F0] placeholder:text-[#9E9486]/50 focus:outline-none focus:border-[#FDAA27] transition-colors"
                    />
                    {errors.email && (
                      <span className="text-xs text-red-400 flex items-center gap-1 mt-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.email.message}</span>
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="phone" className="block text-xs font-medium text-[#9E9486]">
                      Direct Phone (Optional)
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      {...register('phone')}
                      placeholder="+1 (555) 000-0000"
                      className="w-full px-3.5 py-3 text-sm bg-[#12100E] border border-[#28231D] text-[#FAF6F0] placeholder:text-[#9E9486]/50 focus:outline-none focus:border-[#FDAA27] transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="subject" className="block text-xs font-medium text-[#D6CEC2]">
                      Subject <span className="text-[#FDAA27]">*</span>
                    </label>
                    <input
                      id="subject"
                      type="text"
                      {...register('subject')}
                      placeholder="Specification or sample inquiry"
                      className="w-full px-3.5 py-3 text-sm bg-[#12100E] border border-[#28231D] text-[#FAF6F0] placeholder:text-[#9E9486]/50 focus:outline-none focus:border-[#FDAA27] transition-colors"
                    />
                    {errors.subject && (
                      <span className="text-xs text-red-400 flex items-center gap-1 mt-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.subject.message}</span>
                      </span>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="message" className="block text-xs font-medium text-[#D6CEC2]">
                    Specification Details <span className="text-[#FDAA27]">*</span>
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    {...register('message')}
                    placeholder="Include material preferences, sizing requirements, reference product codes, or questions..."
                    className="w-full px-3.5 py-3 text-sm bg-[#12100E] border border-[#28231D] text-[#FAF6F0] placeholder:text-[#9E9486]/50 focus:outline-none focus:border-[#FDAA27] transition-colors"
                  />
                  {errors.message && (
                    <span className="text-xs text-red-400 flex items-center gap-1 mt-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.message.message}</span>
                    </span>
                  )}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#FDAA27] hover:bg-[#E5971C] text-[#12100E] text-xs font-semibold uppercase tracking-wider transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Product Inquiry</span>
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: Headquarters Contact Ledger & Map */}
          <div className="lg:col-span-5 space-y-8 font-sans">
            <div className="space-y-4">
              <h2 className="font-serif font-semibold text-2xl text-[#FAF6F0]">
                Direct Channels
              </h2>

              <dl className="border-y border-[#28231D] divide-y divide-[#28231D] text-sm">
                <div className="py-3.5 space-y-1">
                  <dt className="text-xs font-medium text-[#9E9486]">Studio Complex</dt>
                  <dd className="text-[#D6CEC2]">{companyInfo.address}</dd>
                </div>

                <div className="py-3.5 flex items-baseline justify-between gap-4">
                  <dt className="text-xs font-medium text-[#9E9486]">Telephone</dt>
                  <dd>
                    <a
                      href={`tel:${companyInfo.phone}`}
                      className="text-[#FAF6F0] hover:text-[#FDAA27] font-medium tabular-nums transition-colors"
                    >
                      {companyInfo.phone}
                    </a>
                  </dd>
                </div>

                <div className="py-3.5 flex items-baseline justify-between gap-4">
                  <dt className="text-xs font-medium text-[#9E9486]">Official Email</dt>
                  <dd>
                    <a
                      href={`mailto:${companyInfo.email}`}
                      className="text-[#FDAA27] hover:text-[#FAF6F0] font-medium transition-colors"
                    >
                      {companyInfo.email}
                    </a>
                  </dd>
                </div>

                <div className="py-3.5 flex items-baseline justify-between gap-4">
                  <dt className="text-xs font-medium text-[#9E9486]">Domain</dt>
                  <dd>
                    <a
                      href={companyInfo.website}
                      className="font-mono text-xs text-[#D6CEC2] hover:text-[#FDAA27] transition-colors"
                    >
                      {companyInfo.domain}
                    </a>
                  </dd>
                </div>
              </dl>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#181512] hover:border-[#FDAA27] text-[#FAF6F0] hover:text-[#FDAA27] text-xs font-semibold uppercase tracking-wider border border-[#28231D] transition-colors"
              >
                <MessageSquare className="w-4 h-4 text-[#FDAA27]" />
                <span>Connect via WhatsApp</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="border border-[#28231D] overflow-hidden aspect-16/9 bg-[#0E0C0A]">
              <iframe
                title="AFANDI INTERNATIONAL Headquarters Location"
                src={companyInfo.googleMapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                className="w-full h-full opacity-85 hover:opacity-100 transition-opacity"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
