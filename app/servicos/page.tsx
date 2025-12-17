"use client";

import ServicesList from "@/app/components/ServicesList";

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl md:text-5xl font-bold text-blue-900 mb-10">
          
        </h1>

        <div className="bg-white border shadow-lg rounded-xl p-6 md:p-10">
          <ServicesList />
        </div>
      </div>
    </main>
  );
}
