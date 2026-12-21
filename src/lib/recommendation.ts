import type { StyleProfile } from './types';

export interface LookInput {
  occasion: string;
  climate: string;
  season: string;
}

export interface LookItem {
  slot: string;
  label: string;
  detail: string;
}

export interface LookSuggestion {
  name: string;
  direction: string;
  palette: string[];
  items: LookItem[];
  notes: string[];
  styleDna: Record<string, string>;
}

interface Direction {
  name: string;
  base: string;
  baseDetail: string;
  layer: string;
  layerDetail: string;
  footwear: string;
  footwearDetail: string;
  accessory: string;
  accessoryDetail: string;
  paletteMood: string;
  fabrics: string[];
  note: string;
}

interface OccasionRule {
  key: string;
  directions: Direction[];
}

const OCCASION_RULES: OccasionRule[] = [
  {
    key: 'trabalho',
    directions: [
      {
        name: 'Alfaiataria Clássica',
        base: 'Terno de duas peças',
        baseDetail: 'em lã fria, ombro desenhado e barra de calça com um vinco marcado',
        layer: 'Camisa de popeline',
        layerDetail: 'em tom claro da paleta, punho francês fechado com botão de madrepérola',
        footwear: 'Scarpin ou Derby de couro liso',
        footwearDetail: 'na cor mais escura da paleta, com sola fina',
        accessory: 'Bolsa estruturada de alça média',
        accessoryDetail: 'em couro liso, cabendo A4, com ferragens discretas',
        paletteMood: 'Azul de Porto',
        fabrics: ['Lã fria', 'Algodão egípcio', 'Crepe de seda'],
        note: 'O ajuste do ombro define tudo: o molde deve resolver ali antes do resto.',
      },
      {
        name: 'Autoridade Suave',
        base: 'Calça de corte reto + blusa de seda',
        baseDetail: 'calça de cintura alta em crepe, com blusa de seda por dentro da cintura',
        layer: 'Blazer de linha reta e comprimento longuette',
        layerDetail: 'aberto, em textura que contraste com a blusa — lã fria sobre seda',
        footwear: 'Mocassim de couro com salto baixo',
        footwearDetail: 'em tom neutro profundo, confortável para o dia inteiro',
        accessory: 'Lenço de seda no pescoço ou na bolsa',
        accessoryDetail: 'estampa pequena que puxe um tom da paleta',
        paletteMood: 'Fleur de Sel',
        fabrics: ['Crepe de seda', 'Lã fria', 'Cashmere'],
        note: 'A autoridade aqui vem do contraste de texturas, não do rigor.',
      },
      {
        name: 'Criativa Estruturada',
        base: 'Saia midi plissada',
        baseDetail: 'plissê em tom profundo, movimento controlado, com blusa justa de gola alta',
        layer: 'Cardigã de tricô fino',
        layerDetail: 'fechado com uma única joia, ou amarrado nos ombros',
        footwear: 'Bota de cano curto com salto médio',
        footwearDetail: 'em couro fosco, da mesma temperatura de cor da saia',
        accessory: 'Brinco escultórico único',
        accessoryDetail: 'peça de ateliê que substitui qualquer outro adorno',
        paletteMood: 'Jardim de Inverno',
        fabrics: ['Cashmere', 'Crepe de seda', 'Lã fria'],
        note: 'O plissado alonga a linha vertical: deixe a barra no meio da canela.',
      },
      {
        name: 'Minimalismo Executivo',
        base: 'Vestido reto de manga longa',
        baseDetail: 'em crepe encorpado, comprimento no joelho, zero ornamento',
        layer: 'Sobretudo curto enrolado',
        layerDetail: 'amarrado à frente, mangas compridas dobradas uma vez',
        footwear: 'Mule de couro com salto bloco',
        footwearDetail: 'tom exatamente igual ao do vestido — monograma cromático',
        accessory: 'Pasta ou tote minimalista',
        accessoryDetail: 'sem logo aparente, couro encerado',
        paletteMood: 'Preto Absoluto',
        fabrics: ['Crepe de seda', 'Lã fria', 'Algodão egípcio'],
        note: 'Com uma peça só, o caimento precisa ser impecável: vale o ajuste sob medida.',
      },
    ],
  },
  {
    key: 'jantar',
    directions: [
      {
        name: 'Glamour Clássico',
        base: 'Vestido midi de cetim',
        baseDetail: 'cetim de seda com decote enviesado, caimento fluido sobre o corpo',
        layer: 'Xale ou estola de seda',
        layerDetail: 'na cor de destaque da paleta, drapeado nos braços',
        footwear: 'Scarpin de salto fino',
        footwearDetail: 'metálico ou no tom mais profundo da paleta',
        accessory: 'Bolsa de mão rígida e brincos pendentes',
        accessoryDetail: 'ferragens douradas envelhecidas, pedra única no brinco',
        paletteMood: 'Vinho e Rosa Antigo',
        fabrics: ['Cetim de seda', 'Seda charmeuse', 'Veludo de seda'],
        note: 'O viés do decote acompanha a linha da clavícula: ajuste sob medida faz diferença real aqui.',
      },
      {
        name: 'Terno Noturno',
        base: 'Blazer de veludo sobre sutiã de renda ou body',
        baseDetail: 'veludo na cor mais profunda da paleta, com calça de corte cigarette',
        layer: 'Nenhuma — o blazer é a peça e a camada ao mesmo tempo',
        layerDetail: 'fechado com um único ponto, punho dobrado uma vez',
        footwear: 'Sandália de tiras finas',
        footwearDetail: 'salto bloco médio para jantares longos em pé',
        accessory: 'Colar de corrente curta em metal escovado',
        accessoryDetail: 'uma peça só, no osso do esterno',
        paletteMood: 'Preto Absoluto',
        fabrics: ['Veludo de seda', 'Crepe de seda', 'Lã fria'],
        note: 'O veludo absorve luz: em fotos de noite, a cor fica mais profunda do que à luz do dia.',
      },
      {
        name: 'Elegância Descontraída',
        base: 'Calça de linho de corte ampla + camisa de seda',
        baseDetail: 'linho lavado em tom claro, camisa por dentro com mangas dobradas',
        layer: 'Blazer sem forro de linho',
        layerDetail: 'jogado sobre os ombros, sem fechar',
        footwear: 'Sandália rasteira de couro trançado',
        footwearDetail: 'ou alpargata de couro nobuck, para jantares na areia ou calçada',
        accessory: 'Cesto estruturado ou clutch de palha com detalhe dourado',
        accessoryDetail: 'textura natural que conversa com o linho',
        paletteMood: 'Herança Toscana',
        fabrics: ['Linho lavado', 'Seda charmeuse', 'Cetim de seda'],
        note: 'O amassado do linho é parte da estética — escolha corte ampla para que isso jogue a favor.',
      },
      {
        name: 'Drama Romântico',
        base: 'Vestido longo com saia fluida',
        baseDetail: 'crepe de seda com recortes ou babados assimétricos, movimento em cada passo',
        layer: 'Jaqueta de couro amaciado',
        layerDetail: 'crocada sobre os ombros, quebra o romântico com atitude',
        footwear: 'Bota de salto alto com bico fino',
        footwearDetail: 'em couro liso, sob a saia longa apenas o bico aparece',
        accessory: 'Headband ou presilha de metal',
        accessoryDetail: 'cabelo recolhido para destacar o recorte do vestido',
        paletteMood: 'Vinho e Rosa Antigo',
        fabrics: ['Crepe de seda', 'Cetim de seda', 'Veludo de seda'],
        note: 'Com saia fluida, o comprimento deve beijar o peito do pé: a barra é o acabamento do look.',
      },
    ],
  },
  {
    key: 'cocktail',
    directions: [
      {
        name: 'Little Black Dress Revisitado',
        base: 'Vestido preto curto com detalhe estrutural',
        baseDetail: 'ombro estruturado, decote um só (V ou enviesado), comprimento acima do joelho',
        layer: 'Blazer de paetê discreto ou bomber de cetim',
        layerDetail: 'para a chegada, retirado durante o evento',
        footwear: 'Sandália de lâmina com salto fino',
        footwearDetail: 'nude ou preto, alonga a perna',
        accessory: 'Clutch rígido e anel largo',
        accessoryDetail: 'metal polido, sem pedras — o brilho fica por conta do paetê',
        paletteMood: 'Preto Absoluto',
        fabrics: ['Crepe de seda', 'Cetim de seda', 'Seda charmeuse'],
        note: 'Preto em peça curta pede tecido com corpo: o crepe segura a estrutura sem forro pesado.',
      },
      {
        name: 'Cor Total',
        base: 'Conjunto em cor única saturada',
        baseDetail: 'blusa e calça (ou saia) no mesmo tom vivo, texturas diferentes entre si',
        layer: 'Nenhuma — ou uma terceira peça no tom exato',
        layerDetail: 'casaco de corte reto, se o local for climatizado',
        footwear: 'Scarpin ou sandália no tom exato do conjunto',
        footwearDetail: 'monograma cromático total, do pescoço ao pé',
        accessory: 'Bolsa pequena em cor contrastante ou dourada',
        accessoryDetail: 'o único ponto fora do monograma',
        paletteMood: 'Vinho e Rosa Antigo',
        fabrics: ['Crepe de seda', 'Lã fria', 'Cetim de seda'],
        note: 'Em cor total, mescle texturas (matte + brilho) para não achatar a silhueta.',
      },
      {
        name: 'Tuxedo Dress Code',
        base: 'Smoking feminino de gola satinada',
        baseDetail: 'lã fria com lapela de cetim, calça de corte reto ou versão vestido',
        layer: 'Nenhuma — a construção interna do smoking é a peça',
        layerDetail: 'punho com botões de madrepérola pretos',
        footwear: 'Oxford de couro verniz ou sandália de salto',
        footwearDetail: 'verniz preto é o código clássico do smoking',
        accessory: 'Relógio fino de couro preto',
        accessoryDetail: 'substitui pulseiras; discrição é o código do tuxedo',
        paletteMood: 'Preto Absoluto',
        fabrics: ['Lã fria', 'Crepe de seda', 'Veludo de seda'],
        note: 'O smoking é alfaiataria de precisão: o comprimento da manga deve mostrar 1 cm de punho.',
      },
    ],
  },
  {
    key: 'dia',
    directions: [
      {
        name: 'Easy Chic Urbano',
        base: 'Calça reta de sarja + camiseta de algodão de fio longo',
        baseDetail: 'sarja com caimento de alfaiataria, camiseta impecável, barra dobrada uma vez',
        layer: 'Jaqueta de couro amaciado ou trench leve',
        layerDetail: 'peça de caráter que carrega o look',
        footwear: 'Tênis de couro liso branco',
        footwearDetail: 'minimalista, sem logos aparentes',
        accessory: 'Crossbody pequeno de couro',
        accessoryDetail: 'mão livre, couro que melhora com o uso',
        paletteMood: 'Terra e Tabaco',
        fabrics: ['Gabardine de algodão', 'Denim japonês', 'Linho lavado'],
        note: 'O luxo aqui está na qualidade invisível: fio do algodão, acabamento da sarja.',
      },
      {
        name: 'Camadas Confortáveis',
        base: 'Calça jogger de tecido nobre + tricô de gola alta',
        baseDetail: 'gode de lã com cintura amarrada, tricô cashmere no tom adjacente',
        layer: 'Casaco envelope de lã',
        layerDetail: 'envolvente, cinto da própria peça amarrado solto',
        footwear: 'Botinha Chelsea de couro avelã',
        footwearDetail: 'canolete fina, com meia da mesma cor da calça',
        accessory: 'Cachecol de cashmere grande',
        accessoryDetail: 'na cor de destaque da paleta, enrolado uma única vez',
        paletteMood: 'Jardim de Inverno',
        fabrics: ['Cashmere', 'Lã fria', 'Crepe de seda'],
        note: 'Conforto de elite: o que parece "de casa" vira sofisticação quando a fibra é nobre e o caimento é certo.',
      },
      {
        name: 'Vestido e Tênis',
        base: 'Vestido de algodão com estampa discreta',
        baseDetail: 'corte A ou reto, comprimento no joelho, mangas curtas',
        layer: 'Cardigã oversized ou jaqueta jeans japonesa',
        layerDetail: 'aberto, para o movimento do dia',
        footwear: 'Tênis de lona ou couro branco',
        footwearDetail: 'com meias invisíveis da cor da pele ou do vestido',
        accessory: 'Cinto fino de couro trançado',
        accessoryDetail: 'marca a cintura e dá acabamento ao algodão',
        paletteMood: 'Fleur de Sel',
        fabrics: ['Algodão egípcio', 'Denim japonês', 'Linho lavado'],
        note: 'O vestido de algodão vive de lavagens: escolha peça que melhore amassada.',
      },
      {
        name: 'Look Monocromático de Fim de Tarde',
        base: 'Conjunto de moletom de fio grosso',
        baseDetail: 'moletom de lã tecida, mesma cor de cima a baixo, corte folgado mas definido',
        layer: 'Trench clássico de gabardine',
        layerDetail: 'aberto, cinto amarrado atrás — o código da peça',
        footwear: 'Tênis de couro ou mocassim macio',
        footwearDetail: 'couro caramelo, meia curta da cor do conjunto',
        accessory: 'Bolsa de lona encerada com detalhes de couro',
        accessoryDetail: 'utilitária mas com ferragem dourada envelhecida',
        paletteMood: 'Terra e Tabaco',
        fabrics: ['Cashmere', 'Gabardine de algodão', 'Lã fria'],
        note: 'Monocromático em tom terra é o truque mais fácil de sofisticação sem esforço.',
      },
    ],
  },
  {
    key: 'cafe',
    directions: [
      {
        name: 'Café em Alfaiataria Leve',
        base: 'Calça de linho com dobra + blusa de tricô fino',
        baseDetail: 'linho em tom cru, tricô no tom adjacente, por dentro na frente',
        layer: 'Blazer de linho sem estrutura',
        layerDetail: 'dançando sobre o corpo, mangas dobradas',
        footwear: 'Sandalia de couro de tiras ou loafer',
        footwearDetail: 'couro claro, salto baixíssimo',
        accessory: 'Óculos de acetato tortoise e bolsa de mão',
        accessoryDetail: 'acetato puxa o tom do couro; bolsa pequena, de mão',
        paletteMood: 'Fleur de Sel',
        fabrics: ['Linho lavado', 'Cashmere', 'Algodão egípcio'],
        note: 'A leveza do linho é a estética: se amarrou, ficou errado.',
      },
      {
        name: 'Urbano Assinatura',
        base: 'Saia de couro ecológico ou calça de couro amaciado',
        baseDetail: 'couro macio, corte reto, com blusa de malha justa',
        layer: 'Trench de gabardine clássico',
        layerDetail: 'cinto amarrado, gola erguida — a pose do look',
        footwear: 'Bota de cano médio com salto médio',
        footwearDetail: 'couro preto fosco, meia calça escura',
        accessory: 'Gloves curtos de couro ou bolsa estruturada pequena',
        accessoryDetail: 'metal dourado envelhecido, fecho de arco',
        paletteMood: 'Preto Absoluto',
        fabrics: ['Lã fria', 'Gabardine de algodão', 'Crepe de seda'],
        note: 'O couro amaciado acompanha o corpo com o uso — peça que melhora, não que envelhece.',
      },
    ],
  },
  {
    key: 'viagem',
    directions: [
      {
        name: 'Viagem Sem Vinco',
        base: 'Calça wide leg de crepe + camiseta de seda',
        baseDetail: 'crepe não amassa: chega ao destino impecável; seda na parte de cima',
        layer: 'Casaco reversível de lã',
        layerDetail: 'duas cores em uma peça, serve de travesseiro no voo',
        footwear: 'Slip-on de couro ou tênis macio',
        footwearDetail: 'fácil de tirar na segurança do aeroporto',
        accessory: 'Bolsa grande com fecho seguro + echarpe de seda',
        accessoryDetail: 'a echarpe vira manta, almofada ou acabamento do look',
        paletteMood: 'Azul de Porto',
        fabrics: ['Crepe de seda', 'Lã fria', 'Cashmere'],
        note: 'Regra do viajante: cada peça deve combinar com pelo menos outras duas da mala.',
      },
      {
        name: 'Exploração Urbana',
        base: 'Calça cargo de gabardine + blusa de algodão com proteção UV',
        baseDetail: 'gabardine firme, bolsos funcionais de verdade, blusa respirável',
        layer: 'Jaqueta leve corta-vento de tecido técnico',
        layerDetail: 'dobrada dentro da própria bolsa, cor neutra profunda',
        footwear: 'Tênis de caminhada de couro ou mesh premium',
        footwearDetail: 'silencioso, com solado que absorve impacto',
        accessory: 'Cinto de dinheiro fino e boné de aba curta',
        accessoryDetail: 'boné em tom da paleta — proteção e estilo',
        paletteMood: 'Jardim de Inverno',
        fabrics: ['Gabardine de algodão', 'Linho lavado', 'Denim japonês'],
        note: 'Bolso funcional é detalhe de design, não obstáculo: bolsos na altura da mão, fechados.',
      },
    ],
  },
  {
    key: 'celebracao',
    directions: [
      {
        name: 'Festa de Dia',
        base: 'Vestido ou conjunto midi em cor clara',
        baseDetail: 'seda ou crepe leve, estampa discreta ou cor plena, movimento na saia',
        layer: 'Nenhuma — ou bolero curto de tricô',
        layerDetail: 'se a cerimônia for ao ar livre no fim da tarde',
        footwear: 'Scarpin ou sandália de salto médio',
        footwearDetail: 'confortável para ficar em pé; tira no tornozelo ajuda',
        accessory: 'Brincos de pedra clara e clutch macio',
        accessoryDetail: 'pedra em tom da paleta; clutch de tecido, não de couro rígido',
        paletteMood: 'Fleur de Sel',
        fabrics: ['Seda charmeuse', 'Crepe de seda', 'Cetim de seda'],
        note: 'Em celebrações de dia, tecidos leves brilham mais que bordados pesados.',
      },
      {
        name: 'Festa de Noite Longa',
        base: 'Vestido longo de paetê discreto ou veludo',
        baseDetail: 'paetê pequeno costurado em seda (não plástico), ou veludo profundo',
        layer: 'Nada — ou sobretudo de seda por cima para sair',
        layerDetail: 'casaco de seda encharcada, da cor da paleta mais escura',
        footwear: 'Sandália de salto fino com tiras',
        footwearDetail: 'salto de 8–10 cm com plataforma frontal discreta para a durabilidade',
        accessory: 'Clutch pequeno e max brinco',
        accessoryDetail: 'uma das duas coisas em metal dourado, não as duas',
        paletteMood: 'Vinho e Rosa Antigo',
        fabrics: ['Veludo de seda', 'Cetim de seda', 'Crepe de seda'],
        note: 'Para festa longa: teste o calçado em pé por 20 minutos antes do dia.',
      },
    ],
  },
  {
    key: 'casa',
    directions: [
      {
        name: 'Luxo Tátil',
        base: 'Conjunto de cashmere macio',
        baseDetail: 'calça de moletom de lã e tricô de gola alta, mesma cor adjacente',
        layer: 'Robe de seda ou casaquetao de tricô grosso',
        layerDetail: 'a camada que transforma "em casa" em "recebendo em casa"',
        footwear: 'Pantufa de couro com sola firme',
        footwearDetail: 'couro exterior, lã interior',
        accessory: 'Faixa de cabelo de seda',
        accessoryDetail: 'cabelo preso sem elástico que quebre o fio',
        paletteMood: 'Fleur de Sel',
        fabrics: ['Cashmere', 'Seda charmeuse', 'Algodão egípcio'],
        note: 'O luxo em casa é tátil: fio longo, trama fechada, costura que não incomoda na pele.',
      },
      {
        name: 'Domingo em Camadas',
        base: 'Camiseta de algodão de fio longo + calça de linho larga',
        baseDetail: 'algodão impecável, linho com caimento amplo, cintura elástica fina',
        layer: 'Cardigã oversized de lã',
        layerDetail: 'que serve de manta nos pés frios da tarde',
        footwear: 'Meia grossa ou pantufa de tricô',
        footwearDetail: 'meia de lã fria, cano dobrado',
        accessory: 'Nenhum — ou anel fino que você esquece que está usando',
        accessoryDetail: 'peça de dormir: nada que marque a pele',
        paletteMood: 'Terra e Tabaco',
        fabrics: ['Algodão egípcio', 'Linho lavado', 'Cashmere'],
        note: 'Em casa, a medida do luxo é: nada que você queira tirar ao sentar.',
      },
    ],
  },
];

