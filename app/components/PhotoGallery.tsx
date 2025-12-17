"use client";

import { useState } from "react";
import Image from "next/image";
import { galleryItems, GalleryItem } from "../data/gallery";
import { ImageModal } from "./ImageModal";
import { Search } from "lucide-react";

export function PhotoGallery() {
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  return (
    <section
      className="
        w-full py-20 px-6 
        bg-gradient-to-b from-blue-500/10 to-blue-800/20 
        backdrop-blur-sm
      "
      aria-label="Galeria de equipamentos de precisão"
    >
      <div className="max-w-6xl mx-auto">
        <h2
          className="
            text-3xl md:text-4xl font-bold mb-10 
            text-black leading-tight
          "
        >
          Equipamentos e Instrumentos de Precisão
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setSelected(item)}
              className="
                group rounded-2xl overflow-hidden relative
                shadow-xl shadow-blue-900/20
                border border-blue-300/10 
                bg-blue-900/10 backdrop-blur-md 
                focus:outline-none focus:ring-2 focus:ring-blue-500 
                transition
              "
              aria-label={`Ver detalhes da imagem: ${item.title}`}
            >
              
              <div className="relative w-full aspect-[4/3] bg-gray-50/10"> 
                  <Image
                    src={item.image}
                    alt={item.title}
                    
                    fill 
                    loading="lazy"
                    className="
                      object-contain w-full h-full 
                      p-2 
                      group-hover:scale-[1.05] transition duration-500
                    "
                  />
              </div>

              <div
                className="
                  absolute inset-x-0 bottom-0
                  flex justify-between items-center
                  bg-blue-900/40 backdrop-blur-xl
                  text-blue-100 p-4 text-sm font-medium
                  border-t border-blue-300/10
                  h-14
                "
              >
                <span className="truncate pr-4">{item.title}</span>
                
                <Search className="w-5 h-5 text-blue-200 group-hover:text-white transition-colors" />
              </div>
            </button>
          ))}
        </div>
      </div>

      <ImageModal item={selected} onClose={() => setSelected(null)} />
    </section>
  );
}