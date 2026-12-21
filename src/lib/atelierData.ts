export interface Movement {
  key: string;
  name: string;
  house: string;
  era: string;
  description: string;
  image: string;
  principles: string[];
}

export const MOVEMENTS: Movement[] = [
  {
    key: 'elegancia-classica',
    name: 'Elegância Clássica',
    house: 'Tradição parisiense',
    era: 'Atemporal',
    description:
      'A silhueta estruturada, o acabamento impecável e a discrição como luxo supremo. Peças que atravessam décadas sem envelhecer: o tailleur, o trench, a pérola, o preto absoluto.',
    image:
      'https://images.pexels.com/photos/25194063/pexels-photo-25194063.jpeg?auto=compress&cs=tinysrgb&w=900',
    principles: ['Caimento estruturado', 'Paleta neutra profunda', 'Acabamento invisível', 'Peças-ícone permanentes'],
  },
  {
    key: 'minimalismo',
    name: 'Minimalismo Radical',
    house: 'Escola milanesa',
    era: 'Anos 90 – hoje',
    description:
      'Menos peças, mais intenção. O corte faz o papel do ornamento; a qualidade do tecido fala mais alto que qualquer logotipo. Cada costura é uma decisão.',
    image:
      'https://images.pexels.com/photos/24972993/pexels-photo-24972993.jpeg?auto=compress&cs=tinysrgb&w=900',
    principles: ['Linhas puras', 'Tecidos nobres lisos', 'Zero ornamento', 'Precisão do corte'],
  },
  {
    key: 'alfaiataria',
    name: 'Alfaiataria Vivo',
    house: 'Tradição de Savile Row',
    era: 'Século XIX – hoje',
    description:
      'A engenharia do paletó reinterpretada com liberdade: ombros desenhados, ombros macios, quimono, oversize. Alfaiataria que respeita o corpo em movimento.',
    image:
      'https://images.pexels.com/photos/20387329/pexels-photo-20387329.jpeg?auto=compress&cs=tinysrgb&w=900',
    principles: ['Ombro desenhado', 'Reversível e fluido', 'Lã fria e linho', 'Construção interna'],
  },
  {
    key: 'maximalismo',
    name: 'Maximalismo Romântico',
    house: 'Herança florentina',
    era: 'Anos 70 – hoje',
    description:
      'Estampas que conversam, texturas que se acumulam, cor como vocabulário. A arte de exagerar com harmonia — o caos controlado pela paleta.',
    image:
      'https://images.pexels.com/photos/14604107/pexels-photo-14604107.jpeg?auto=compress&cs=tinysrgb&w=900',
    principles: ['Mix de estampas', 'Camadas ricas', 'Paleta saturada', 'Bijuteria de ateliê'],
  },
  {
    key: 'contemporaneo',
    name: 'Sofisticação Contemporânea',
    house: 'Casa parisense moderna',
    era: 'Hoje',
    description:
      'A tensão entre o rigor e a facilidade: alfaiataria que vira esportivo, couro que vira tricô. A elegância de quem não precisa se esforçar.',
    image:
      'https://images.pexels.com/photos/7810789/pexels-photo-7810789.jpeg?auto=compress&cs=tinysrgb&w=900',
    principles: ['Contraste de códigos', 'Tecidos técnicos', 'Silhueta alongada', 'Atitude despreendida'],
  },
  {
    key: 'experimentalismo',
    name: 'Experimentalismo Construtivo',
    house: 'Vanguarda japonesa e belga',
    era: 'Anos 80 – hoje',
    description:
      'A roupa como arquitetura: volumes novos, assimetrias, costuras expostas, o corpo redesenhado. Forma primeiro, função logo após — mas nunca sem ela.',
    image:
      'https://images.pexels.com/photos/35024256/pexels-photo-35024256.jpeg?auto=compress&cs=tinysrgb&w=900',
    principles: ['Volume arquitetônico', 'Assimetria', 'Construção exposta', 'Preto como base'],
  },
  {
    key: 'atelier',
    name: 'Alta-Costura de Ateliê',
    house: 'Tradição do haute couture',
    era: 'Século XIX – hoje',
    description:
      'A peça que só existe para um corpo: moldes diretamente sobre a pessoa, bordados de centenas de horas, tecidos developados à mão. O luxo do feito sob medida.',
    image:
      'https://images.pexels.com/photos/6358795/pexels-photo-6358795.jpeg?auto=compress&cs=tinysrgb&w=900',
    principles: ['Moulage no corpo', 'Bordado à mão', 'Tecidos exclusivos', 'Uma cliente, uma peça'],
  },
  {
    key: 'utilitario',
    name: 'Utilitarianismo Luxuoso',
    house: 'Tradição britânica',
    era: 'Século XX – hoje',
    description:
      'Gabardine, curponto, lona encerada: a roupa de trabalho elevada ao objeto de desejo. O bolso funcional como detalhe de design.',
    image:
      'https://images.pexels.com/photos/13791136/pexels-photo-13791136.jpeg?auto=compress&cs=tinysrgb&w=900',
    principles: ['Tecidos resistentes', 'Costura reforçada', 'Bolsos projetados', 'Tom terra e caqui'],
  },
  {
    key: 'romantismo-sombrio',
    name: 'Romantismo Sombrio',
    house: 'Tradição vitoriana revisitada',
    era: 'Anos 90 – hoje',
    description:
      'Renda, veludo e silhueta de outro século sob uma luz mais grave: o romantismo com melancolia, onde o preto substitui o pastel e a nostalgia vira elegância grave.',
    image:
      'https://images.pexels.com/photos/33714925/pexels-photo-33714925.jpeg?auto=compress&cs=tinysrgb&w=900',
    principles: ['Renda e veludo', 'Silhuetas de época', 'Paleta escura profunda', 'Detalhes de joalheria escura'],
  },
  {
    key: 'esportivo-luxuoso',
    name: 'Esportivo Luxuoso',
    house: 'Códigos do vestiário na passarela',
    era: 'Anos 2000 – hoje',
    description:
      'A peça de movimento e conforto reinterpretada com materiais nobres: o moletom de cachemira, a calça de sarja técnica, o ténis de couro impecável. Atitude sem esforço.',
    image:
      'https://images.pexels.com/photos/4872111/pexels-photo-4872111.jpeg?auto=compress&cs=tinysrgb&w=900',
    principles: ['Conforto técnico', 'Materiais nobres', 'Silhueta em movimento', 'Logotipo ausente'],
  },
  {
    key: 'arte-vestir',
    name: 'Vestir como Arte',
    house: 'Tradição surrealista e de galeria',
    era: 'Anos 30 – hoje',
    description:
      'A roupa como tela: estampas de artistas, formas esculturais, humor sofisticado. Cada peça é uma declaração — não de riqueza, mas de imaginário.',
    image:
      'https://images.pexels.com/photos/35024256/pexels-photo-35024256.jpeg?auto=compress&cs=tinysrgb&w=900',
    principles: ['Estampa artística', 'Forma escultural', 'Cor como gesto', 'Humor refinado'],
  },
  {
    key: 'safari-refinado',
    name: 'Safari Refinado',
    house: 'Tradição colonial revisitada',
    era: 'Anos 60 – hoje',
    description:
      'Cáqui, cinturão marcado, bolsos de fole: a estética da expedição tornada urbana e precisa. O espírito viajante sem o peso do costume.',
    image:
      'https://images.pexels.com/photos/14577038/pexels-photo-14577038.jpeg?auto=compress&cs=tinysrgb&w=900',
    principles: ['Cáqui preciso', 'Cinturão marcado', 'Bolso de fole', 'Linho e algodão firme'],
  },
  {
    key: 'tailleur-feminino',
    name: 'Tailleur Feminino',
    house: 'Tradição parisiense do tailleur',
    era: 'Anos 50 – hoje',
    description:
      'O conjunto de saia e paletó com cinto, bolsos aplicados e corrente de costura: a engenharia do tailleur como declaração de liberdade feminina.',
    image:
      'https://images.pexels.com/photos/20387329/pexels-photo-20387329.jpeg?auto=compress&cs=tinysrgb&w=900',
    principles: ['Paletó de saia', 'Corrente de costura', 'Tecido de langue', 'Postura como acessório'],
  },
];

