"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Maximize2 } from "lucide-react";

interface ImageLightboxProps {
  src: string;
  alt: string;
  title: string;
  subtitle?: string;
  triggerClassName?: string;
  imageClassName?: string;
  sizes?: string;
  priority?: boolean;
  children?: React.ReactNode;
}

export function ImageLightbox({
  src,
  alt,
  title,
  subtitle,
  triggerClassName = "",
  imageClassName = "",
  sizes = "(max-width: 768px) 100vw, 400px",
  priority = false,
  children,
}: ImageLightboxProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div
        role="button"
        tabIndex={0}
        onClick={() => setIsOpen(true)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setIsOpen(true);
          }
        }}
        className={`group relative cursor-zoom-in focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2 ${triggerClassName}`}
        title="Klik untuk melihat dalam ukuran penuh"
      >
        {children ? (
          children
        ) : (
          <div className="relative h-full w-full overflow-hidden">
            <Image
              src={src}
              alt={alt}
              fill
              sizes={sizes}
              priority={priority}
              className={imageClassName}
            />
            {/* Hover zoom overlay */}
            <div className="absolute inset-0 flex items-center justify-center bg-ink/50 opacity-0 transition-opacity duration-150 group-hover:opacity-100">
              <div className="editorial-label flex items-center gap-1.5 bg-paper px-3 py-1.5 text-xs font-medium text-ink border border-ink">
                <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                <span>Lihat Ukuran Penuh</span>
              </div>
            </div>
          </div>
        )}
      </div>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-[95vw] w-[95vw] lg:max-w-5xl p-4 sm:p-6 bg-paper border border-ink rounded-none">
          <DialogHeader className="mb-3 flex flex-row items-start justify-between">
            <div>
              <DialogTitle className="text-lg sm:text-xl text-ink flex items-center gap-2">
                <span>{title}</span>
              </DialogTitle>
              {subtitle && (
                <DialogDescription className="text-xs sm:text-sm text-muted mt-0.5">
                  {subtitle}
                </DialogDescription>
              )}
            </div>
          </DialogHeader>

          {/* Full-size high resolution image view container */}
          {isOpen && (
            <div className="relative flex h-[70vh] max-h-[82vh] w-full items-center justify-center overflow-auto border border-rule bg-paper-2 p-2 sm:p-4">
              <Image
                src={src}
                alt={alt}
                fill
                sizes="95vw"
                className="object-contain p-2"
              />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
