"use client";

import { useState, useMemo } from "react";
import { Search, ListFilter, CheckCircle, Wrench } from "lucide-react"; 
import { serviceCategories } from "@/app/data/services-data"; 

export default function ServicesList() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const filteredCategories = useMemo(() => {
    return serviceCategories
      .map((cat) => {
        const text = search.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");

        const filteredItems = cat.items.filter((item) =>
          item.name 
            .toLowerCase()
            .normalize("NFD")
            .replace(/\p{Diacritic}/gu, "")
            .includes(text)
        );
                         
        return { ...cat, items: filteredItems };
      })
      .filter((c) => (activeCategory ? c.id === activeCategory : c.items.length > 0));
  }, [search, activeCategory]);

  return (
    <div className="w-full bg-gray-50 py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl text-gray-900 font-extrabold flex items-center justify-center gap-3">
            <Wrench className="w-8 h-8 text-blue-700" />
            Catálogo de Serviços de Calibração
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto"> Use a busca ou filtre por categoria para encontrar o que precisa.
          </p>
        </div>

        <div className="bg-white border border-gray-100 rounded-2xl shadow-xl p-6 sm:p-8 space-y-6">

          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Ex: Manômetros, Anel Dinamométrico..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-5 py-3 rounded-xl border border-gray-300 text-gray-800 placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-150"
              aria-label="Buscar serviços de calibração"
            />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="flex items-center gap-2 font-semibold text-gray-700 whitespace-nowrap">
                <ListFilter className="w-5 h-5 text-blue-600" />
                Filtrar por:
            </div>
            
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setActiveCategory(null)}
                className={`
                  px-4 py-2 rounded-full text-sm font-semibold 
                  transition duration-150 ease-in-out
                  ${activeCategory === null
                    ? "bg-blue-700 text-white shadow-md hover:bg-blue-800"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }
                `}
              >
                Todas
              </button>

              {serviceCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`
                    px-4 py-2 rounded-full text-sm font-semibold 
                    transition duration-150 ease-in-out
                    ${activeCategory === cat.id
                      ? "bg-blue-700 text-white shadow-md hover:bg-blue-800"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }
                  `}
                >
                  {cat.title}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="space-y-12">
          
          {filteredCategories.length === 0 && (
            <div className="text-center p-10 bg-white rounded-xl shadow-md border border-gray-100">
                <h3 className="text-xl font-semibold text-gray-700">Nenhum serviço encontrado.</h3>
                <p className="text-gray-500 mt-2">Tente ajustar sua busca ou limpar os filtros.</p>
            </div>
          )}

          {filteredCategories.map((category) => (
            <section key={category.id} className="space-y-6">
              
              <div className="flex items-center gap-4 border-b border-blue-100 pb-3">
              
                <h2 className="text-3xl font-bold text-gray-800">
                  {category.title}
                </h2>
              </div>

              <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.items.map((item) => (
                  <li
                    key={item.name}
                    className="
                      bg-white p-5 rounded-xl border border-gray-200 
                      shadow-md hover:shadow-lg transition duration-200 
                      flex items-start gap-3
                    "
                  >
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                    <span className="font-medium text-gray-800">
                      {item.name}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

      </div>
    </div>
  );
} 