export interface Fabric {
  name: string;
  family: string;
  behavior: string;
  drapes: number;
  weight: string;
  season: string;
  hex: string;
}

export const FABRICS: Fabric[] = [
  { name: 'Lã fria', family: 'Lã', behavior: 'Estruturada, respira bem', drapes: 3, weight: 'Média', season: 'Ano todo', hex: '#8B8378' },
  { name: 'Cádon', family: 'Lã', behavior: 'Macio, com caimento', drapes: 4, weight: 'Média-pesada', season: 'Outono/Inverno', hex: '#6B7B6E' },
  { name: 'Gabardine de algodão', family: 'Algodão', behavior: 'Firme, encorpada', drapes: 2, weight: 'Média', season: 'Ano todo', hex: '#B8A88A' },
  { name: 'Linho lavado', family: 'Linho', behavior: 'Leve, com textura natural', drapes: 3, weight: 'Leve', season: 'Primavera/Verão', hex: '#D8CBB4' },
  { name: 'Seda charmeuse', family: 'Seda', behavior: 'Fluída, brilho suave', drapes: 5, weight: 'Leve', season: 'Ano todo', hex: '#C9B8A8' },
  { name: 'Crepe de seda', family: 'Seda', behavior: 'Encorpada, matte', drapes: 4, weight: 'Média', season: 'Ano todo', hex: '#A8998A' },
  { name: 'Algodão egípcio', family: 'Algodão', behavior: 'Crisp, respirável', drapes: 2, weight: 'Leve', season: 'Primavera/Verão', hex: '#E8E0D4' },
  { name: 'Veludo de seda', family: 'Veludo', behavior: 'Profundo, reflete luz', drapes: 4, weight: 'Pesada', season: 'Outono/Inverno', hex: '#5C4A4A' },
  { name: 'Tweed de lã', family: 'Lã', behavior: 'Texturizado, robusto', drapes: 2, weight: 'Pesada', season: 'Outono/Inverno', hex: '#9B8E7E' },
  { name: 'Cashmere', family: 'Lã', behavior: 'Extremamente macio', drapes: 3, weight: 'Leve-média', season: 'Outono/Inverno', hex: '#C4B5A0' },
  { name: 'Cetim de seda', family: 'Seda', behavior: 'Brilhante, fluida', drapes: 5, weight: 'Leve', season: 'Ano todo', hex: '#BFA8A0' },
  { name: 'Denim japonês', family: 'Algodão', behavior: 'Rígido que amacia', drapes: 1, weight: 'Média-pesada', season: 'Ano todo', hex: '#5A6B8A' },
  { name: 'Musseline de lã', family: 'Lã', behavior: 'Leve e opaca, cai reto', drapes: 4, weight: 'Leve', season: 'Ano todo', hex: '#B5AC9C' },
  { name: 'Popeline de algodão', family: 'Algodão', behavior: 'Lisa, com corpo discreto', drapes: 2, weight: 'Leve', season: 'Ano todo', hex: '#EDEAE2' },
  { name: 'Lã de âmbar', family: 'Lã', behavior: 'Felpuda, aconchegante', drapes: 3, weight: 'Pesada', season: 'Inverno', hex: '#7A6A58' },
  { name: 'Organza de seda', family: 'Seda', behavior: 'Transparente e estruturada', drapes: 2, weight: 'Leve', season: 'Primavera/Verão', hex: '#E8E4DC' },
  { name: 'Cetim duchesse', family: 'Seda', behavior: 'Brilho profundo, corpo firme', drapes: 3, weight: 'Média-pesada', season: 'Ano todo', hex: '#C8B8B8' },
  { name: 'Lona encerada', family: 'Algodão', behavior: 'Rígida, resistente à água', drapes: 1, weight: 'Pesada', season: 'Ano todo', hex: '#6E6A58' },
  { name: 'Tricô de ráfia', family: 'Fio', behavior: 'Textura aberta, verão', drapes: 2, weight: 'Leve', season: 'Primavera/Verão', hex: '#D4C098' },
  { name: 'Camurça de algodão', family: 'Algodão', behavior: 'Macia, fosca, delicada', drapes: 3, weight: 'Média', season: 'Outono/Inverno', hex: '#9C8B78' },
  { name: 'Tafetá de seda', family: 'Seda', behavior: 'Estruturada, com brilho seco', drapes: 2, weight: 'Média', season: 'Ano todo', hex: '#C0B0A0' },
  { name: 'Jérsei de lã merino', family: 'Lã', behavior: 'Elástico, acompanha o corpo', drapes: 4, weight: 'Leve-média', season: 'Ano todo', hex: '#8A8478' },
  { name: 'Piquet de algodão', family: 'Algodão', behavior: 'Texturado, respirável', drapes: 2, weight: 'Média', season: 'Primavera/Verão', hex: '#DCD4C4' },
];

