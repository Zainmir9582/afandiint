import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { gearwearProducts } from '../data/gearwear';
import { ProductCard } from '../components/products/ProductCard';
import { ProductFilterSearch } from '../components/products/ProductFilterSearch';
import { ProductFilterState } from '../types/product';
import { useDocumentSEO } from '../hooks/useDocumentSEO';
import { companyInfo } from '../data/company';
import { PackageSearch, ArrowRight, ArrowUpRight, MessageSquare } from 'lucide-react';

interface CategoryMeta {
  title: string;
  seoTitle: string;
  subtitle: string;
  description: string;
  keywords: string;
  image: string;
  imageAlt: string;
  tag?: string;
  highlights: string[];
}

const gearwearCategoryMeta: Record<string, CategoryMeta> = {
  all: {
    title: 'Gearwear Collection',
    seoTitle: 'Gearwear — Impact, Hi-Vis & Utility Gloves | AFANDI INTERNATIONAL',
    subtitle: 'Handwear & Protective Gear Division',
    description:
      'Authentic AFANDI INTERNATIONAL workwear and impact gloves photographed in studio. Explore breathable air-mesh, TPR knuckle armor, silicone grip, and reinforced palm models.',
    keywords:
      'AFANDI INTERNATIONAL gearwear, impact gloves manufacturer, hi-vis work gloves, mechanics gloves, silicone grip gloves, touchscreen work gloves',
    image: '/images/gearwear/gloves-02-3.webp',
    imageAlt: 'AFANDI INTERNATIONAL Hi-Vis Yellow Knuckle Armor Gloves',
    highlights: ['Molded TPR Impact Protection', 'Reinforced Synthetic Suede Palms', 'Custom OEM Branding'],
  },
  impact: {
    title: 'Impact & Armor Gloves',
    seoTitle: 'TPR Impact & Knuckle Armor Gloves | AFANDI INTERNATIONAL',
    subtitle: 'Dorsal Impact Protection',
    description:
      'Heavy-duty gloves equipped with molded TPR knuckle shields and segmented finger guards to protect hands during rigging, workshop, and industrial handling.',
    keywords:
      'TPR impact gloves, knuckle armor work gloves, heavy duty impact protection, AFANDI INTERNATIONAL',
    image: '/images/gearwear/gloves-01-1.webp',
    imageAlt: 'AFANDI INTERNATIONAL Red & Blue Air-Mesh Impact Gloves',
    tag: 'Impact & Armor',
    highlights: ['Molded TPR Guards', 'Padded Knuckle Zones', 'Secure Hook-and-Loop Cuffs'],
  },
  hivis: {
    title: 'High-Visibility Gloves',
    seoTitle: 'Hi-Vis & Reflective Work Gloves | AFANDI INTERNATIONAL',
    subtitle: 'Enhanced Safety Visibility',
    description:
      'Safety orange and neon yellow work gloves accented with silver reflective strips and piping for improved visibility on active job sites and low-light environments.',
    keywords:
      'hi-vis work gloves, reflective safety gloves, orange mechanics gloves, neon yellow work gloves, AFANDI INTERNATIONAL',
    image: '/images/gearwear/gloves-13-1.webp',
    imageAlt: 'AFANDI INTERNATIONAL Orange & Charcoal Reinforced Work Gloves',
    tag: 'High-Visibility',
    highlights: ['Safety Orange & Neon Yellow', 'Reflective Trim & Piping', 'Reinforced Wear Zones'],
  },
  utility: {
    title: 'Utility & Mechanics Gloves',
    seoTitle: 'Utility & Mechanics Work Gloves | AFANDI INTERNATIONAL',
    subtitle: 'Flexible Everyday Dexterity',
    description:
      'Ergonomic synthetic suede palm gloves with breathable stretch uppers and contrast flex stitching built for mechanics, assembly, and material handling.',
    keywords:
      'utility work gloves, mechanics gloves manufacturer, reinforced palm gloves, AFANDI INTERNATIONAL',
    image: '/images/gearwear/gloves-06-1.webp',
    imageAlt: 'AFANDI INTERNATIONAL Black & Orange Reflective Utility Gloves',
    tag: 'Utility & Mechanics',
    highlights: ['Articulated Flex Stitching', 'Breathable Stretch Backs', 'All-Day Grip Control'],
  },
  touchscreen: {
    title: 'Touchscreen Gloves',
    seoTitle: 'Touchscreen-Compatible Work Gloves | AFANDI INTERNATIONAL',
    subtitle: 'Connected Field Performance',
    description:
      'Breathable air-mesh gloves with conductive index fingertips so operators can use smartphones, scanners, and tablets without removing hand protection.',
    keywords:
      'touchscreen work gloves, air-mesh impact gloves, silicone grip touchscreen gloves, AFANDI INTERNATIONAL',
    image: '/images/gearwear/gloves-03-1.webp',
    imageAlt: 'AFANDI INTERNATIONAL Orange Air-Mesh Silicone Grip Gloves',
    tag: 'Touchscreen',
    highlights: ['Conductive Index Fingertips', 'Air-Mesh Ventilation', 'Molded Finger Guards'],
  },
};

