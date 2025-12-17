import Image from "next/image";
import { ServiceCard } from "./ServiceCard";
import { BadgeCheck, FileCheck, ShieldCheck } from "lucide-react";

export function Hero() {
  return (
    <section className="relative w-full min-h-[80vh] md:h-[90vh] flex items-center overflow-hidden">

      <Image
        src="/backgroundAlvos.png"
        alt="Fundo tecnológico"
        fill
        priority
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-black/60 md:bg-black/50" />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 py-16 md:py-0 flex flex-col gap-10">

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-6">
          <ServiceCard
            title="Sistema de Qualidade"
            description="Laboratório operando conforme requisitos da ABNT, garantindo precisão e confiabilidade."
            icon={<ShieldCheck size={30} className="text-blue-300" />}
          />

          <ServiceCard
            title="Política de Qualidade"
            description="Compromisso com melhoria contínua, rastreabilidade e excelência nos resultados."
            icon={<BadgeCheck size={30} className="text-blue-300" />}
          />

          <ServiceCard
            title="Certificados e Rastreabilidade"
            description="Emissão de certificados completos com dados rastreáveis e padrões reconhecidos."
            icon={<FileCheck size={30} className="text-blue-300" />}
          />
        </div>

        <div className="mt-4 max-w-xl">
          <p className="text-lg md:text-xl text-zinc-200 font-medium leading-relaxed">
            Equipamentos, serviços de qualidade e confiabilidade para sua empresa.
          </p>
        </div>
      </div>
    </section>
  );
}