const CLIMATE_ADJUSTMENTS: Record<string, { fabrics: string[]; layer?: string; layerDetail?: string; note: string }> = {
  Calor: {
    fabrics: ['Linho lavado', 'Algodão egípcio', 'Seda charmeuse'],
    note: 'Calor: priorize fibras que respiram (linho, algodão, seda leve) e cortes que deixam o ar circular — nada de forro pesado.',
  },
  Ameno: {
    fabrics: [],
    note: 'Clima ameno: a camada vale como gesto de estilo, não como defesa — é o melhor clima para experimentar texturas.',
  },
  Frio: {
    fabrics: ['Cashmere', 'Lã fria', 'Veludo de seda'],
    layer: 'Casaco de lã como camada final',
    layerDetail: 'sobretudo ou casaco envelope por cima de tudo, na cor mais escura da paleta',
    note: 'Frio: construa em camadas finas (lã fina > uma peça grossa) — melhor caimento e controle térmico.',
  },
  Chuva: {
    fabrics: ['Gabardine de algodão', 'Lã fria', 'Denim japonês'],
    layer: 'Terceira peça impermeável de linha',
    layerDetail: 'trench de gabardine ou jaqueta de lona encerada — proteção com cara de alfaiataria',
    note: 'Chuva: gabardine e lona encerada protegem com elegância; evite seda e camurça expostas.',
  },
};