export interface Silhouette {
  name: string;
  description: string;
  works: string;
  image: string;
}

export const SILHOUETTES: Silhouette[] = [
  {
    name: 'Linha A',
    description: 'Ombro definido, alargamento suave até a barra.',
    works: 'Equilibra a proporção em qualquer corpo; alonga quando o comprimento é certo.',
    image: 'https://images.pexels.com/photos/1066171/pexels-photo-1066171.jpeg?auto=compress&cs=tinysrgb&w=700',
  },
  {
    name: 'Retilínea',
    description: 'Coluna vertical contínua, ombro natural.',
    works: 'Base do minimalismo; funciona com tecidos com corpo.',
    image: 'https://images.pexels.com/photos/24972993/pexels-photo-24972993.jpeg?auto=compress&cs=tinysrgb&w=700',
  },
  {
    name: 'Ampla',
    description: 'Volume generoso e uniforme do ombro à barra.',
    works: 'Precisa de ancoragem: punho, cinto ou comprimento para não sumir com o corpo.',
    image: 'https://images.pexels.com/photos/19809164/pexels-photo-19809164.jpeg?auto=compress&cs=tinysrgb&w=700',
  },
  {
    name: 'Envolvente',
    description: 'Cruzamento frontal que amarra ao corpo.',
    works: 'Ajusta-se a proporções variadas sem moldes rígidos.',
    image: 'https://images.pexels.com/photos/41398116/pexels-photo-41398116.jpeg?auto=compress&cs=tinysrgb&w=700',
  },
];

