import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { accessoriesProducts } from '../data/accessories';
import { ProductCard } from '../components/products/ProductCard';
import { ProductFilterSearch } from '../components/products/ProductFilterSearch';
import { ProductFilterState } from '../types/product';
import { useDocumentSEO } from '../hooks/useDocumentSEO';
import { companyInfo } from '../data/company';
import { PackageSearch, ArrowRight, ArrowUpRight, MessageSquare } from 'lucide-react';

interface SubCategoryMeta {
  title: string;
  seoTitle: string;
  subtitle: string;
  description: string;
  keywords: string;
  image: string;
  imageAlt: string;
  highlights: string[];
}

const accessoriesCategoryMeta: Record<string, SubCategoryMeta> = {
  all: {
    title: 'Accessories Collection',
    seoTitle: 'Leather Wallets, Bags, Belts & Hardware | AFANDI INTERNATIONAL',
    subtitle: 'Carry & Leather Goods Division',
    description:
      'Browse AFANDI INTERNATIONAL Accessories: full-grain leather wallets, weekender backpacks, heavy webbing belts, and machined bronze carry hardware.',
    keywords:
      'AFANDI INTERNATIONAL accessories, leather wallets manufacturer, waxed canvas backpacks, webbing belts, solid bronze carabiner, everyday carry goods',
    image: '/images/accessories/banner.jpg',
    imageAlt: 'AFANDI INTERNATIONAL Accessories — Leather Wallets, Bags & Belts',
    highlights: ['Full-Grain Leathers', 'Solid Brass Hardware', 'Lifetime Craftsmanship'],
  },
  wallets: {
    title: 'Wallets & Leather Goods',
    seoTitle: 'Full-Grain Leather Wallets & Folios | AFANDI INTERNATIONAL',
    subtitle: 'Handcrafted Leather',
    description:
      'Vegetable-tanned Italian cowhide bifold wallets and padded leather tablet folios built for daily organization and enduring natural patina.',
    keywords:
      'full-grain leather wallet, RFID bifold wallet supplier, leather document folio, AFANDI INTERNATIONAL leather goods',
    image: '/images/accessories/edc_wallet.jpg',
    imageAlt: 'AFANDI INTERNATIONAL Full-Grain Leather Wallets',
    highlights: ['Vegetable-Tanned Cowhide', 'RFID Shielded Core', 'Hand-Burnished Edges'],
  },
  bags: {
    title: 'Backpacks & Carry Bags',
    seoTitle: 'Canvas Backpacks & Commuter Bags | AFANDI INTERNATIONAL',
    subtitle: 'Weekender & Commuter Bags',
    description:
      'Structured commuter daypacks and waxed canvas leather weekender backpacks engineered by AFANDI INTERNATIONAL for weather protection and utility.',
    keywords:
      'waxed canvas weekender backpack, everyday transit daypack, custom carry bags manufacturer, AFANDI INTERNATIONAL',
    image: '/images/accessories/backpack.jpg',
    imageAlt: 'AFANDI INTERNATIONAL Carry Backpacks & Travel Bags',
    highlights: ['Weather-Resistant Canvas', 'YKK® Zippers', 'Ergonomic Harness'],
  },
  belts: {
    title: 'Belts & Heavy Webbing',
    seoTitle: 'Woven Webbing & Heavy Duty Belts | AFANDI INTERNATIONAL',
    subtitle: 'Utility Belts',
    description:
      'High-tensile woven webbing belts and dual-layer riggers belts paired with solid bronze or forged quick-release buckles for workwear durability.',
    keywords:
      'woven webbing belt, tactical riggers belt manufacturer, bronze buckle belt, AFANDI INTERNATIONAL',
    image: '/images/accessories/belts_header.jpg',
    imageAlt: 'AFANDI INTERNATIONAL Belts & Heavy Webbing',
    highlights: ['Forged Quick-Release Buckle', 'High-Tensile Webbing', 'Box-Stitched Seams'],
  },
  hardware: {
    title: 'Bronze Hardware & Clips',
    seoTitle: 'Solid Bronze Carabiners & Key Hooks | AFANDI INTERNATIONAL',
    subtitle: 'Solid Brass & Bronze',
    description:
      'Precision-machined marine bronze and solid brass key clips, spring carabiners, and bridle leather belt loops crafted for everyday carry.',
    keywords:
      'solid bronze carabiner, brass key hook manufacturer, EDC bronze hardware, AFANDI INTERNATIONAL',
    image: '/images/accessories/hardware_header.jpg',
    imageAlt: 'AFANDI INTERNATIONAL Solid Bronze Carry Hardware',
    highlights: ['Solid Marine Bronze', 'Natural Aging Patina', 'Stainless Steel Gates'],
  },
};