const SEASON_NOTE: Record<string, string> = {
  Primavera: 'Primavera: a estação pede transição — peças leves com uma camada sempre na bolsa.',
  Verão: 'Verão: cores claras e tecidos secos; se usar cor plena, equilíbre com acessório neutro.',
  Outono: 'Outono: a estação das camadas e dos tons terra — o melhor momento para texturas.',
  Inverno: 'Inverno: profundidade cromática e lãs nobres; o comprimento das peças deve cobrir o que o frio pede.',
};

function bodyNotes(prof: StyleProfile | null): string[] {
  if (!prof) return [];
  const out: string[] = [];
  const h = (prof.height_band || '').toLowerCase();
  if (h.includes('compact') || h.includes('baix')) {
    out.push('Sua linha vertical (compacta): tom contínuo de calça ao calçado alonga a silhueta — evite quebras de cor no tornozelo.');
    out.push('Comprimentos: peças com barra acima do tornozelo e ponto de vazamento alto (cintura) funcionam melhor para você.');
  }
  if (h.includes('along') || h.includes('alt')) {
    out.push('Sua linha vertical (alongada): você pode quebrar cores, usar volumes amplos e barras longas sem encurtar a silhueta.');
  }
  const p = (prof.proportions || '').toLowerCase();
  if (p.includes('ombro')) out.push('Seu equilíbrio de ombros: decotes que abrem o colo e mangas com estrutura leve equilibram a leitura da parte superior.');
  if (p.includes('cintura')) out.push('Sua definição de cintura é um ativo: marque com recorte, cinto fino ou modelagem envolvente.');
  if (p.includes('tenco') || p.includes('tronco')) out.push('Troco longo: blusas por dentro da calça e cintura alta ajustam a proporção da parte de baixo.');
  if (p.includes('perna')) out.push('Pernas longas: saias e calças de qualquer comprimento funcionam — invista no acabamento do calçado.');
  const f = (prof.fit_priorities || '').toLowerCase();
  if (f.includes('ombro')) out.push('Sua prioridade de caimento (ombro): resolva o ajuste ali antes de qualquer outro ponto da peça.');
  if (f.includes('manga')) out.push('Sua prioridade de caimento (manga): peça manga sob medida — o comprimento certo termina no ponto do punho.');
  if (f.includes('barra')) out.push('Sua prioridade de caimento (barra): defina o comprimento com o calçado que será usado, não descalço.');
  if (f.includes('cintura')) out.push('Sua prioridade de caimento (cintura): prefira cinturas confortáveis e use cintos como ajuste, não como aperto.');
  if (f.includes('decote')) out.push('Sua prioridade de caimento (decote): o colo é o ponto de partida da peça — todo o resto se subordina a ele.');
  if (f.includes('quadril')) out.push('Sua prioridade de caimento (quadril): cortes retos e tecidos com corpo passam limpos; evite marcas apertadas.');
  if (prof.body_notes) out.push(`Do seu perfil: ${prof.body_notes}`);
  return out;
}

