import React from 'react';
import { Search, RotateCcw } from 'lucide-react';
import { ProductFilterState } from '../../types/product';

interface ProductFilterSearchProps {
  filters: ProductFilterState;
  onFilterChange: (newFilters: Partial<ProductFilterState>) => void;
  availableFeatures: string[];
  availableColors: string[];
  featureLabel?: string;
  colorLabel?: string;
  totalResults: number;
}

export const ProductFilterSearch: React.FC<ProductFilterSearchProps> = ({
  filters,
  onFilterChange,
  availableFeatures,
  availableColors,
  featureLabel = 'All Types & Features',
  colorLabel = 'All Colors',
  totalResults,
}) => {
  const hasActiveFilters =
    filters.searchQuery !== '' ||
    filters.selectedFeature !== '' ||
    filters.selectedColor !== '';

  const resetFilters = () => {
    onFilterChange({
      searchQuery: '',
      selectedFeature: '',
      selectedColor: '',
      sortBy: 'featured',
    });
  };

  return (
    <div className="border-y border-[#28231D] py-4 space-y-3 font-sans text-sm">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
        {/* Search Input */}
        <div className="md:col-span-5 relative">
          <Search className="w-4 h-4 text-[#9E9486] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={filters.searchQuery}
            onChange={(e) => onFilterChange({ searchQuery: e.target.value })}
            placeholder="Search by product name, code, or material..."
            aria-label="Search products"
            className="w-full pl-10 pr-16 py-2.5 text-sm bg-[#181512] border border-[#28231D] text-[#FAF6F0] placeholder:text-[#9E9486]/70 focus:outline-none focus:border-[#FDAA27] transition-colors"
          />
          {filters.searchQuery && (
            <button
              type="button"
              onClick={() => onFilterChange({ searchQuery: '' })}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-[#FDAA27] hover:underline cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>

        {/* Product Type / Feature Filter */}
        <div className="md:col-span-3">
          <select
            value={filters.selectedFeature}
            onChange={(e) => onFilterChange({ selectedFeature: e.target.value })}
            aria-label="Filter by type or feature"
            className="w-full px-3.5 py-2.5 text-sm bg-[#181512] border border-[#28231D] text-[#FAF6F0] focus:outline-none focus:border-[#FDAA27] transition-colors cursor-pointer"
          >
            <option value="" className="bg-[#181512]">
              {featureLabel}
            </option>
            {availableFeatures.map((feature) => (
              <option key={feature} value={feature} className="bg-[#181512]">
                {feature}
              </option>
            ))}
          </select>
        </div>

        {/* Color Filter */}
        <div className="md:col-span-2">
          <select
            value={filters.selectedColor}
            onChange={(e) => onFilterChange({ selectedColor: e.target.value })}
            aria-label="Filter by color"
            className="w-full px-3.5 py-2.5 text-sm bg-[#181512] border border-[#28231D] text-[#FAF6F0] focus:outline-none focus:border-[#FDAA27] transition-colors cursor-pointer"
          >
            <option value="" className="bg-[#181512]">
              {colorLabel}
            </option>
            {availableColors.map((color) => (
              <option key={color} value={color} className="bg-[#181512]">
                {color}
              </option>
            ))}
          </select>
        </div>

        {/* Sort Order */}
        <div className="md:col-span-2">
          <select
            value={filters.sortBy}
            onChange={(e) =>
              onFilterChange({
                sortBy: e.target.value as ProductFilterState['sortBy'],
              })
            }
            aria-label="Sort products"
            className="w-full px-3.5 py-2.5 text-sm bg-[#181512] border border-[#28231D] text-[#FAF6F0] focus:outline-none focus:border-[#FDAA27] transition-colors cursor-pointer"
          >
            <option value="featured" className="bg-[#181512]">
              Featured Order
            </option>
            <option value="name-asc" className="bg-[#181512]">
              Name: A to Z
            </option>
            <option value="name-desc" className="bg-[#181512]">
              Name: Z to A
            </option>
            <option value="code" className="bg-[#181512]">
              Reference Code
            </option>
          </select>
        </div>
      </div>

      {/* Results & Reset Bar */}
      <div className="flex items-center justify-between text-xs text-[#9E9486]">
        <p className="tabular-nums">
          <span className="text-[#FAF6F0] font-semibold">{totalResults}</span>{' '}
          {totalResults === 1 ? 'item' : 'items'} in selection
        </p>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 text-xs text-[#FDAA27] hover:text-[#FAF6F0] font-medium transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset filters</span>
          </button>
        )}
      </div>
    </div>
  );
};
