import React, { useState, useEffect } from 'react';
import { Product } from '../../types/product';
import { companyInfo } from '../../data/company';
import {
  X,
  MessageSquare,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ExternalLink,
} from 'lucide-react';

interface ProductInquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product;
}

export const ProductInquiryModal: React.FC<ProductInquiryModalProps> = ({
  isOpen,
  onClose,
  product,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || '');
  const [selectedColor, setSelectedColor] = useState(product.colors[0] || '');
  const [message, setMessage] = useState(
    `Please send product information, technical specifications, and availability for ${product.name} (${product.productCode}).`
  );

  const [isSending, setIsSending] = useState(false);
  const [sendSuccess, setSendSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    setSelectedSize(product.sizes[0] || '');
    setSelectedColor(product.colors[0] || '');
    setMessage(
      `Please send product information, technical specifications, and availability for ${product.name} (${product.productCode}).`
    );
    setSendSuccess(false);
    setErrorMessage('');
  }, [product]);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const buildWhatsappUrl = () => {
    const lines = [
      `*AFANDI INTERNATIONAL — Product Information Request*`,
      `Product: ${product.name}`,
      `Reference Code: ${product.productCode}`,
      `Category: ${product.subCategoryTitle || product.category}`,
      selectedSize ? `Preferred Size: ${selectedSize}` : '',
      selectedColor ? `Preferred Finish: ${selectedColor}` : '',
      name.trim() ? `Client Name: ${name.trim()}` : '',
      phone.trim() ? `Phone: ${phone.trim()}` : '',
      email.trim() ? `Email: ${email.trim()}` : '',
      `Details: ${message.trim()}`,
    ].filter(Boolean);

    return `https://wa.me/${companyInfo.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
  };

  const handleDirectWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    window.open(buildWhatsappUrl(), '_blank', 'noopener,noreferrer');
  };

  const handleDirectEmailSend = async () => {
    setErrorMessage('');

    if (!name.trim() || name.trim().length < 2) {
      setErrorMessage('Please enter your full name before sending via email.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMessage('Please enter a valid email address so we can reply to you.');
      return;
    }
    if (!message.trim() || message.trim().length < 5) {
      setErrorMessage('Please include brief inquiry details.');
      return;
    }

    setIsSending(true);
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${companyInfo.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `[AFANDI Product Information] ${product.name} (${product.productCode})`,
          _replyto: email.trim(),
          _template: 'table',
          'Client Name': name.trim(),
          'Client Email': email.trim(),
          'Client Phone': phone.trim() || 'Not provided',
          Product: product.name,
          'Reference Code': product.productCode,
          Category: product.subCategoryTitle || product.category,
          'Preferred Size': selectedSize || 'Standard',
          'Preferred Finish': selectedColor || 'Standard',
          Message: message.trim(),
        }),
      });

      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.success === 'false' || result.success === false) {
        throw new Error(result.message || 'Unable to send email directly at this moment.');
      }

      setSendSuccess(true);
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? `${err.message} You can still send instantly via WhatsApp below.`
          : 'Unable to send email directly. Please use Direct WhatsApp below.'
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-info-modal-title"
      className="fixed inset-0 z-50 bg-[#0D0B09]/90 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-[#181512] border border-[#28231D] text-[#FAF6F0] p-6 sm:p-8 space-y-6 my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#28231D] pb-4">
          <div className="space-y-1">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#FDAA27]">
              Product Information Form
            </p>
            <h2
              id="product-info-modal-title"
              className="font-serif font-semibold text-2xl sm:text-3xl text-[#FAF6F0] leading-tight"
            >
              {product.name}
            </h2>
            <p className="font-mono text-xs text-[#9E9486] tabular-nums">
              {product.productCode} · {product.material}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close product information form"
            className="p-2 bg-[#12100E] border border-[#28231D] hover:border-[#FDAA27] text-[#D6CEC2] hover:text-[#FDAA27] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {sendSuccess ? (
          <div className="p-6 bg-[#12100E] border border-[#FDAA27]/60 text-center space-y-4 font-sans">
            <CheckCircle2 className="w-10 h-10 text-[#FDAA27] mx-auto" />
            <h3 className="font-serif font-semibold text-2xl text-[#FAF6F0]">
              Product Information Sent
            </h3>
            <p className="text-sm text-[#D6CEC2]">
              Your request for <strong className="text-[#FAF6F0]">{product.name}</strong> has been sent directly to{' '}
              <span className="text-[#FDAA27] font-medium">{companyInfo.email}</span>.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <a
                href={buildWhatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#181512] border border-[#28231D] hover:border-[#FDAA27] text-xs font-semibold uppercase tracking-wider text-[#FAF6F0] transition-colors"
              >
                <MessageSquare className="w-4 h-4 text-[#FDAA27]" />
                <span>Also Send via WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 bg-[#FDAA27] text-[#12100E] text-xs font-semibold uppercase tracking-wider hover:bg-[#E5971C] transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleDirectWhatsApp} className="space-y-4 font-sans text-sm">
            {errorMessage && (
              <div className="p-3 bg-[#12100E] border border-red-500/50 text-xs text-red-400 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Quick Size & Finish Selection */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {product.sizes.length > 0 && (
                <div className="space-y-1.5">
                  <label htmlFor="pi-size" className="block text-xs font-medium text-[#9E9486]">
                    Size Option
                  </label>
                  <select
                    id="pi-size"
                    value={selectedSize}
                    onChange={(e) => setSelectedSize(e.target.value)}
                    className="w-full px-3 py-2.5 text-sm bg-[#12100E] border border-[#28231D] text-[#FAF6F0] focus:outline-none focus:border-[#FDAA27]"
                  >
                    {product.sizes.map((sz) => (
                      <option key={sz} value={sz}>
                        {sz}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {product.colors.length > 0 && (
                <div className="space-y-1.5">
                  <label htmlFor="pi-color" className="block text-xs font-medium text-[#9E9486]">
                    Color Finish
                  </label>
                  <select
                    id="pi-color"
                    value={selectedColor}
                    onChange={(e) => setSelectedColor(e.target.value)}
                    className="w-full px-3 py-2.5 text-sm bg-[#12100E] border border-[#28231D] text-[#FAF6F0] focus:outline-none focus:border-[#FDAA27]"
                  >
                    {product.colors.map((clr) => (
                      <option key={clr} value={clr}>
                        {clr}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            {/* Client Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="pi-name" className="block text-xs font-medium text-[#D6CEC2]">
                  Your Name
                </label>
                <input
                  id="pi-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  className="w-full px-3 py-2.5 text-sm bg-[#12100E] border border-[#28231D] text-[#FAF6F0] placeholder:text-[#9E9486]/50 focus:outline-none focus:border-[#FDAA27]"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="pi-phone" className="block text-xs font-medium text-[#D6CEC2]">
                  Phone / WhatsApp
                </label>
                <input
                  id="pi-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+92 300 0000000"
                  className="w-full px-3 py-2.5 text-sm bg-[#12100E] border border-[#28231D] text-[#FAF6F0] placeholder:text-[#9E9486]/50 focus:outline-none focus:border-[#FDAA27]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="pi-email" className="block text-xs font-medium text-[#D6CEC2]">
                Email Address (Required for direct email)
              </label>
              <input
                id="pi-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="w-full px-3 py-2.5 text-sm bg-[#12100E] border border-[#28231D] text-[#FAF6F0] placeholder:text-[#9E9486]/50 focus:outline-none focus:border-[#FDAA27]"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="pi-message" className="block text-xs font-medium text-[#D6CEC2]">
                Inquiry / Quantity Notes
              </label>
              <textarea
                id="pi-message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-3 py-2.5 text-sm bg-[#12100E] border border-[#28231D] text-[#FAF6F0] focus:outline-none focus:border-[#FDAA27]"
              />
            </div>

            {/* Dual Submit Actions: Direct WhatsApp + Direct Email */}
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#FDAA27] hover:bg-[#E5971C] text-[#12100E] text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Send WhatsApp Inquiry</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                disabled={isSending}
                onClick={handleDirectEmailSend}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#12100E] hover:border-[#FDAA27] border border-[#28231D] text-[#FAF6F0] hover:text-[#FDAA27] text-xs font-semibold uppercase tracking-wider transition-colors disabled:opacity-50 cursor-pointer"
              >
                {isSending ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-[#FDAA27]" />
                    <span>Sending Email...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 text-[#FDAA27]" />
                    <span>Send to Email</span>
                  </>
                )}
              </button>
            </div>

            <p className="text-[11px] text-[#9E9486] text-center pt-1">
              WhatsApp connects to <span className="tabular-nums text-[#D6CEC2]">{companyInfo.phone}</span> · Email sends directly to <span className="text-[#D6CEC2]">{companyInfo.email}</span>
            </p>
          </form>
        )}
      </div>
    </div>
  );
};
