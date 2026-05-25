import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, 
  ExternalLink, 
  Layers, 
  Sparkles, 
  ShieldCheck, 
  Info,
  ChevronRight,
  Package
} from 'lucide-react';

interface MaterialItem {
  name: string;
  brand?: string;
  utility: string;
  whyBrandImportant?: string;
  purchaseUrl: string;
  secondaryUrl?: string;
  secondaryUrlLabel?: string;
}

interface MaterialCategory {
  id: string;
  title: string;
  description: string;
  icon: typeof Layers;
  color: string;
  items: MaterialItem[];
}

const MATERIALS_DATA: MaterialCategory[] = [
  {
    id: 'colas',
    title: '1. Colas e Adesivos',
    description: 'A base de fixação do seu projeto artesanal. A escolha de adesivos com alta resistência e marcas renomadas garante que a bolsa não descole com o uso diário e resista a variações de umidade.',
    icon: Sparkles,
    color: 'from-accent-gold/20 to-accent-pink/10',
    items: [
      {
        name: 'Cola Branca PVA Extra',
        brand: 'Almaflex',
        utility: 'Utilizada para a colagem de grandes superfícies como os tecidos nas caixas de leite lixadas. Aplicada com rolinho de espuma, ela garante que o tecido fique completamente plano, firme e sem bolhas.',
        whyBrandImportant: 'A linha Extra da Almaflex possui maior teor de sólidos, o que impede a penetração excessiva de umidade no papel e proporciona uma adesão ultra resistente após a cura total.',
        purchaseUrl: 'https://shopee.com.br/search?keyword=cola%20branca%20pva%20extra%20almaflex',
        secondaryUrl: 'https://shopee.com.br/search?keyword=cola%20branca%20pva%20extra%20almaflex%20500g',
        secondaryUrlLabel: 'Opção 500g'
      },
      {
        name: 'Cola Universal',
        brand: 'Tekbond',
        utility: 'Ideal para colagens rápidas de detalhes pequenos, dobras em cantos agudos, arremates de alças e colagem de ponteiras ou apliques finos.',
        whyBrandImportant: 'A Cola Universal Tekbond seca em poucos minutos com transparência cristalina, evitando manchas amarelas visíveis no tecido de algodão.',
        purchaseUrl: 'https://shopee.com.br/search?keyword=cola%20universal%20tekbond'
      },
      {
        name: 'Cola de Silicone Líquida',
        brand: 'Tekbond',
        utility: 'Perfeita para a colagem rápida de fitas decorativas, rendas e acabamentos que exigem alta flexibilidade sem endurecer o tecido.',
        whyBrandImportant: 'Qualidade superior que mantém a plasticidade necessária no artesanato sem danificar a fibra do Tricoline.',
        purchaseUrl: 'https://shopee.com.br/search?keyword=cola%20de%20silicone%20liquida%20tekbond'
      }
    ]
  },
  {
    id: 'estrutura',
    title: '2. Estrutura e Acabamento',
    description: 'Os pilares de sustentação física da bolsa. Garanta que o corpo, as dobras de fechamento e as alças suportem o uso prático com firmeza.',
    icon: Layers,
    color: 'from-accent-wine/20 to-primary/10',
    items: [
      {
        name: 'Papel Cartão Branco (Alta Gramatura)',
        utility: 'Fornece o reforço estrutural interno para as caixas de leite, proporcionando o peso ideal e estabilidade nas abas de fechamento.',
        purchaseUrl: 'https://shopee.com.br/search?keyword=papel%20cartao%20branco%20alta%20gramatura'
      },
      {
        name: 'Botão de Ímã 18mm',
        utility: 'Fornece o fechamento magnético perfeito para as bolsas com requinte de alto padrão. Garante abertura suave e travamento seguro.',
        purchaseUrl: 'https://shopee.com.br/search?keyword=botao%20de%20ima%2018mm'
      },
      {
        name: 'Velcro Adesivo Preto',
        utility: 'Altamente recomendado para fechamentos de peças rápidas e de abertura frequente, como carteiras de mão e necessaires versáteis.',
        purchaseUrl: 'https://shopee.com.br/search?keyword=velcro%20adesivo%20preto'
      },
      {
        name: 'Alça de Nylon 30mm',
        utility: 'Estruturação de alças de ombro para modelos maiores de bolsas, garantindo resistência à tração e conforto térmico.',
        purchaseUrl: 'https://shopee.com.br/search?keyword=alca%20de%20nylon%2030mm'
      }
    ]
  },
  {
    id: 'tecidos',
    title: '3. Tecidos e Revestimento',
    description: 'A cara do seu produto sustentável. A escolha das estampas e padrões é o diferencial estético do seu portfólio.',
    icon: Package,
    color: 'from-accent-pink/20 to-accent-gold/10',
    items: [
      {
        name: 'Tecido Tricoline Estampado (Girassol)',
        brand: '100% Algodão',
        utility: 'Ideal para o revestimento externo das bolsas. O algodão absorve perfeitamente a cola PVA Extra sem enrugar ou esticar na montagem.',
        whyBrandImportant: 'Estampas alegres de girassol aumentam o apelo visual e facilitam a revenda por alunos do atelier.',
        purchaseUrl: 'https://shopee.com.br/search?keyword=tricoline%20estampado%20girassol'
      }
    ]
  }
];

