import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../../types/product';
import { ImageFallback } from '../ui/ImageFallback';
import { ArrowUpRight } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <Link
      to={`/products/${product.slug}`}
      className="group flex flex-col h-full bg-[#181512] border border-[#28231D] hover:border-[#FDAA27]/70 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FDAA27]"
    >
      {/* Product Photography Stage */}
      <div
        className={`relative overflow-hidden aspect-4/3 border-b border-[#28231D] ${
          product.imageContain
            ? 'bg-[radial-gradient(circle_at_center,#2B251E_0%,#181512_65%,#12100E_100%)]'
            : 'bg-[#0E0C0A]'
        }`}
      >
        <ImageFallback
          src={product.coverImage}
          alt={`${product.name} — ${product.subCategoryTitle || product.category} (${product.productCode})`}
          aspectRatio="aspect-4/3"
          objectFit={product.imageContain ? 'contain' : 'cover'}
          containerBg={product.imageContain ? 'bg-transparent' : 'bg-[#181512]'}
          loading="lazy"
          decoding="async"
          className={`w-full h-full group-hover:scale-[1.04] transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            product.imageContain ? 'p-3 opacity-100 drop-shadow-[0_14px_22px_rgba(0,0,0,0.55)]' : 'opacity-90 group-hover:opacity-100'
          }`}
        />
      </div>

      {/* Editorial Product Typography */}
      <div className="p-5 flex flex-col flex-grow justify-between gap-5">
        <div className="space-y-2">
          {/* Unboxed Metadata Kicker */}
          <div className="flex items-center justify-between gap-2 text-xs text-[#9E9486] font-sans">
            <span className="truncate">{product.subCategoryTitle || product.category}</span>
            <span className="font-mono tabular-nums text-[11px] shrink-0 text-[#D6CEC2]">
              {product.productCode}
            </span>
          </div>

          <h3 className="font-serif font-semibold text-xl sm:text-[22px] text-[#FAF6F0] group-hover:text-[#FDAA27] transition-colors duration-200 leading-snug">
            {product.name}
          </h3>

          <p className="font-sans text-sm text-[#9E9486] leading-relaxed line-clamp-2">
            {product.shortDescription}
          </p>
        </div>

        <div className="pt-3.5 border-t border-[#28231D] flex items-center justify-between text-xs font-sans font-semibold tracking-wider uppercase text-[#D6CEC2] group-hover:text-[#FDAA27] transition-colors duration-200">
          <span>View Specifications</span>
          <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </Link>
  );
};
