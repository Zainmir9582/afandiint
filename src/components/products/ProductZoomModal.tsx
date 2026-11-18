import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  X,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Maximize,
  Minimize,
  Move,
} from 'lucide-react';

interface ProductZoomModalProps {
  isOpen: boolean;
  onClose: () => void;
  images: string[];
  activeImageIndex: number;
  onSelectImage: (index: number) => void;
  productName: string;
  productCode: string;
}

export const ProductZoomModal: React.FC<ProductZoomModalProps> = ({
  isOpen,
  onClose,
  images,
  activeImageIndex,
  onSelectImage,
  productName,
  productCode,
}) => {
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [isFullscreen, setIsFullscreen] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  const resetZoom = useCallback(() => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
  }, []);

  useEffect(() => {
    if (isOpen) {
      resetZoom();
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, resetZoom]);

  useEffect(() => {
    resetZoom();
  }, [activeImageIndex, resetZoom]);

  const handleZoomIn = () => {
    setScale((prev) => Math.min(prev + 0.5, 4));
  };

  const handleZoomOut = () => {
    setScale((prev) => {
      const next = Math.max(prev - 0.5, 1);
      if (next === 1) setPosition({ x: 0, y: 0 });
      return next;
    });
  };

  const handleDoubleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (scale > 1) {
      resetZoom();
    } else {
      setScale(2.5);
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const offsetX = (e.clientX - rect.left - rect.width / 2) * 0.8;
        const offsetY = (e.clientY - rect.top - rect.height / 2) * 0.8;
        setPosition({ x: -offsetX, y: -offsetY });
      }
    }
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    const delta = e.deltaY * -0.002;
    setScale((prev) => {
      const next = Math.min(Math.max(prev + delta, 1), 4);
      if (next === 1) setPosition({ x: 0, y: 0 });
      return next;
    });
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (scale <= 1) return;
    setIsDragging(true);
    setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || scale <= 1) return;
    setPosition({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        onSelectImage((activeImageIndex - 1 + images.length) % images.length);
      } else if (e.key === 'ArrowRight') {
        onSelectImage((activeImageIndex + 1) % images.length);
      } else if (e.key === '+' || e.key === '=') {
        handleZoomIn();
      } else if (e.key === '-') {
        handleZoomOut();
      } else if (e.key === '0') {
        resetZoom();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeImageIndex, images.length, onClose, onSelectImage, resetZoom]);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      modalRef.current?.requestFullscreen?.();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen?.();
      setIsFullscreen(false);
    }
  };

  if (!isOpen) return null;

  const currentImage = images[activeImageIndex] || images[0];

  return (
    <div
      ref={modalRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${productName} inspection view`}
      className="fixed inset-0 z-50 bg-[#0D0B09]/98 flex flex-col justify-between text-[#FAF6F0] select-none"
    >
      {/* Top Bar */}
      <header className="px-4 sm:px-8 py-3.5 border-b border-[#28231D] bg-[#12100E] flex items-center justify-between gap-4 z-20">
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-serif font-semibold text-lg sm:text-xl text-[#FAF6F0] truncate">
            {productName}
          </span>
          <span className="hidden sm:inline text-xs font-mono text-[#9E9486] tabular-nums shrink-0">
            · {productCode}
          </span>
          <span className="text-xs font-mono text-[#9E9486] tabular-nums shrink-0">
            ({activeImageIndex + 1}/{images.length})
          </span>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handleZoomOut}
            disabled={scale <= 1}
            title="Zoom Out (-)"
            aria-label="Zoom Out"
            className="p-2 bg-[#181512] hover:bg-[#221E19] disabled:opacity-40 border border-[#28231D] text-[#FAF6F0] hover:text-[#FDAA27] transition-colors cursor-pointer"
          >
            <ZoomOut className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={resetZoom}
            title="Reset Zoom (0)"
            className="px-3 py-2 bg-[#181512] hover:bg-[#221E19] border border-[#28231D] text-[#FDAA27] font-mono text-xs font-medium tabular-nums transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{Math.round(scale * 100)}%</span>
          </button>

          <button
            type="button"
            onClick={handleZoomIn}
            disabled={scale >= 4}
            title="Zoom In (+)"
            aria-label="Zoom In"
            className="p-2 bg-[#181512] hover:bg-[#221E19] disabled:opacity-40 border border-[#28231D] text-[#FAF6F0] hover:text-[#FDAA27] transition-colors cursor-pointer"
          >
            <ZoomIn className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            title="Toggle Fullscreen"
            aria-label="Toggle Fullscreen"
            className="hidden sm:flex p-2 bg-[#181512] hover:bg-[#221E19] border border-[#28231D] text-[#FAF6F0] hover:text-[#FDAA27] transition-colors items-center cursor-pointer"
          >
            {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={onClose}
            title="Close (Esc)"
            className="px-3.5 py-2 bg-[#FDAA27] hover:bg-[#E5971C] text-[#12100E] font-sans font-semibold text-xs tracking-wider uppercase transition-colors flex items-center gap-1.5 cursor-pointer ml-1.5"
          >
            <X className="w-4 h-4" />
            <span className="hidden sm:inline">Close</span>
          </button>
        </div>
      </header>

      {/* Main Interactive Zoom Stage */}
      <div
        ref={containerRef}
        onWheel={handleWheel}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onDoubleClick={handleDoubleClick}
        className={`relative flex-1 w-full overflow-hidden flex items-center justify-center ${
          scale > 1 ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-zoom-in'
        }`}
      >
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectImage((activeImageIndex - 1 + images.length) % images.length);
              }}
              title="Previous Photo"
              aria-label="Previous Photo"
              className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-3 bg-[#12100E]/90 hover:bg-[#FDAA27] border border-[#28231D] text-[#FAF6F0] hover:text-[#12100E] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectImage((activeImageIndex + 1) % images.length);
              }}
              title="Next Photo"
              aria-label="Next Photo"
              className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-3 bg-[#12100E]/90 hover:bg-[#FDAA27] border border-[#28231D] text-[#FAF6F0] hover:text-[#12100E] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}

        <div
          style={{
            transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
            transition: isDragging ? 'none' : 'transform 0.15s ease-out',
            transformOrigin: 'center center',
          }}
          className="max-w-[90vw] max-h-[75vh] flex items-center justify-center pointer-events-none"
        >
          <img
            src={currentImage}
            alt={productName}
            loading="eager"
            decoding="async"
            draggable={false}
            className="w-auto h-auto max-w-full max-h-[75vh] object-contain"
          />
        </div>

        {/* Quiet Inspection Instruction Line */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 pointer-events-none bg-[#12100E]/90 px-3.5 py-1.5 border border-[#28231D] text-[11px] font-sans text-[#9E9486] flex items-center gap-2 whitespace-nowrap">
          <Move className="w-3.5 h-3.5 text-[#FDAA27]" />
          <span>Scroll or double-click to zoom · Drag to pan material details</span>
        </div>
      </div>

      {/* Bottom Thumbnail Strip */}
      {images.length > 1 && (
        <footer className="px-4 py-3 border-t border-[#28231D] bg-[#12100E] flex items-center justify-center gap-2.5 overflow-x-auto z-20">
          {images.map((img, idx) => (
            <button
              type="button"
              key={idx}
              onClick={() => onSelectImage(idx)}
              className={`relative w-16 h-12 sm:w-20 sm:h-14 overflow-hidden border transition-all shrink-0 cursor-pointer ${
                activeImageIndex === idx
                  ? 'border-[#FDAA27] opacity-100'
                  : 'border-[#28231D] opacity-55 hover:opacity-95'
              }`}
            >
              <img
                src={img}
                alt={`Thumbnail ${idx + 1}`}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </footer>
      )}
    </div>
  );
};
