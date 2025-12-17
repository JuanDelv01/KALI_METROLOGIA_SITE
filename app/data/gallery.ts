export interface GalleryItem {
  id: number;
  title: string;
  description: string;
  image: string;
}

export const galleryItems: GalleryItem[] = [
  {
    id: 1,
    title: "Paquímetro Analógico",
    description:
  "Imagem ilustrativa. Representa um paquímetro analógico utilizado para medições lineares com alta precisão. O produto real segue nossos padrões de qualidade.",
    image: "/paquimetroILU.png",
  },
  {
    id: 2,
    title: "Painel Projetor de Perfil",
    description:
  "Imagem ilustrativa. Representa um projetor de perfil utilizado para inspeções dimensionais com alta precisão. O produto real segue nossos padrões de qualidade.",
    image: "/projetorPerfilILU.png",
  },
  {
    id: 3,
    title: "Multímetro Digital de Bancada",
    description:
  "Imagem ilustrativa. Representa um multímetro digital de bancada, utilizado para ensaios e calibrações elétricas. O produto real segue nossos padrões de qualidade.",

    image: "/multimetroDigitalBancadaILU.png",
  },
];