export const GearwearPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawSubParam = searchParams.get('sub') || 'all';
  const resolvedInitialTab = gearwearCategoryMeta[rawSubParam] ? rawSubParam : 'all';
  const [activeTab, setActiveTab] = useState<string>(resolvedInitialTab);

  const currentMeta = gearwearCategoryMeta[activeTab] || gearwearCategoryMeta.all;

  const tabProducts = useMemo(() => {
    if (!currentMeta.tag) return gearwearProducts;
    return gearwearProducts.filter((p) => (p.filterTags || []).includes(currentMeta.tag!));
  }, [currentMeta.tag]);

  useDocumentSEO({
    title: currentMeta.seoTitle,
    description: currentMeta.description,
    keywords: currentMeta.keywords,
    canonicalPath: '/gearwear',
    image: currentMeta.image,
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: `${currentMeta.title} — AFANDI INTERNATIONAL`,
        description: currentMeta.description,
        url: 'https://afandi-int.com/gearwear',
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: tabProducts.length,
          itemListElement: tabProducts.map((p, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: p.name,
            url: `https://afandi-int.com/products/${p.slug}`,
          })),
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Portal', item: 'https://afandi-int.com/' },
          { '@type': 'ListItem', position: 2, name: 'Gearwear', item: 'https://afandi-int.com/gearwear' },
        ],
      },
    ],
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  useEffect(() => {
    const param = searchParams.get('sub') || 'all';
    setActiveTab(gearwearCategoryMeta[param] ? param : 'all');
  }, [searchParams]);

  useEffect(() => {
    Object.values(gearwearCategoryMeta).forEach((meta) => {
      const img = new Image();
      img.src = meta.image;
    });
  }, []);

  const [filters, setFilters] = useState<ProductFilterState>({
    searchQuery: '',
    category: 'gearwear',
    selectedFeature: '',
    selectedColor: '',
    sortBy: 'featured',
  });

  const handleTabSelect = (tabId: string) => {
    setActiveTab(tabId);
    setFilters((prev) => ({ ...prev, selectedFeature: '', selectedColor: '' }));
    if (tabId === 'all') {
      searchParams.delete('sub');
      setSearchParams(searchParams);
    } else {
      setSearchParams({ sub: tabId });
    }
  };

  const categoryTabs = useMemo(
    () => [
      { id: 'all', label: 'All Gloves', count: gearwearProducts.length },
      {
        id: 'impact',
        label: 'Impact & Armor',
        count: gearwearProducts.filter((p) => (p.filterTags || []).includes('Impact & Armor')).length,
      },
      {
        id: 'hivis',
        label: 'High-Visibility',
        count: gearwearProducts.filter((p) => (p.filterTags || []).includes('High-Visibility')).length,
      },
      {
        id: 'utility',
        label: 'Utility & Mechanics',
        count: gearwearProducts.filter((p) => (p.filterTags || []).includes('Utility & Mechanics')).length,
      },
      {
        id: 'touchscreen',
        label: 'Touchscreen',
        count: gearwearProducts.filter((p) => (p.filterTags || []).includes('Touchscreen')).length,
      },
    ],
    []
  );

  const availableFeatures = useMemo(() => {
    const featureSet = new Set<string>();
    tabProducts.forEach((p) => (p.filterTags || []).forEach((tag) => featureSet.add(tag)));
    return Array.from(featureSet);
  }, [tabProducts]);

  const availableColors = useMemo(() => {
    const colorSet = new Set<string>();
    tabProducts.forEach((p) => p.colors.forEach((c) => colorSet.add(c)));
    return Array.from(colorSet);
  }, [tabProducts]);

  const filteredProducts = useMemo(() => {
    return tabProducts
      .filter((p) => {
        if (filters.searchQuery) {
          const q = filters.searchQuery.toLowerCase();
          const matchesSearch =
            p.name.toLowerCase().includes(q) ||
            p.productCode.toLowerCase().includes(q) ||
            p.shortDescription.toLowerCase().includes(q) ||
            p.material.toLowerCase().includes(q) ||
            (p.filterTags || []).some((t) => t.toLowerCase().includes(q));
          if (!matchesSearch) return false;
        }

        if (filters.selectedFeature && !(p.filterTags || []).includes(filters.selectedFeature)) {
          return false;
        }
        if (filters.selectedColor && !p.colors.includes(filters.selectedColor)) return false;

        return true;
      })
      .sort((a, b) => {
        if (filters.sortBy === 'name-asc') return a.name.localeCompare(b.name);
        if (filters.sortBy === 'name-desc') return b.name.localeCompare(a.name);
        if (filters.sortBy === 'code') return a.productCode.localeCompare(b.productCode);
        return 0;
      });
  }, [filters, tabProducts]);

  const handleFilterChange = (newFilters: Partial<ProductFilterState>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  const categoryQueryKey = activeTab === 'all' ? 'gearwear' : activeTab;
  const categoryInquiryUrl = `/contact?type=product_inquiry&category=${encodeURIComponent(
    categoryQueryKey
  )}&subject=${encodeURIComponent(`Category Inquiry: ${currentMeta.title}`)}`;
  const categoryWhatsappUrl = `https://wa.me/${companyInfo.whatsapp.replace(
    /[^0-9]/g,
    ''
  )}?text=${encodeURIComponent(
    `Hello AFANDI INTERNATIONAL, I would like to inquire about your ${currentMeta.title} collection.`
  )}`;

  return (
    <div className="pt-24 sm:pt-28 pb-20 min-h-screen bg-[#12100E] text-[#FAF6F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Clean Breadcrumb Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-sans text-[#9E9486] border-b border-[#28231D] pb-4">
          <div className="flex items-center gap-2">
            <Link to="/" className="text-[#D6CEC2] hover:text-[#FDAA27] transition-colors">
              Portal
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#FAF6F0] font-medium">Gearwear</span>
            {activeTab !== 'all' && (
              <>
                <span aria-hidden="true">/</span>
                <span className="text-[#FDAA27] font-medium">
                  {categoryTabs.find((s) => s.id === activeTab)?.label}
                </span>
              </>
            )}
          </div>

          <Link
            to="/accessories"
            className="inline-flex items-center gap-1.5 text-[#D6CEC2] hover:text-[#FDAA27] font-medium transition-colors w-fit"
          >
            <span>Explore Accessories</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Dark Studio Division Header with Real Transparent Glove Cutout */}
        <section className="relative overflow-hidden border border-[#28231D] bg-[radial-gradient(circle_at_78%_50%,#2E271F_0%,#181512_52%,#12100E_100%)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 p-7 sm:p-11 lg:p-14">
            {/* Editorial Copy Column */}
            <div className="lg:col-span-7 space-y-4">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#FDAA27]">
                {currentMeta.subtitle}
              </p>

              <h1 className="font-serif font-semibold text-4xl sm:text-5xl lg:text-[54px] text-[#FAF6F0] leading-[1.08]">
                {currentMeta.title}
              </h1>

              <p className="font-sans text-sm sm:text-base text-[#D6CEC2] leading-relaxed max-w-xl">
                {currentMeta.description}
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-sans text-[#9E9486]">
                {currentMeta.highlights.map((item, idx) => (
                  <React.Fragment key={item}>
                    {idx > 0 && <span aria-hidden="true">·</span>}
                    <span>{item}</span>
                  </React.Fragment>
                ))}
              </div>

              <div className="pt-3">
                <Link
                  to={categoryInquiryUrl}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#FDAA27] hover:bg-[#E5971C] text-[#12100E] text-xs font-sans font-semibold uppercase tracking-wider transition-colors whitespace-nowrap"
                >
                  <span>Inquire About {currentMeta.title}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Right Studio Cutout Showcase */}
            <div className="lg:col-span-5 flex items-center justify-center min-h-[240px] sm:min-h-[290px]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentMeta.image}
                  src={currentMeta.image}
                  alt={currentMeta.imageAlt}
                  initial={{ opacity: 0, scale: 0.96, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  className="max-h-[280px] sm:max-h-[320px] w-auto object-contain drop-shadow-[0_24px_34px_rgba(0,0,0,0.65)]"
                />
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* Scenario Navigation Tabs */}
        <div
          role="tablist"
          aria-label="Gearwear Glove Categories"
          className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none"
        >
          {categoryTabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => handleTabSelect(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-sans font-medium whitespace-nowrap shrink-0 border transition-colors duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#FDAA27] text-[#12100E] border-[#FDAA27] font-semibold'
                    : 'bg-[#181512] text-[#D6CEC2] border-[#28231D] hover:border-[#FDAA27]/60 hover:text-[#FAF6F0]'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`font-mono text-xs tabular-nums ${
                    isActive ? 'text-[#12100E]/75' : 'text-[#9E9486]'
                  }`}
                >
                  ({tab.count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Search & Feature/Color Filter Toolbar (No Size Filter) */}
        <ProductFilterSearch
          filters={filters}
          onFilterChange={handleFilterChange}
          availableFeatures={availableFeatures}
          availableColors={availableColors}
          featureLabel="All Glove Features"
          colorLabel="All Colors"
          totalResults={filteredProducts.length}
        />

        {/* Product Grid */}
        <section aria-labelledby="gearwear-catalogue-heading">
          <h2 id="gearwear-catalogue-heading" className="sr-only">
            {currentMeta.title} Catalogue
          </h2>
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="bg-[#181512] p-12 text-center border border-[#28231D] max-w-md mx-auto space-y-4 my-12 font-sans">
              <PackageSearch className="w-10 h-10 text-[#FDAA27] mx-auto" />
              <h3 className="font-serif font-semibold text-2xl text-[#FAF6F0]">
                No matching gloves
              </h3>
              <p className="text-sm text-[#9E9486]">
                Try adjusting your search or filter criteria, or view all Gearwear gloves.
              </p>
              <div className="flex justify-center gap-3 pt-2">
                <button
                  onClick={() =>
                    handleFilterChange({ searchQuery: '', selectedFeature: '', selectedColor: '' })
                  }
                  className="px-5 py-2.5 bg-[#FDAA27] text-[#12100E] text-xs font-semibold uppercase tracking-wider hover:bg-[#E5971C] transition-colors cursor-pointer"
                >
                  Reset Filters
                </button>
                <button
                  onClick={() => handleTabSelect('all')}
                  className="px-5 py-2.5 bg-[#12100E] text-[#FAF6F0] text-xs font-semibold uppercase tracking-wider border border-[#28231D] hover:border-[#FDAA27] transition-colors cursor-pointer"
                >
                  All Gloves
                </button>
              </div>
            </div>
          )}
        </section>

        {/* Direct Category Inquiry Strip */}
        <section className="mt-12 border-t border-[#28231D] pt-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#FDAA27]">
              Category Inquiry
            </p>
            <h2 className="font-serif font-semibold text-2xl sm:text-3xl text-[#FAF6F0]">
              Request custom specs or bulk orders for {currentMeta.title}
            </h2>
            <p className="font-sans text-sm text-[#9E9486]">
              Reach our product desk directly on{' '}
              <a
                href={`tel:${companyInfo.phone.replace(/\s+/g, '')}`}
                className="text-[#FAF6F0] hover:text-[#FDAA27] tabular-nums font-medium"
              >
                {companyInfo.phone}
              </a>{' '}
              or submit an inquiry pre-filled for this category.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to={categoryInquiryUrl}
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#FDAA27] hover:bg-[#E5971C] text-[#12100E] text-xs font-sans font-semibold uppercase tracking-wider transition-colors"
            >
              <span>Submit Category Inquiry</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <a
              href={categoryWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#181512] border border-[#28231D] hover:border-[#FDAA27] text-[#FAF6F0] hover:text-[#FDAA27] text-xs font-sans font-semibold uppercase tracking-wider transition-colors"
            >
              <MessageSquare className="w-4 h-4 text-[#FDAA27]" />
              <span>WhatsApp Inquiry</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};