export interface Palette {
  name: string;
  description: string;
  colors: string[];
}

export const PALETTES: Palette[] = [
  { name: 'Paris à Nuit', description: 'O preto absoluto e seus reflexos.', colors: ['#0A0A0A', '#2B2B2B', '#4A4A4A', '#8C8C8C', '#D9D9D9'] },
  { name: 'Herança Toscana', description: 'Terracota, oliva e palha dourada.', colors: ['#7A4A2B', '#A67B5B', '#8A8B5C', '#C9B88C', '#E8DCC8'] },
  { name: 'Jardim de Inverno', description: 'Verdes profundos e neutros frios.', colors: ['#1F2E24', '#3D5245', '#6B7B6E', '#B8C0B4', '#EDF0EA'] },
  { name: 'Marée', description: 'Azuis de porto, do navy ao moss.', colors: ['#16233A', '#2C4A6E', '#5A7A9B', '#9BB0C4', '#D8E0E8'] },
  { name: 'Sobrado', description: 'Bruns quentes e caramelo de tabaco.', colors: ['#3E2B22', '#6B4A35', '#9B7057', '#C4A482', '#E3D3BC'] },
  { name: 'Fleur de Sel', description: 'Off-whites, cru e dourado pálido.', colors: ['#F5F1EA', '#E8DFD0', '#D6C6A8', '#BFA88C', '#8C7B66'] },
  { name: 'Bordeaux Impérial', description: 'Vinhos profundos e rosa antigo.', colors: ['#4A1A24', '#7A2A3A', '#A86070', '#D0A8B0', '#EFDDE2'] },
  { name: 'Côte d’Azur', description: 'Azuis claros, branco solar e dourado.', colors: ['#1E4A6E', '#4A80A8', '#88B0CC', '#DCE8F0', '#F4F0E6'] },
  { name: 'Orquídea de Estufa', description: 'Roxos profundos e lilases esfumados.', colors: ['#3A2840', '#5C4470', '#8A78A0', '#BCAEC8', '#EAE4F0'] },
  { name: 'Debutante', description: 'Rosas pálidos, pêssego e creme.', colors: ['#E8D0CC', '#D8B0A8', '#C09088', '#A87870', '#F5EDE8'] },
  { name: 'Vert Empire', description: 'Verdes oliva e dourado envelhecido.', colors: ['#3A4028', '#5C6440', '#8A8860', '#BCB488', '#ECE8D8'] },
  { name: 'Noir et Or', description: 'Preto profundo com dourado metálico.', colors: ['#0A0A0A', '#1A1815', '#8C7248', '#C9B48A', '#E8DCC0'] },
  { name: 'Sahara', description: 'Areias, camelo e bruno tostado.', colors: ['#8A6844', '#A8885E', '#C8AC80', '#E0CCA4', '#F5EDE0'] },
];

export interface StyleDNA {
  key: string;
  label: string;
  description: string;
}

export const STYLE_DNAS: StyleDNA[] = [
  { key: 'classica', label: 'Clássica', description: 'Estrutura, tradição e peças permanentes.' },
  { key: 'minimal', label: 'Minimalista', description: 'Corte limpo, paleta contida, zero ruído.' },
  { key: 'dramatica', label: 'Dramática', description: 'Volume, contraste e presença máxima.' },
  { key: 'romantica', label: 'Romântica', description: 'Texturas suaves, estampas, movimento.' },
  { key: 'urbana', label: 'Urbana', description: 'Códigos do esportivo elevados ao luxo.' },
  { key: 'criativa', label: 'Criativa', description: 'Mistura autoral, camadas, experimentação.' },
];