export const AccessoriesPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const subParam = searchParams.get('sub') || 'all';
  const [activeSubCategory, setActiveSubCategory] = useState<string>(subParam);

  const currentMeta = accessoriesCategoryMeta[activeSubCategory] || accessoriesCategoryMeta.all;

  const visibleCollectionProducts = useMemo(() => {
    return activeSubCategory === 'all'
      ? accessoriesProducts
      : accessoriesProducts.filter((p) => p.subCategory === activeSubCategory);
  }, [activeSubCategory]);

  useDocumentSEO({
    title: currentMeta.seoTitle,
    description: currentMeta.description,
    keywords: currentMeta.keywords,
    canonicalPath: '/accessories',
    image: currentMeta.image,
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: `${currentMeta.title} — AFANDI INTERNATIONAL`,
        description: currentMeta.description,
        url: 'https://afandi-int.com/accessories',
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: visibleCollectionProducts.length,
          itemListElement: visibleCollectionProducts.map((p, index) => ({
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
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Accessories',
            item: 'https://afandi-int.com/accessories',
          },
        ],
      },
    ],
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeSubCategory]);

  useEffect(() => {
    setActiveSubCategory(searchParams.get('sub') || 'all');
  }, [searchParams]);

  useEffect(() => {
    Object.values(accessoriesCategoryMeta).forEach((meta) => {
      const img = new Image();
      img.src = meta.image;
    });
  }, []);

  const [filters, setFilters] = useState<ProductFilterState>({
    searchQuery: '',
    category: 'accessories',
    selectedFeature: '',
    selectedColor: '',
    sortBy: 'featured',
  });

  const [page, setPage] = useState(1);
  const itemsPerPage = 8;

  const handleSubCategorySelect = (sub: string) => {
    setActiveSubCategory(sub);
    setFilters((prev) => ({ ...prev, selectedFeature: '', selectedColor: '' }));
    setPage(1);
    if (sub === 'all') {
      searchParams.delete('sub');
      setSearchParams(searchParams);
    } else {
      setSearchParams({ sub });
    }
  };

  const subCategories = [
    { id: 'all', label: 'All Accessories', count: accessoriesProducts.length },
    {
      id: 'wallets',
      label: 'Wallets & Pouches',
      count: accessoriesProducts.filter((p) => p.subCategory === 'wallets').length,
    },
    {
      id: 'bags',
      label: 'Bags & Backpacks',
      count: accessoriesProducts.filter((p) => p.subCategory === 'bags').length,
    },
    {
      id: 'belts',
      label: 'Belts & Webbing',
      count: accessoriesProducts.filter((p) => p.subCategory === 'belts').length,
    },
    {
      id: 'hardware',
      label: 'Hardware & Clips',
      count: accessoriesProducts.filter((p) => p.subCategory === 'hardware').length,
    },
  ];

  const availableFeatures = useMemo(() => {
    const featureSet = new Set<string>();
    const source =
      activeSubCategory === 'all'
        ? accessoriesProducts
        : accessoriesProducts.filter((p) => p.subCategory === activeSubCategory);
    source.forEach((p) => (p.filterTags || []).forEach((tag) => featureSet.add(tag)));
    return Array.from(featureSet);
  }, [activeSubCategory]);

  const availableColors = useMemo(() => {
    const colorSet = new Set<string>();
    const source =
      activeSubCategory === 'all'
        ? accessoriesProducts
        : accessoriesProducts.filter((p) => p.subCategory === activeSubCategory);
    source.forEach((p) => p.colors.forEach((c) => colorSet.add(c)));
    return Array.from(colorSet);
  }, [activeSubCategory]);

  const filteredProducts = useMemo(() => {
    return accessoriesProducts
      .filter((p) => {
        if (activeSubCategory !== 'all' && p.subCategory !== activeSubCategory) return false;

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
  }, [filters, activeSubCategory]);

  const paginatedProducts = useMemo(() => {
    return filteredProducts.slice(0, page * itemsPerPage);
  }, [filteredProducts, page]);

  const handleFilterChange = (newFilters: Partial<ProductFilterState>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
    setPage(1);
  };

  const categoryQueryKey = activeSubCategory === 'all' ? 'accessories' : activeSubCategory;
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
            <span className="text-[#FAF6F0] font-medium">Accessories</span>
            {activeSubCategory !== 'all' && (
              <>
                <span aria-hidden="true">/</span>
                <span className="text-[#FDAA27] font-medium">
                  {subCategories.find((s) => s.id === activeSubCategory)?.label}
                </span>
              </>
            )}
          </div>

          <Link
            to="/gearwear"
            className="inline-flex items-center gap-1.5 text-[#D6CEC2] hover:text-[#FDAA27] font-medium transition-colors w-fit"
          >
            <span>Explore Gearwear</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Division Header with Dynamic Subcategory Product Image */}
        <section className="relative overflow-hidden border border-[#28231D] min-h-[300px] sm:min-h-[350px] flex items-end bg-[#181512]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentMeta.image}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 z-0"
            >
              <img
                src={currentMeta.image}
                alt={currentMeta.imageAlt}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="w-full h-full object-cover object-center opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#12100E] via-[#12100E]/82 to-[#12100E]/25" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#12100E]/90 via-transparent to-[#12100E]/30" />
            </motion.div>
          </AnimatePresence>

          <div className="relative z-10 w-full p-7 sm:p-11 lg:p-14 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-4">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#FDAA27]">
                {currentMeta.subtitle}
              </p>

              <h1 className="font-serif font-semibold text-4xl sm:text-5xl lg:text-[54px] text-[#FAF6F0] leading-[1.08]">
                {currentMeta.title}
              </h1>

              <p className="font-sans text-sm sm:text-base text-[#D6CEC2] leading-relaxed max-w-xl">
                {currentMeta.description}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-sans text-[#9E9486]">
                {currentMeta.highlights.map((item, idx) => (
                  <React.Fragment key={item}>
                    {idx > 0 && <span aria-hidden="true">·</span>}
                    <span>{item}</span>
                  </React.Fragment>
                ))}
              </div>
            </div>

            <div className="shrink-0">
              <Link
                to={categoryInquiryUrl}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#FDAA27] hover:bg-[#E5971C] text-[#12100E] text-xs font-sans font-semibold uppercase tracking-wider transition-colors whitespace-nowrap"
              >
                <span>Inquire About {currentMeta.title}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* Subcategory Navigation Strip */}
        <div
          role="tablist"
          aria-label="Accessories Categories"
          className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none"
        >
          {subCategories.map((sub) => {
            const isActive = activeSubCategory === sub.id;
            return (
              <button
                key={sub.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSubCategorySelect(sub.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-sans font-medium whitespace-nowrap shrink-0 border transition-colors duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#FDAA27] text-[#12100E] border-[#FDAA27] font-semibold'
                    : 'bg-[#181512] text-[#D6CEC2] border-[#28231D] hover:border-[#FDAA27]/60 hover:text-[#FAF6F0]'
                }`}
              >
                <span>{sub.label}</span>
                <span
                  className={`font-mono text-xs tabular-nums ${
                    isActive ? 'text-[#12100E]/75' : 'text-[#9E9486]'
                  }`}
                >
                  ({sub.count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Search & Filter Toolbar */}
        <ProductFilterSearch
          filters={filters}
          onFilterChange={handleFilterChange}
          availableFeatures={availableFeatures}
          availableColors={availableColors}
          featureLabel="All Types & Features"
          colorLabel="All Finishes"
          totalResults={filteredProducts.length}
        />

        {/* Product Grid */}
        <section aria-labelledby="accessories-catalogue-heading">
          <h2 id="accessories-catalogue-heading" className="sr-only">
            {currentMeta.title} Catalogue
          </h2>
          {paginatedProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {paginatedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
          <div className="bg-[#181512] p-12 text-center border border-[#28231D] max-w-md mx-auto space-y-4 my-12 font-sans">
            <PackageSearch className="w-10 h-10 text-[#FDAA27] mx-auto" />
            <h3 className="font-serif font-semibold text-2xl text-[#FAF6F0]">
              No matching products
            </h3>
            <p className="text-sm text-[#9E9486]">
              Try adjusting your active search or filter criteria, or view the full division catalogue.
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
                onClick={() => handleSubCategorySelect('all')}
                className="px-5 py-2.5 bg-[#12100E] text-[#FAF6F0] text-xs font-semibold uppercase tracking-wider border border-[#28231D] hover:border-[#FDAA27] transition-colors cursor-pointer"
              >
                All Accessories
              </button>
            </div>
          </div>
        )}
        </section>

        {/* Load More Pagination */}
        {filteredProducts.length > paginatedProducts.length && (
          <div className="pt-6 text-center">
            <button
              onClick={() => setPage((p) => p + 1)}
              className="px-7 py-3 bg-[#181512] border border-[#28231D] hover:border-[#FDAA27] text-[#FAF6F0] text-xs font-sans font-semibold uppercase tracking-wider transition-colors cursor-pointer tabular-nums"
            >
              Load More ({filteredProducts.length - paginatedProducts.length} remaining)
            </button>
          </div>
        )}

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
