import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Logo } from '../ui/Logo';
import { Menu, X, ArrowUpRight } from 'lucide-react';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.search]);

  const navLinks = [
    { name: 'Portal', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact Us', path: '/contact' },
  ];

  const isInquiryActive =
    location.pathname === '/contact' && location.search.includes('product_inquiry');

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 border-b border-[#28231D] ${
        isScrolled ? 'bg-[#12100E]/96 backdrop-blur-sm py-2.5' : 'bg-[#12100E] py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8 min-h-[48px]">
          {/* Zone 1: Single-line Brand Wordmark */}
          <Logo variant="light" size="md" />

          {/* Zone 2: Clean Typographic Navigation Links (No Gearwear/Accessories links per user directive) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-8 text-sm font-sans font-medium text-[#D6CEC2]"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/' || link.path === '/contact'}
                className={({ isActive }) => {
                  const active =
                    link.path === '/contact' ? isActive && !isInquiryActive : isActive;
                  return `relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    active
                      ? 'text-[#FDAA27] after:absolute after:left-0 after:right-0 after:-bottom-1 after:h-[1.5px] after:bg-[#FDAA27]'
                      : 'text-[#D6CEC2] hover:text-[#FAF6F0]'
                  }`;
                }}
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="hidden md:flex items-center shrink-0">
            <Link
              to="/contact?type=product_inquiry"
              className={`inline-flex items-center gap-2 px-5 py-2 text-xs font-sans font-semibold tracking-wider uppercase whitespace-nowrap shrink-0 transition-colors duration-200 ${
                isInquiryActive
                  ? 'bg-[#FAF6F0] text-[#12100E]'
                  : 'bg-[#FDAA27] text-[#12100E] hover:bg-[#E5971C]'
              }`}
            >
              <span>Product Inquiry</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden items-center shrink-0">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              type="button"
              className="p-2.5 -mr-2 text-[#FAF6F0] hover:text-[#FDAA27] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FDAA27] cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 text-[#FDAA27]" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#12100E] border-b border-[#28231D] text-[#FAF6F0] px-6 pt-2 pb-6">
          <nav className="flex flex-col divide-y divide-[#28231D]">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/' || link.path === '/contact'}
                className={({ isActive }) => {
                  const active =
                    link.path === '/contact' ? isActive && !isInquiryActive : isActive;
                  return `py-3.5 font-serif text-xl tracking-wide transition-colors ${
                    active ? 'text-[#FDAA27] font-semibold' : 'text-[#D6CEC2] hover:text-[#FAF6F0]'
                  }`;
                }}
              >
                {link.name}
              </NavLink>
            ))}

            <div className="pt-4">
              <Link
                to="/contact?type=product_inquiry"
                className="w-full flex items-center justify-center gap-2 px-5 py-3 text-xs font-sans font-semibold uppercase tracking-wider text-[#12100E] bg-[#FDAA27] hover:bg-[#E5971C] transition-colors"
              >
                <span>Product Inquiry</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
