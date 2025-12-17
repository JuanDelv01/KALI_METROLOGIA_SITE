"use client";

import { MapPin, Phone, Mail, Linkedin, Home, Info, Wrench, Send, Github } from "lucide-react";
import Link from 'next/link';
import { contactInfo } from "../data/contact";

type Dept = {
  title: string;
  email?: string;
  phone?: string;
  whatsapp?: { number: string; link: string };
};

export default function Footer() {
  const departments = (contactInfo as any)?.departments ?? {};
  const financeiro = departments.financeiro as Dept;
  const comercial = departments.comercial as Dept;

  const normalizeTel = (tel?: string) => {
    if (!tel) return null;
    const digits = tel.replace(/\D/g, "");
    return digits.startsWith("55") ? digits : `55${digits}`;
  };

  const navLinks = [
    { title: "Início", href: "/", icon: Home },
    { title: "Sobre Nós", href: "/sobre", icon: Info },
    { title: "Serviços", href: "/servicos", icon: Wrench },
    { title: "Fale Conosco", href: "/contato", icon: Send },
  ];

  return (
    <footer className="bg-blue-900 text-blue-200 pt-16 pb-8 border-t border-blue-700">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-y-10 gap-x-8 text-sm">

        <div>
          <h3 className="font-bold mb-5 text-xl text-white border-b border-blue-700 pb-2">Kali Metrologia</h3>
          <p className="leading-relaxed text-blue-300 mb-4">
            A Kali foi fundada em <strong>05 de agosto de 2013</strong>,
            especializada em calibração e soluções metrológicas de alta precisão 
            para diversos setores da indústria.
          </p>

          {contactInfo.address && (
            <div className="flex items-start gap-3 mt-4">
              <MapPin className="w-5 h-5 mt-1 text-blue-400 shrink-0" />
              <span className="text-blue-300 hover:text-white transition cursor-pointer">
                {contactInfo.address.full ?? contactInfo.address}
              </span>
            </div>
          )}
        </div>

        <div>
          <h3 className="font-bold mb-5 text-xl text-white border-b border-blue-700 pb-2">Navegação</h3>
          <ul className="space-y-3">
            {navLinks.map((link) => (
              <li key={link.title}>
                <Link
                  href={link.href}
                  className="inline-flex items-center gap-2 text-blue-300 hover:text-white transition"
                >
                  <link.icon className="w-4 h-4" />
                  {link.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-bold mb-5 text-xl text-white border-b border-blue-700 pb-2">Contatos Rápidos</h3>

          <div className="space-y-5 text-blue-300">

            {(comercial?.phone || comercial?.email) && (
              <div>
                <p className="font-bold text-blue-100 mb-2 text-base">Comercial</p>

                {comercial.phone && (
                  <a
                    href={`tel:+${normalizeTel(comercial.phone)}`}
                    className="flex items-center gap-2 hover:text-white transition"
                  >
                    <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                    {comercial.phone}
                  </a>
                )}

                {comercial.email && (
                  <a
                    href={`mailto:${comercial.email}`}
                    className="flex items-center gap-2 hover:text-white transition mt-1"
                  >
                    <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                    {comercial.email}
                  </a>
                )}
              </div>
            )}

            {(financeiro?.phone || financeiro?.email) && (
              <div>
                <p className="font-bold text-blue-100 mb-2 text-base">Financeiro</p>

                {financeiro.phone && (
                  <a
                    href={`tel:+${normalizeTel(financeiro.phone)}`}
                    className="flex items-center gap-2 hover:text-white transition"
                  >
                    <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                    {financeiro.phone}
                  </a>
                )}

                {financeiro.email && (
                  <a
                    href={`mailto:${financeiro.email}`}
                    className="flex items-center gap-2 hover:text-white transition mt-1"
                  >
                    <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                    {financeiro.email}
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        <div>
          <h3 className="font-bold mb-5 text-xl text-white border-b border-blue-700 pb-2">Redes Sociais</h3>
          <ul className="space-y-3">
            {contactInfo.social?.linkedin && (
              <li>
                <a
                  href={contactInfo.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-blue-300 hover:text-white transition"
                >
                  <Linkedin className="w-5 h-5" />
                  Conecte-se no LinkedIn
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="mt-16 border-t border-blue-700 pt-6 text-center text-xs text-blue-400">
        © {new Date().getFullYear()} Kali Metrologia. Todos os direitos reservados.
        <span className="block mt-1">Desenvolvido com foco em Metrologia e Qualidade.</span>

        <span className="block mt-3 text-blue-500 hover:text-white transition">
          Desenvolvido por{" "}
          <a
            href="https://github.com/JuanDelv01"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 underline"
          >
            <Github className="w-4 h-4" />
            @JuanDelv01
          </a>
        </span>
      </div>
    </footer>
  );
}