function pickPalette(mood: string, prof: StyleProfile | null, seed: number): string[] {
  const MOODS: Record<string, string[]> = {
    'Preto Absoluto': ['#0A0A0A', '#2B2B2B', '#4A4A4A', '#C9C9C9'],
    'Terra e Tabaco': ['#3E2B22', '#6B4A35', '#9B7057', '#E3D3BC'],
    'Jardim de Inverno': ['#1F2E24', '#3D5245', '#6B7B6E', '#EDF0EA'],
    'Azul de Porto': ['#16233A', '#2C4A6E', '#9BB0C4', '#D8E0E8'],
    'Fleur de Sel': ['#F5F1EA', '#E8DFD0', '#BFA88C', '#8C7B66'],
    'Vinho e Rosa Antigo': ['#4A2830', '#7A4A52', '#B08888', '#E8D5D0'],
    'Herança Toscana': ['#7A4A2B', '#A67B5B', '#C9B88C', '#E8DCC8'],
  };
  if (prof?.palette) {
    const profPalette = PALETTE_LOOKUP[prof.palette];
    if (profPalette && seed % 3 !== 0) return profPalette;
  }
  return MOODS[mood] || MOODS['Fleur de Sel'];
}

const PALETTE_LOOKUP: Record<string, string[]> = {
  'Paris à Nuit': ['#0A0A0A', '#2B2B2B', '#4A4A4A', '#8C8C8C', '#D9D9D9'],
  'Herança Toscana': ['#7A4A2B', '#A67B5B', '#8A8B5C', '#C9B88C', '#E8DCC8'],
  'Jardim de Inverno': ['#1F2E24', '#3D5245', '#6B7B6E', '#B8C0B4', '#EDF0EA'],
  Marée: ['#16233A', '#2C4A6E', '#5A7A9B', '#9BB0C4', '#D8E0E8'],
  Sobrado: ['#3E2B22', '#6B4A35', '#9B7057', '#C4A482', '#E3D3BC'],
  'Fleur de Sel': ['#F5F1EA', '#E8DFD0', '#D6C6A8', '#BFA88C', '#8C7B66'],
};

