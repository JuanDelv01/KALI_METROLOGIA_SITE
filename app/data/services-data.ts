export interface ServiceItem {
  name: string;
}

export interface ServiceCategory {
  id: string;
  title: string;
  items: ServiceItem[];
}
 

//  adicionar mais intens conforme necessario, seguindo o mesmo formato, de acordo com os servicos oferecidos


export const serviceCategories: ServiceCategory[] = [
  {
    id: "pressao",
    title: "PRESSÃO",
    items: [
      { name: "Manômetro de Processo" },
      { name: "Manômetros de Teste" },
      { name: "Manômetro Speed" },
      { name: "Transmissor de Pressão" },
      { name: "Módulo de Pressão" },
      { name: "Vacuômetro" },
      { name: "Pressostato" },
      { name: "Válvula de Segurança" },
      { name: "Manifold" },
      { name: "Fluxômetro" },
      { name: "Transdutor de Pressão" },
      { name: "Calibrador de Peso e Pressão" },
      { name: "Registrador Gráfico" },
    ],
  },
  {
    id: "massa",
    title: "MASSA",
    items: [
      { name: "Balança Prato" },
      { name: "Balança Digital" },
      { name: "Peso Padrão" },
    ],
  },
  {
    id: "temperatura",
    title: "TEMPERATURA & UMIDADE",
    items: [
      { name: "Termômetro Digital" },
      { name: "Termômetro de Haste" },
      { name: "Termo-higrômetro" },
      { name: "Termômetro Globo" },
      { name: "Pirômetro (Infravermelho)" },
      { name: "Termorresistência PT-100" },
      { name: "Termopar" },
      { name: "Transmissor de Temperatura" },
      { name: "Controlador de Temperatura" },
      { name: "Forno Bloco Seco" },
    ],
  },
  {
    id: "dimensional",
    title: "DIMENSIONAL",
    items: [
      { name: "Trena" },
      { name: "Goniômetro" },
      { name: "Paquímetro" },
      { name: "Micrômetro" },
      { name: "Transdutor de Ângulo" },
      { name: "Relógio Comparador" },
      { name: "Nível" },
      { name: "Esquadro" },
    ],
  },
  {
    id: "eletrica",
    title: "ELÉTRICA",
    items: [
      { name: "Multímetro AC/DC" },
      { name: "Alicate Amperímetro" },
      { name: "Voltímetro" },
      { name: "Megômetro" },
      { name: "Fonte de Alimentação" },
      { name: "Analisador de Energia" },
      { name: "Densímetro" },
    ],
  },
  {
    id: "forca",
    title: "FORÇA / TORQUE",
    items: [
      { name: "Torquímetro" },
      { name: "Dinamômetro" },
      { name: "Anel Dinamométrico" },
      { name: "Prensa Hidráulica" },
    ],
  },
];
