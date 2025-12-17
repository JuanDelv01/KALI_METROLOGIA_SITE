"use client";

import { useState } from "react";
import { 
    Headset, Briefcase, Wrench, Wallet, 
    Send, Loader2, MapPin, Mail, Phone,
    LucideIcon 
} from "lucide-react";
import React, { FC } from 'react'; 
import { contactInfo } from "../data/contact";


interface DepartmentCardProps {
    Icon: LucideIcon;
    title: string;
    description?: string;
    email?: string;
    phone?: string;
}

const DepartmentCard: FC<DepartmentCardProps> = ({ Icon, title, description, email, phone }) => (
    <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100 flex flex-col items-start hover:shadow-xl transition duration-300 overflow-hidden">
        
        <div className="flex items-center gap-3 mb-3 min-w-0">
            <div className="p-2 rounded-full bg-blue-100 flex-shrink-0">
                <Mail className="w-6 h-6 text-blue-700" />
            </div>
            <h3 className="font-bold text-lg text-gray-900 break-words min-w-0">{title}</h3>
        </div>

        <div className="space-y-1 text-sm w-full min-w-0">
            {email && (
                <a 
                    href={`mailto:${email}`} 
                    className="flex items-start text-blue-600 hover:underline text-sm font-medium mt-1 w-full min-w-0"
                >
                    <Mail className="w-4 h-4 mr-2 opacity-75 flex-shrink-0 mt-0.5" />
                    <div className="min-w-0 break-all leading-snug">
                        {email}
                    </div>
                </a>
            )}
            {phone && (
                <a 
                    href={`tel:${phone.replace(/\D/g, '')}`} 
                    className="flex items-center text-gray-700 hover:text-blue-700 transition text-sm mt-1"
                >
                    <Phone className="w-4 h-4 mr-2 flex-shrink-0" />
                    {phone}
                </a>
            )}
        </div>
    </div>
);


type DepartmentIconsMap = { [key: string]: LucideIcon };

const DepartmentIcons: DepartmentIconsMap = {
    atendimento: Headset,
    comercial: Briefcase,
    Gerente_Tecnico: Wrench, 
    financeiro: Wallet,
};

type Status = 'success' | string | null;

interface DepartmentData {
    title: string;
    email: string;
    phone?: string; 
    whatsapp?: { number: string; link: string; };
}

export default function ContatoPage() {
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState<Status>(null);

    const departmentCards = Object.entries(contactInfo.departments as { [key: string]: DepartmentData }).map(([key, dept]) => ({
        Icon: DepartmentIcons[key] || Headset,
        title: dept.title,
        description: `Entre em contato com o setor de ${dept.title.toLowerCase().replace(' / atendimento', '')}.`, 
        email: dept.email,
        phone: dept.phone || (dept.whatsapp ? dept.whatsapp.number : undefined) 
    }));


    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setLoading(true);
        setStatus(null);

        const form = new FormData(e.currentTarget);
        const data = Object.fromEntries(form.entries());

        const res = await fetch("/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });

        const result = await res.json();
        setLoading(false);

        if (res.ok) {
            setStatus("Mensagem enviada com sucesso! Em breve entraremos em contato.");
            e.currentTarget.reset();
        } else {
            setStatus(result.error || "Erro ao enviar. Tente novamente.");
        }
    }

    return (
        <div className="w-full min-h-screen bg-gray-50 text-black">
        
            <section className="w-full py-16 text-center bg-white border-b shadow-sm">
                <h1 className="text-4xl sm:text-5xl font-extrabold text-blue-800">Fale Conosco</h1>
                <p className="text-gray-600 mt-3 text-xl">Entre em contato com a equipe</p>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-4 md:px-20 py-16">
                {departmentCards.map((dept, index) => (
                    <DepartmentCard key={index} {...dept} />
                ))}
            </section>

            <section className="px-4 md:px-20 mb-20">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    <div className="lg:col-span-1 bg-blue-700 text-white rounded-xl p-8 shadow-xl h-fit">
                        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                            <MapPin className="w-6 h-6" />
                            Informações de Contato
                        </h2>
                        
                        <div className="space-y-4 text-lg">
                            <div className="flex items-start gap-3">
                                <Mail className="w-5 h-5 mt-1 flex-shrink-0" />
                                <div>
                                    <p className="font-bold text-base">E-mail Principal</p>
                                    <a href={`mailto:${contactInfo.main.email}`} className="opacity-90 hover:underline text-sm">{contactInfo.main.email}</a>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <Phone className="w-5 h-5 mt-1 flex-shrink-0" />
                                <div>
                                    <p className="font-bold text-base">Telefone Fixo</p>
                                    <a href={`tel:${contactInfo.main.phone.replace(/\D/g, '')}`} className="opacity-90 hover:underline text-sm">{contactInfo.main.phone}</a>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 mt-1 flex-shrink-0" />
                                <div>
                                    <p className="font-bold text-base">Endereço</p>
                                    <p className="opacity-90 text-sm">{contactInfo.address.full}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-2 bg-white rounded-xl shadow-xl p-8 border border-gray-100">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">Envie sua Mensagem</h2>
                        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">

                            <input type="text" name="company" className="hidden" aria-hidden="true" tabIndex={-1} />

                            <input
                                type="text"
                                name="name"
                                placeholder="Seu nome"
                                required
                                className="p-4 rounded-lg bg-gray-50 border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                            />

                            <input
                                type="email"
                                name="email"
                                placeholder="Seu e-mail"
                                required
                                className="p-4 rounded-lg bg-gray-50 border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                            />

                            <input
                                type="tel"
                                name="phone"
                                placeholder="Telefone (Opcional)"
                                className="p-4 rounded-lg bg-gray-50 border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                            />

                            <input
                                type="text"
                                name="subject"
                                placeholder="Assunto (Opcional)"
                                className="p-4 rounded-lg bg-gray-50 border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                            />

                            <textarea
                                name="message"
                                placeholder="Digite sua mensagem"
                                required
                                rows={5}
                                className="p-4 rounded-lg bg-gray-50 border border-gray-300 md:col-span-2 resize-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                            />

                            <button
                                type="submit"
                                disabled={loading}
                                className={`w-full flex justify-center items-center gap-2 font-bold py-4 rounded-lg md:col-span-2 transition duration-300 ease-in-out
                                    ${loading 
                                        ? "bg-blue-400 text-white cursor-not-allowed" 
                                        : "bg-blue-700 hover:bg-blue-800 text-white shadow-md hover:shadow-lg"
                                    }`}
                            >
                                {loading ? (
                                    <>
                                        <Loader2 className="h-5 w-5 animate-spin" />
                                        Enviando...
                                    </>
                                ) : (
                                    <>
                                        <Send className="w-5 h-5" />
                                        Enviar mensagem
                                    </>
                                )}
                            </button>

                            {status && (
                                <p className={`text-center mt-2 font-semibold md:col-span-2 p-3 rounded-lg ${
                                    status.includes("sucesso") ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                                }`}>
                                    {status}
                                </p>
                            )}
                        </form>
                    </div>
                </div>
            </section>
            
            <section className="w-full h-[400px]">
                <iframe
                    src={contactInfo.address.mapEmbed}
                    className="w-full h-full border-0"
                    loading="lazy"
                    title="Localização da Empresa"
                    allowFullScreen
                ></iframe>
            </section>

        </div>
    );
}