function occasionKey(occasion: string): string {
  const o = occasion.toLowerCase();
  if (o.includes('trabalho') || o.includes('reunião') || o.includes('corporativo')) return 'trabalho';
  if (o.includes('jantar')) return 'jantar';
  if (o.includes('cocktail') || o.includes('coquetel')) return 'cocktail';
  if (o.includes('café') || o.includes('cafe')) return 'cafe';
  if (o.includes('viagem')) return 'viagem';
  if (o.includes('celebra') || o.includes('festa')) return 'celebracao';
  if (o.includes('casa')) return 'casa';
  return 'dia';
}

export function buildLookSuggestion(
  input: LookInput,
  prof: StyleProfile | null,
  seed = 0,
): LookSuggestion {
  const rule = OCCASION_RULES.find((r) => r.key === occasionKey(input.occasion)) || OCCASION_RULES[3];
  const dir = rule.directions[seed % rule.directions.length];

  const climate = CLIMATE_ADJUSTMENTS[input.climate] || CLIMATE_ADJUSTMENTS.Ameno;

  const fabricFromDir = dir.fabrics[seed % dir.fabrics.length];
  const fabricAlt = dir.fabrics[(seed + 1) % dir.fabrics.length];
  const climateFabric = climate.fabrics.length
    ? climate.fabrics[seed % climate.fabrics.length]
    : fabricAlt;

  const palette = pickPalette(dir.paletteMood, prof, seed);

  const items: LookItem[] = [
    { slot: 'base', label: dir.base, detail: `${dir.baseDetail}. Alternativa de fibra: ${climateFabric}.` },
    {
      slot: 'camada',
      label: climate.layer || dir.layer,
      detail: climate.layer ? climate.layerDetail ?? '' : `${dir.layerDetail}.`,
    },
    { slot: 'calcado', label: dir.footwear, detail: `${dir.footwearDetail}.` },
    { slot: 'acessorio', label: dir.accessory, detail: `${dir.accessoryDetail}.` },
  ];

  const notes = [
    `Direção "${dir.name}": ${dir.note}`,
    climate.note,
    SEASON_NOTE[input.season] || '',
    ...bodyNotes(prof),
  ].filter(Boolean);

  return {
    name: `${dir.name} · ${dir.paletteMood}`,
    direction: dir.name,
    palette,
    items,
    notes,
    styleDna: {
      Ocasiao: input.occasion,
      Clima: input.climate,
      Estacao: input.season,
      Paleta: dir.paletteMood,
      Direcao: prof?.style_direction || dir.name,
    },
  };
}

