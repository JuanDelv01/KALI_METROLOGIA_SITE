import Image from "next/image";
import { Mail, Phone, ChevronRight } from "lucide-react";
import { contactInfo } from "../data/contact";

export function BudgetSection() {
  const comercial = contactInfo.departments.comercial;

  return (
    <section className="w-full py-20 px-6 bg-gradient-to-b from-blue-100 to-blue-200">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        <div className="flex flex-col gap-6">

          <h2 className="text-3xl md:text-5xl font-bold text-slate-800 leading-tight">
            Solicite seu orçamento com agilidade e atendimento especializado
          </h2>

          <p className="text-slate-700 text-lg leading-relaxed">
            Nossa equipe comercial está pronta para atender sua empresa com
            rapidez, precisão e total dedicação. Envie sua demanda e receba
            um retorno objetivo, transparente e personalizado.
          </p>

          <div className="flex flex-col gap-3 mt-4">

            <p className="flex items-center gap-3 text-slate-700">
              <Mail className="text-blue-600" size={22} />
              <span className="text-lg">{comercial.email}</span>
            </p>

            <p className="flex items-center gap-3 text-slate-700">
              <Phone className="text-blue-600" size={22} />
              <span className="text-lg">{comercial.whatsapp.number}</span>
            </p>
          </div>

          <a
            href="/contato"
            className="mt-6 inline-flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 transition rounded-xl text-white font-semibold shadow-lg"
          >
            Solicitar Orçamento
            <ChevronRight size={22} />
          </a>
        </div>

        <div className="relative w-full rounded-3xl overflow-hidden border border-white/20 shadow-xl">
  <Image
    src="/comercialORC.png"
    alt="Equipe comercial da KALI cartoon"
    width={1200}
    height={800}
    className="w-full h-auto"
    priority
  />
</div>
      </div>
    </section>
  );
}
