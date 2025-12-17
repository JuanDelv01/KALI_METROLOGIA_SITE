"use client";

import { ModalPortal } from "./ModalPortal";
import Image from "next/image";
import { GalleryItem } from "../data/gallery";
import { useEffect } from "react";

export function ImageModal({
  item,
  onClose,
}: {
  item: GalleryItem | null;
  onClose: () => void;
}) {
  if (!item) return null;

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  return (
    <ModalPortal>
      <div
        className="
          fixed inset-0 z-[9999]
          bg-black/70 backdrop-blur-md
          flex items-center justify-center
          p-4 md:p-6
          animate-fadeIn
        "
        onClick={onClose}
        aria-modal="true"
        role="dialog"
        aria-label="Visualização da imagem selecionada"
      >
        <div
          className="
            relative
            flex flex-col md:flex-row
            max-w-4xl w-full
            bg-white/10 backdrop-blur-xl
            rounded-2xl
            p-5 md:p-8
            gap-6
            border border-white/20 shadow-2xl
            animate-scaleIn
          "
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-center w-full md:w-1/2">
            <Image
              src={item.image}
              alt={item.title}
              width={700}
              height={600}
              className="
                rounded-xl object-contain 
                max-h-[45vh] sm:max-h-[55vh] md:max-h-[65vh]
              "
              priority
            />
          </div>

          <div className="flex flex-col justify-center md:w-1/2">
            <h3 className="text-2xl font-semibold text-white mb-3">
              {item.title}
            </h3>

            <p className="text-zinc-200 text-sm md:text-base leading-relaxed">
              {item.description}
            </p>
          </div>

          <button
            onClick={onClose}
            className="
              absolute top-4 right-4
              text-white text-2xl font-bold
              hover:text-blue-300 transition
              focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-transparent
            "
            aria-label="Fechar modal"
          >
            ✕
          </button>
        </div>
      </div>
    </ModalPortal>
  );
}