export interface DesignSuggestion {
  silhouette: string;
  fabric: string;
  neckline: string;
  sleeve: string;
  length: string;
  palette: string[];
  notes: string[];
}

const CATEGORY_SPEC: Record<string, { silhouette: string; lengths: string[]; construction: string[] }> = {
  Vestido: {
    silhouette: 'Envolvente',
    lengths: ['Midi (meio da canela)', 'Longa (peito do pé)', 'Acima do joelho'],
    construction: ['Forro de seda para o vestido deslizar sobre o corpo', 'Fecho invisível no costado lateral'],
  },
  Blusa: {
    silhouette: 'Retilínea',
    lengths: ['No quadril', 'Cropped no ponto da cintura', 'Longa sobre o quadril'],
    construction: ['Ombro com reforço interno discreto', 'Barra da manga com fenda na altura do osso'],
  },
  'Calça': {
    silhouette: 'Retilínea',
    lengths: ['No tornozelo', 'Com dobra de 4 cm', 'Longa tocando o pé'],
    construction: ['Cós com entretela firme para não deformar', 'Bolso embutido no costado (sem carteira marcando)'],
  },
  'Saia': {
    silhouette: 'Linha A',
    lengths: ['Midi (meio da canela)', 'No joelho', 'Longa com fenda discreta'],
    construction: ['Cós reta ou com elástico fino embutido', 'Forro até a metade para o movimento certo'],
  },
  'Casaco / Blazer': {
    silhouette: 'Ampla',
    lengths: ['No quadril', 'Longuette (meio da coxa)', 'Curta no cós da calça'],
    construction: ['Ombro com muleca de lã fina (estrutura sem rigidez)', 'Forro em seda para vestir sobre seda sem enganchar'],
  },
  'Palito / Trench': {
    silhouette: 'Linha A',
    lengths: ['Meio da canela (trench clássico)', 'No joelho (trench curto)', 'No tornozelo (sobretudo)'],
    construction: ['Costura do ombro dupla (suporta o peso da gabardine)', 'Fivela e cinto da própria peça, com passantes reforçados'],
  },
};