export default function PromptsTab() {
  const [activeTab, setActiveTab] = useState<string>('colas');

  const selectedCategory = MATERIALS_DATA.find(cat => cat.id === activeTab) || MATERIALS_DATA[0];

  return (
    <div className="w-full text-beige/90">
      {/* Introduction Card with no AI Studio or prompt references */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-3xl p-6 md:p-8 mb-12 flex flex-col md:flex-row gap-6 items-center justify-between border border-white/5 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-accent-gold/5 rounded-full filter blur-2xl pointer-events-none" />
        <div className="flex items-center gap-5 text-left">
          <div className="w-12 h-12 rounded-2xl bg-accent-gold/10 flex items-center justify-center text-accent-gold flex-shrink-0">
            <ShoppingBag className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xl font-display font-medium text-white mb-2">
              Guia Completo de Materiais de Alto Padrão
            </h3>
            <p className="text-xs md:text-sm text-beige/50 leading-relaxed max-w-3xl">
              Pesquise, selecione e adquira os melhores insumos para o seu projeto artesanal. A escolha correta de colas e reforços é o segredo de uma bolsa de leite de alta resistência, fino acabamento e durabilidade premium.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Main Split Layout */}
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Left Side: Category Navigator */}
        <div className="w-full lg:w-1/3 flex flex-col gap-4">
          <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-accent-gold/60 text-left mb-2 pl-2">
            Categorias de Matéria-Prima
          </h4>
          <div className="flex flex-col gap-3">
            {MATERIALS_DATA.map((category) => {
              const Icon = category.icon;
              const isSelected = category.id === activeTab;
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveTab(category.id)}
                  className={`group relative text-left p-5 rounded-2xl border transition-all duration-300 flex items-center gap-4 cursor-pointer ${
                    isSelected 
                      ? 'bg-beige/[0.04] border-accent-gold/40 shadow-lg shadow-accent-gold/5' 
                      : 'bg-white/[0.01] hover:bg-white/[0.03] border-white/5 hover:border-white/10'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center text-white flex-shrink-0 border border-white/10`}>
                    <Icon className="w-4 h-4 text-accent-gold/90" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h5 className="text-xs md:text-sm font-bold text-white">
                      {category.title.replace(/^\d+\.\s*/, '')}
                    </h5>
                    <p className="text-[10px] text-beige/40 mt-1 line-clamp-1">
                      Conferir itens recomendados
                    </p>
                  </div>
                  {isSelected && (
                    <motion.div 
                      layoutId="active-indicator" 
                      className="absolute right-4 text-accent-gold"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </motion.div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Quick Informational Box pointing out the materials quality importance */}
          <div className="glass rounded-2xl p-5 border border-white/5 text-left mt-2">
            <div className="flex items-center gap-2 mb-3 text-accent-gold">
              <ShieldCheck className="w-4 h-4 text-accent-gold" />
              <span className="text-[10px] font-black uppercase tracking-wider">Durabilidade em Foco</span>
            </div>
            <p className="text-[11px] text-beige/50 leading-relaxed mb-2">
              Bolsas feitas de caixa de leite sofrem fricção e dobras diárias. Utilizar a <strong>Almaflex PVA Extra</strong> e adesivos da <strong>Tekbond</strong> impede infiltrações de umidade e descolagens indesejadas que desvalorizam o trabalho artesanal de seus alunos.
            </p>
          </div>
        </div>

        {/* Right Side: Material Detail items list */}
        <div className="w-full lg:w-2/3">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="glass rounded-3xl p-6 md:p-8 border border-white/5 text-left flex flex-col relative"
            >
              <div className="mb-6 pb-6 border-b border-white/5">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-accent-gold-color mb-2 block">
                  Utilidade Didática Recomendada
                </span>
                <h3 className="text-xl md:text-2xl font-display font-medium text-white mb-3">
                  {selectedCategory.title}
                </h3>
                <p className="text-xs md:text-sm text-beige/60 leading-relaxed">
                  {selectedCategory.description}
                </p>
              </div>

              {/* Material Items list rendering */}
              <div className="flex flex-col gap-6">
                {selectedCategory.items.map((item, index) => (
                  <div 
                    key={index} 
                    className="p-6 rounded-2xl bg-white/[0.01] hover:bg-white/[0.02] border border-white/5 hover:border-accent-gold/20 flex flex-col gap-4 transition-all"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        {item.brand && (
                          <span className="inline-flex items-center gap-1 bg-accent-pink/10 text-accent-pink text-[9px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-full mb-1.5">
                            Marca recomendada: {item.brand}
                          </span>
                        )}
                        <h4 className="text-sm md:text-base font-bold text-white">
                          {item.name}
                        </h4>
                      </div>

                      {/* Buy Buttons */}
                      <div className="flex items-center gap-2">
                        <a 
                          href={item.purchaseUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-primary hover:text-primary bg-accent-gold hover:bg-accent-gold/80 px-4 py-2 rounded-full transition-all shadow-md cursor-pointer"
                        >
                          Comprar na Shopee
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                        {item.secondaryUrl && (
                          <a 
                            href={item.secondaryUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-white hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 rounded-full transition-all cursor-pointer"
                          >
                            {item.secondaryUrlLabel || 'Opção Secundária'}
                            <ExternalLink className="w-3.5 h-3.5 text-accent-pink" />
                          </a>
                        )}
                      </div>
                    </div>

                    <p className="text-xs text-beige/50 leading-relaxed">
                      {item.utility}
                    </p>

                    {item.whyBrandImportant && (
                      <div className="bg-accent-gold/[0.02] border-l-2 border-accent-gold/45 p-3.5 rounded-r-xl">
                        <p className="text-[11px] text-accent-gold/75 leading-relaxed">
                          <strong>Dica técnica de durabilidade:</strong> {item.whyBrandImportant}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
