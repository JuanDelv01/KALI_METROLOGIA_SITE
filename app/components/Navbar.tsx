"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useRef, useEffect, useCallback } from "react";
import { contactInfo } from "../data/contact";
import { Phone, ChevronDown } from "lucide-react";

type Dept = {
  title: string;
  email?: string;
  phone?: string;
  whatsapp?: { number: string; link: string };
};

export default function Navbar() {
  const [openPhones, setOpenPhones] = useState(false);
  const phonesRef = useRef<HTMLLIElement | null>(null);
  const firstItemRef = useRef<HTMLAnchorElement | null>(null);

  const departments = (contactInfo && (contactInfo as any).departments) ?? {};

  const normalizeTel = (tel?: string) => {
    if (!tel) return null;
    const digits = tel.replace(/\D/g, "");
    return digits.startsWith("55") ? digits : `55${digits}`;
  };

  const handleClickOutside = useCallback((event: MouseEvent) => {
    if (phonesRef.current && !phonesRef.current.contains(event.target as Node)) {
      setOpenPhones(false);
    }
  }, []);
  const handleEscapeKey = useCallback((event: KeyboardEvent) => {
    if (event.key === "Escape") setOpenPhones(false);
  }, []);

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscapeKey);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscapeKey);
    };
  }, [handleClickOutside, handleEscapeKey]);

  useEffect(() => {
    if (openPhones && firstItemRef.current) {
      setTimeout(() => firstItemRef.current?.focus(), 50);
    }
  }, [openPhones]);

  return (
    <header className="border-b border-zinc-200/20 backdrop-blur-md sticky top-0 z-50 bg-white/70">
      <nav className="max-w-6xl mx-auto flex items-center justify-between p-4">

        <Link
          href="/"
          aria-label="Voltar para a página inicial"
          className="flex items-center focus:outline-none focus:ring-2 focus:ring-blue-400 rounded"
        >
          <Image
            src="/bg-kali.svg"
            alt="Logo Kali Metrologia"
            width={100}
            height={100}
            className="object-contain"
            priority
          />
        </Link>

        <ul className="flex gap-6 text-sm items-center">
          {[
            { href: "/", label: "Início" },
            { href: "/servicos", label: "Serviços" },
            { href: "/sobre", label: "Sobre" },
            { href: "/contato", label: "Contato" },
          ].map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="hover:text-blue-500 transition focus:outline-none focus:ring-2 focus:ring-blue-400 rounded"
              >
                {link.label}
              </Link>
            </li>
          ))}

          <li className="relative" ref={phonesRef}>
            <button
              onClick={() => setOpenPhones((prev) => !prev)}
              aria-haspopup="true"
              aria-expanded={openPhones}
              aria-controls="menu-telefones"
              className="flex items-center gap-2 px-4 py-2 rounded-md border border-blue-600 
                text-blue-600 hover:bg-blue-600 hover:text-white transition 
                focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <Phone className="w-4 h-4" />
              Telefones
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  openPhones ? "rotate-180" : ""
                }`}
              />
            </button>

            {openPhones && (
              <div
                id="menu-telefones"
                role="menu"
                className="absolute right-0 mt-2 w-64 bg-white border border-gray-200 
                  rounded-md shadow-lg z-50 animate-fadeIn"
              >
                <ul className="divide-y divide-gray-100">
                  {Object.entries(departments).map(([key, d], index) => {
                    const dep = d as Dept;
                    const hasWhats = dep.whatsapp?.link;

                    const link = hasWhats
                      ? dep.whatsapp!.link
                      : dep.phone
                      ? `tel:+${normalizeTel(dep.phone)}`
                      : null;

                    return (
                      <li key={key}>
                        {link ? (
                          <a
                            href={link}
                            target="_blank"
                            rel="noopener noreferrer"
                            role="menuitem"
                            ref={index === 0 ? firstItemRef : null}
                            className="block px-4 py-2 text-gray-700 hover:bg-blue-600 hover:text-white transition focus:bg-blue-600 focus:text-white focus:outline-none"
                          >
                            {dep.title}:{" "}
                            {hasWhats ? dep.whatsapp!.number : dep.phone}
                          </a>
                        ) : (
                          <div
                            className="block px-4 py-2 text-gray-400"
                            role="menuitem"
                          >
                            {dep.title}: <span className="italic">indisponível</span>
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </li>
        </ul>
      </nav>
    </header>
  );
}