export function buildDesignSuggestion(prof: StyleProfile | null, category: string, seed = 0): DesignSuggestion {
  const spec = CATEGORY_SPEC[category] || CATEGORY_SPEC['Blusa'];
  const paletteNames = ['Paris à Nuit', 'Herança Toscana', 'Jardim de Inverno', 'Marée', 'Sobrado', 'Fleur de Sel'];
  const profPalette = prof?.palette ? PALETTE_LOOKUP[prof.palette] : null;
  const palette = profPalette && seed % 2 === 0 ? profPalette : PALETTE_LOOKUP[paletteNames[seed % paletteNames.length]];

  const necklines = ['Decote V mediano', 'Decote redondo profundo', 'Gola alta estruturada', 'Decote enviesado', 'Decote nadador'];
  const sleeves = ['Manga longa justa', 'Manga 3/4 com fenda', 'Manga ampla (lanterna)', 'Sem manga com ombro estruturado'];
  const fabrics = ['Lã fria', 'Crepe de seda', 'Gabardine de algodão', 'Linho lavado', 'Seda charmeuse', 'Cashmere'];

  const neckline = prof?.neckline_affinity || necklines[seed % necklines.length];
  const fabric = prof?.fabric_affinity || fabrics[seed % fabrics.length];
  const length = spec.lengths[seed % spec.lengths.length];

  const notes: string[] = [
    `Comprimento: ${length}.`,
    spec.construction[seed % spec.construction.length],
  ];
  if (prof?.sleeve_affinity) notes.push(`Manga: ${prof.sleeve_affinity}.`);
  if (prof?.rise_affinity && category === 'Calça') notes.push(`Subida: ${prof.rise_affinity}.`);
  if (prof?.fit_priorities) notes.push(`Resolva primeiro no molde: ${prof.fit_priorities}.`);
  if (prof?.print_affinity && !prof.print_affinity.toLowerCase().includes('liso')) notes.push(`Estampa: ${prof.print_affinity} — alinhe o xadrez/corrida da estampa no molde.`);
  notes.push('Desenvolva o molde sobre o corpo (moulage) antes de cortar o tecido final.');

  return {
    silhouette: spec.silhouette,
    fabric,
    neckline,
    sleeve: prof?.sleeve_affinity || sleeves[seed % sleeves.length],
    length,
    palette,
    notes,
  };
}
