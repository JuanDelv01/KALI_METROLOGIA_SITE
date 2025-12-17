import { Mail, Phone } from "lucide-react";
import React, { FC } from 'react'; 

interface DepartmentEmailCardProps {
    title: string;
    email?: string; 
    phone?: string; 
}

const DepartmentEmailCard: FC<DepartmentEmailCardProps> = ({ title, email, phone }) => (
    <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 flex flex-col items-start hover:shadow-xl transition duration-300 overflow-hidden">
        
        <div className="flex items-center gap-3 mb-3 min-w-0">
            <div className="p-2 rounded-full bg-blue-100 flex-shrink-0">
                <Mail className="w-6 h-6 text-blue-700" />
            </div>
            <h3 className="font-bold text-xl text-gray-900 break-words min-w-0">{title}</h3>
        </div>
        
        <div className="space-y-1 text-sm min-w-0 w-full"> 
            {email && (
                <a 
                    href={`mailto:${email}`} 
                    className="flex items-start text-gray-600 hover:text-blue-700 transition w-full min-w-0"
                    aria-label={`Enviar email para ${email}`}
                >
                    <Mail className="w-4 h-4 mr-2 opacity-75 flex-shrink-0 mt-0.5" />
                    
                
                    <div className="min-w-0 break-all leading-snug flex-shrink">
                        {email}
                    </div>
                </a>
            )}
            {phone && (
                <a 
                    href={`tel:${phone.replace(/\D/g, '')}`} 
                    className="flex items-center text-gray-600 hover:text-blue-700 transition"
                    aria-label={`Ligar para ${phone}`}
                >
                    <Phone className="w-4 h-4 mr-2 opacity-75 flex-shrink-0" />
                    {phone}
                </a>
            )}
        </div>
    </div>
);

export default DepartmentEmailCard;