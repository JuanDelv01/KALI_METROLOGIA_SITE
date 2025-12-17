import { ReactNode } from "react";

interface Props {
  title: string;
  description: string;
  icon: ReactNode;
}

export function ServiceCard({ title, description, icon }: Props) {
  return (
    <article
      className="
        p-6 rounded-2xl
        bg-white/20 backdrop-blur-xl
        border border-white/30
        shadow-xl
        hover:bg-white/30 hover:shadow-2xl
        transition duration-300
        flex flex-col gap-4
        focus-within:ring-2 focus-within:ring-blue-400
      "
      aria-label={`Serviço: ${title}`}
      tabIndex={0}
    >
      <div
        className="
          text-[#1C9FD3]
          text-3xl
          flex items-center justify-center
        "
        aria-hidden="true"
      >
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-white leading-tight">
        {title}
      </h3>

      <p className="text-sm text-zinc-200 leading-relaxed">
        {description}
      </p>
    </article>
  );
}
