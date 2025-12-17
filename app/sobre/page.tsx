"use client";

import {
  Gauge, 
  CheckCircle,
  Lightbulb,
  Leaf,
  Settings,
  ShieldCheck,
  Award,
} from "lucide-react";

const icons = {
  sustentabilidade: (
    <Leaf className="w-6 h-6 text-green-300" />
  ), 
  servicos: (
    <Settings className="w-6 h-6 text-blue-600" />
  ), 
  acoes: (
    <Award className="w-6 h-6 text-yellow-400" />
  ), 
  inovacoes: (
    <Lightbulb className="w-6 h-6 text-purple-300" />
  ),
};

export default function SobrePage() {
  return (
    <main className="min-h-screen bg-gray-50 pb-20">

      <section className="bg-blue-800 text-white py-20 shadow-xl">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="flex items-start gap-4">
            <Gauge className="w-10 h-10 text-blue-300 flex-shrink-0 mt-1" /> 
            <div>
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
                    Sobre a Kali Metrologia
                </h1>
                <p className="mt-3 text-blue-200 max-w-3xl text-xl">
                    Excelência em <strong>Calibração e Metrologia</strong> desde 2013, garantindo 
                    <strong> confiabilidade, rastreabilidade e precisão</strong> para a sua indústria.
                </p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 lg:px-8 mt-16 grid grid-cols-1 lg:grid-cols-2 gap-10">

        <div className="bg-white rounded-2xl shadow-xl p-8 border-t-4 border-blue-600">
          <h2 className="text-3xl font-bold text-gray-800 mb-5">Quem Somos</h2>

          <p className="text-gray-700 mb-4 leading-relaxed">
            Fundada em 2013, a Kali Metrologia é referência em <strong>serviços de metrologia</strong>, 
            especializada em calibração, manutenção e aferição de instrumentos de medição, teste e controle. 
            Atendemos setores que demandam alta precisão, como Óleo e Gás, Saúde, Construção Civil e Indústria.
          </p>

          <p className="text-gray-700 leading-relaxed italic border-l-4 border-gray-300 pl-3 py-1">
            Nossa equipe de <strong>metrologistas</strong> é qualificada e treinada continuamente, 
            assegurando a aplicação das melhores práticas internacionais em cada procedimento.
          </p>
          
          <div className="mt-6">
            <h3 className="text-xl font-semibold text-blue-700 flex items-center gap-2">
                <CheckCircle className="w-5 h-5" />
                Missão: Precisão e Parceria
            </h3>
            <p className="text-gray-600 mt-2 text-sm">
                Comprometimento com a precisão e satisfação do cliente em cada serviço.
            </p>
          </div>
        </div>

        <div className="bg-gray-800 text-white rounded-2xl shadow-xl p-8 border-b-4 border-blue-500">
          <h2 className="text-3xl font-bold mb-5">Laboratório e Rastreabilidade</h2>

          <p className="leading-relaxed text-gray-300 mb-4">
            Possuímos um laboratório moderno com padrões de referência rastreáveis ao 
            <strong> INMETRO/RBC</strong>, garantindo a validade legal e técnica de todas as medições. 
            Investimos em equipamentos de última geração para máxima confiabilidade.
          </p>

          <div className="mt-6 p-4 bg-gray-700 rounded-lg">
            <h3 className="text-xl font-semibold flex items-center gap-2">
                <ShieldCheck className="w-6 h-6 text-green-400" />
                Acreditação e Normas
            </h3>
            <p className="text-gray-300 mt-2">
                Nossa operação está em conformidade com os rigorosos requisitos da 
                <strong> NBR ISO/IEC 17025</strong>, e alinhada com padrões de gestão como a <strong>ISO 9001</strong>, 
                pilares essenciais da Metrologia de Qualidade.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 lg:px-8 mt-16">
        
        <div className="flex items-center justify-center mb-10">
            <div className="w-20 h-1 bg-blue-600 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

          <div className="bg-green-600/10 text-gray-800 rounded-xl shadow-md p-6 border border-green-200 hover:shadow-lg transition">
            <div className="flex items-center gap-3 mb-3">
              <Leaf className="w-7 h-7 text-green-700" />
              <h3 className="text-xl font-bold">Rastreabilidade Certificada</h3>
            </div>
            <p className="text-gray-700">
              Garantimos que todas as medições são rastreáveis a padrões nacionais 
              e internacionais, essenciais para auditorias e conformidade legal.
            </p>
          </div>

          <div className="bg-blue-600/10 text-gray-800 rounded-xl shadow-md p-6 border border-blue-200 hover:shadow-lg transition">
            <div className="flex items-center gap-3 mb-3">
              <Settings className="w-7 h-7 text-blue-700" />
              <h3 className="text-xl font-bold">Portfólio Completo</h3>
            </div>
            <p className="text-gray-700">
              Atendimento a diversas grandezas (temperatura, pressão, massa, etc.) com 
              foco em rigor técnico, conforme sua necessidade.
            </p>
          </div>

          <div className="bg-yellow-600/10 text-gray-800 rounded-xl shadow-md p-6 border border-yellow-200 hover:shadow-lg transition">
            <div className="flex items-center gap-3 mb-3">
              <Award className="w-7 h-7 text-yellow-700" />
              <h3 className="text-xl font-bold">Qualidade & Certificação</h3>
            </div>
            <p className="text-gray-700">
              Foco na excelência de processos e documentação, 
              facilitando a manutenção de certificações ISO dos nossos clientes.
            </p>
          </div>
          
          <div className="bg-purple-600/10 text-gray-800 rounded-xl shadow-md p-6 border border-purple-200 hover:shadow-lg transition">
            <div className="flex items-center gap-3 mb-3">
              <Lightbulb className="w-7 h-7 text-purple-700" />
              <h3 className="text-xl font-bold">Tecnologia e Agilidade</h3>
            </div>
            <p className="text-gray-700">
              Uso de tecnologia de ponta para otimizar precisão e garantir 
              segurança e a maior agilidade possível na entrega dos resultados.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}