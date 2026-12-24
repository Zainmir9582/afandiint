import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { gearwearProducts } from '../data/gearwear';
import { accessoriesProducts } from '../data/accessories';
import { Product } from '../types/product';
import { ImageFallback } from '../components/ui/ImageFallback';
import { ProductZoomModal } from '../components/products/ProductZoomModal';
import { ProductInquiryModal } from '../components/products/ProductInquiryModal';
import { ProductCard } from '../components/products/ProductCard';
import { useDocumentSEO } from '../hooks/useDocumentSEO';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Check,
  FileText,
  ZoomIn,
} from 'lucide-react';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const allProducts: Product[] = [...gearwearProducts, ...accessoriesProducts];
  const product = allProducts.find((p) => p.slug === slug);

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isZoomModalOpen, setIsZoomModalOpen] = useState(false);
  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);

  const relatedProducts = product
    ? [
        ...allProducts.filter(
          (p) => p.id !== product.id && p.subCategory === product.subCategory
        ),
        ...allProducts.filter(
          (p) =>
            p.id !== product.id &&
            p.category === product.category &&
            p.subCategory !== product.subCategory
        ),
      ].slice(0, 4)
    : [];

  const toAbsoluteUrl = (path: string) =>
    path.startsWith('http') ? path : `https://afandi-int.com${path.startsWith('/') ? path : `/${path}`}`;

  useDocumentSEO({
    title: product ? `${product.name} | AFANDI INTERNATIONAL` : 'Product Specifications | AFANDI INTERNATIONAL',
    description: product
      ? `${product.shortDescription} Crafted with ${product.material} (${product.productCode}). Manufactured by AFANDI INTERNATIONAL.`
      : 'AFANDI INTERNATIONAL product specifications and craftsmanship catalog.',
    keywords: product
      ? `${product.name}, ${product.subCategoryTitle || product.category}, ${product.productCode}, AFANDI INTERNATIONAL, custom manufacturing`
      : 'AFANDI INTERNATIONAL, product specifications',
    canonicalPath: product ? `/products/${product.slug}` : '',
    image: product?.coverImage,
    type: 'product',
    noIndex: !product,
    schema: product
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'Product',
            name: product.name,
            image: (product.gallery && product.gallery.length > 0
              ? product.gallery
              : [product.coverImage]
            ).map(toAbsoluteUrl),
            description: product.longDescription,
            sku: product.productCode,
            url: `https://afandi-int.com/products/${product.slug}`,
            brand: {
              '@type': 'Brand',
              name: 'AFANDI INTERNATIONAL',
            },
            material: product.material,
            category: product.subCategoryTitle || product.category,
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Portal',
                item: 'https://afandi-int.com/',
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: product.category === 'gearwear' ? 'Gearwear' : 'Accessories',
                item: `https://afandi-int.com/${product.category}`,
              },
              {
                '@type': 'ListItem',
                position: 3,
                name: product.name,
                item: `https://afandi-int.com/products/${product.slug}`,
              },
            ],
          },
        ]
      : undefined,
  });

  useEffect(() => {
    if (product) {
      window.scrollTo(0, 0);
      setActiveImageIndex(0);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="pt-32 pb-20 min-h-screen bg-[#12100E] flex items-center justify-center text-center px-4 font-sans text-[#FAF6F0]">
        <div className="bg-[#181512] p-10 border border-[#28231D] max-w-md space-y-4">
          <h2 className="font-serif font-semibold text-3xl text-[#FAF6F0]">Product Not Found</h2>
          <p className="text-sm text-[#9E9486]">
            The requested product specification could not be located in the AFANDI INTERNATIONAL catalogue.
          </p>
          <Link
            to="/gearwear"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#FDAA27] text-[#12100E] text-xs font-semibold uppercase tracking-wider hover:bg-[#E5971C] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Collection</span>
          </Link>
        </div>
      </div>
    );
  }

  const galleryImages =
    product.gallery && product.gallery.length > 0 ? product.gallery : [product.coverImage];

  useEffect(() => {
    galleryImages.forEach((imgUrl) => {
      const img = new Image();
      img.src = imgUrl;
    });
  }, [galleryImages]);

  const handleNextImage = () => {
    setActiveImageIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const handlePrevImage = () => {
    setActiveImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  return (
    <div className="pt-24 sm:pt-28 pb-20 min-h-screen bg-[#12100E] text-[#FAF6F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Clean Breadcrumb Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-sans text-xs text-[#9E9486] border-b border-[#28231D] pb-4">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 font-medium text-[#D6CEC2] hover:text-[#FDAA27] transition-colors cursor-pointer w-fit"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to collection</span>
          </button>

          <nav aria-label="Breadcrumb" className="flex items-center gap-2 flex-wrap">
            <Link to="/" className="hover:text-[#FDAA27] transition-colors">
              Portal
            </Link>
            <span aria-hidden="true">/</span>
            <Link to={`/${product.category}`} className="hover:text-[#FDAA27] capitalize transition-colors">
              {product.category}
            </Link>
            {product.subCategory && (
              <>
                <span aria-hidden="true">/</span>
                <Link
                  to={`/${product.category}?sub=${product.subCategory}`}
                  className="hover:text-[#FDAA27] transition-colors"
                >
                  {product.subCategoryTitle || product.subCategory}
                </Link>
              </>
            )}
            <span aria-hidden="true">/</span>
            <span className="text-[#FAF6F0] font-medium truncate max-w-[180px] sm:max-w-xs">
              {product.name}
            </span>
          </nav>
        </div>

        {/* Editorial 2-Column Specification Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Sticky Gallery */}
          <div className="lg:col-span-6 lg:sticky lg:top-28 space-y-4">
            <div
              onClick={() => setIsZoomModalOpen(true)}
              className={`relative overflow-hidden aspect-4/3 border border-[#28231D] group cursor-zoom-in ${
                product.imageContain
                  ? 'bg-[radial-gradient(circle_at_center,#2B251E_0%,#181512_65%,#12100E_100%)]'
                  : 'bg-[#0E0C0A]'
              }`}
              title="Click for full screen zoom inspection"
            >
              <ImageFallback
                src={galleryImages[activeImageIndex]}
                alt={`${product.name} (${product.productCode}) — ${product.subCategoryTitle || product.category} view ${activeImageIndex + 1}`}
                aspectRatio="aspect-4/3"
                objectFit={product.imageContain ? 'contain' : 'cover'}
                containerBg={product.imageContain ? 'bg-transparent' : 'bg-[#181512]'}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className={`w-full h-full group-hover:scale-[1.03] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  product.imageContain ? 'p-4 sm:p-6 drop-shadow-[0_18px_28px_rgba(0,0,0,0.6)]' : ''
                }`}
              />

              {/* Gallery Slider Arrows */}
              {galleryImages.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePrevImage();
                    }}
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 bg-[#12100E]/85 hover:bg-[#FDAA27] border border-[#28231D] text-[#FAF6F0] hover:text-[#12100E] transition-colors focus:outline-none cursor-pointer z-10"
                    aria-label="Previous Image"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleNextImage();
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 bg-[#12100E]/85 hover:bg-[#FDAA27] border border-[#28231D] text-[#FAF6F0] hover:text-[#12100E] transition-colors focus:outline-none cursor-pointer z-10"
                    aria-label="Next Image"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </>
              )}

              {/* Functional Zoom Trigger */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsZoomModalOpen(true);
                }}
                className="absolute bottom-3.5 right-3.5 z-10 font-sans text-xs font-semibold tracking-wider uppercase text-[#12100E] bg-[#FDAA27] hover:bg-[#E5971C] px-3.5 py-2 flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <ZoomIn className="w-3.5 h-3.5" />
                <span>Full Zoom Inspect</span>
              </button>
            </div>

            {/* Thumbnail Strip */}
            {galleryImages.length > 1 && (
              <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
                {galleryImages.map((img, idx) => (
                  <button
                    type="button"
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-20 h-15 overflow-hidden border transition-all shrink-0 cursor-pointer ${
                      activeImageIndex === idx
                        ? 'border-[#FDAA27] opacity-100'
                        : 'border-[#28231D] opacity-60 hover:opacity-95'
                    }`}
                  >
                    <ImageFallback
                      src={img}
                      alt={`${product.name} thumbnail ${idx + 1}`}
                      aspectRatio="aspect-4/3"
                      objectFit={product.imageContain ? 'contain' : 'cover'}
                      containerBg={
                        product.imageContain
                          ? 'bg-[radial-gradient(circle_at_center,#2B251E_0%,#181512_80%,#12100E_100%)]'
                          : 'bg-[#181512]'
                      }
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Quiet Craftsmanship Note */}
            <p className="pt-3 border-t border-[#28231D] font-sans text-xs text-[#9E9486] leading-relaxed">
              Produced in certified AFANDI INTERNATIONAL facilities under multi-point material, hardware, and seam quality inspection.
            </p>
          </div>

          {/* Right Column: Structured Specification Dossier */}
          <div className="lg:col-span-6 space-y-8">
            {/* Title & Unboxed Metadata */}
            <div className="space-y-3 pb-6 border-b border-[#28231D]">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-sans text-[#9E9486]">
                <span className="capitalize text-[#FDAA27] font-medium">{product.category}</span>
                {product.subCategoryTitle && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{product.subCategoryTitle}</span>
                  </>
                )}
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums text-[#D6CEC2]">{product.productCode}</span>
              </div>

              <h1 className="font-serif font-semibold text-3xl sm:text-4xl lg:text-[44px] text-[#FAF6F0] leading-[1.1]">
                {product.name}
              </h1>

              <p className="font-sans text-sm text-[#9E9486]">
                Primary Material: <span className="text-[#FAF6F0] font-medium">{product.material}</span>
              </p>
            </div>

            {/* Product Overview */}
            <div className="space-y-2.5 font-sans">
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9E9486]">
                Overview
              </h2>
              <p className="text-sm sm:text-base text-[#D6CEC2] leading-relaxed max-w-[65ch]">
                {product.longDescription}
              </p>
            </div>

            {/* Key Craftsmanship Features */}
            <div className="space-y-3 font-sans">
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9E9486]">
                Construction &amp; Features
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
                {product.features.map((feat, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 py-2 border-b border-[#28231D]/70"
                  >
                    <Check className="w-4 h-4 text-[#FDAA27] shrink-0 mt-0.5" />
                    <span className="text-[#D6CEC2] leading-snug">{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Color Finishes (Size option removed per catalog specification) */}
            {product.colors.length > 0 && (
              <div className="space-y-2.5 font-sans">
                <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9E9486]">
                  Color Finishes
                </h2>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((clr) => (
                    <span
                      key={clr}
                      className="px-3 py-1.5 text-xs font-sans bg-[#181512] text-[#D6CEC2] border border-[#28231D]"
                    >
                      {clr}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Technical Specification Table */}
            {product.specifications && (
              <div className="space-y-3 font-sans">
                <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9E9486]">
                  Technical Specifications
                </h2>
                <dl className="border-y border-[#28231D] divide-y divide-[#28231D] text-sm">
                  {Object.entries(product.specifications).map(([key, val]) => (
                    <div key={key} className="py-2.5 flex items-baseline justify-between gap-4">
                      <dt className="text-[#9E9486]">{key}</dt>
                      <dd className="text-[#FAF6F0] font-medium text-right tabular-nums">{val}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {/* Additional Notes */}
            {product.additionalNotes && (
              <p className="font-sans text-xs sm:text-sm text-[#9E9486] italic">
                Note: {product.additionalNotes}
              </p>
            )}

            {/* Contiguous Product Information Actions */}
            <div className="pt-4 border-t border-[#28231D] flex flex-col sm:flex-row items-stretch gap-3 font-sans">
              <button
                type="button"
                onClick={() => setIsInfoModalOpen(true)}
                className="flex-1 inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#12100E] bg-[#FDAA27] hover:bg-[#E5971C] transition-colors cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>Product Information Form</span>
              </button>

              <button
                type="button"
                onClick={() => navigate(-1)}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#FAF6F0] bg-[#181512] hover:border-[#FDAA27] border border-[#28231D] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Collection</span>
              </button>
            </div>
          </div>
        </div>

        {/* Related Products Internal Linking */}
        {relatedProducts.length > 0 && (
          <section
            aria-labelledby="related-products-heading"
            className="pt-12 mt-12 border-t border-[#28231D] space-y-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1">
                <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#FDAA27]">
                  Related Specifications
                </p>
                <h2
                  id="related-products-heading"
                  className="font-serif font-semibold text-2xl sm:text-3xl text-[#FAF6F0]"
                >
                  More from AFANDI INTERNATIONAL {product.category === 'gearwear' ? 'Gearwear' : 'Accessories'}
                </h2>
              </div>

              <Link
                to={`/${product.category}`}
                className="inline-flex items-center gap-1.5 text-xs font-sans font-semibold uppercase tracking-wider text-[#D6CEC2] hover:text-[#FDAA27] transition-colors w-fit"
              >
                <span>View Full {product.category === 'gearwear' ? 'Gearwear' : 'Accessories'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Full Screen Interactive Zoom Modal */}
      <ProductZoomModal
        isOpen={isZoomModalOpen}
        onClose={() => setIsZoomModalOpen(false)}
        images={galleryImages}
        activeImageIndex={activeImageIndex}
        onSelectImage={setActiveImageIndex}
        productName={product.name}
        productCode={product.productCode}
      />

      {/* Simple Product Information & Direct WhatsApp / Email Modal */}
      <ProductInquiryModal
        isOpen={isInfoModalOpen}
        onClose={() => setIsInfoModalOpen(false)}
        product={product}
      />
    </div>
  );
};
