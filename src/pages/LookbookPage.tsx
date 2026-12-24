import React, { useState } from 'react';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import { JewelleryImage } from '../components/JewelleryImage';
import { useStore } from '../context/StoreContext';
import { IMAGES, PRODUCTS } from '../data/catalog';
import { formatINR } from '../utils/whatsapp';

interface LookStory {
  id: string;
  season: string;
  title: string;
  subtitle: string;
  editorialNote: string;
  image: string;
  productIds: string[];
  tone: 'pink' | 'blue';
}

const LOOKS: LookStory[] = [
  {
    id: 'look-1',
    season: 'Editorial 01 · Evening Soirée',
    title: 'Morganite & Aquamarine Reverie',
    subtitle: 'Soft pastel sparkle paired with freshwater pearls',
    editorialNote:
      'Designed for champagne receptions and candlelit dinners, this pairing balances our pear-cut blush morganite necklace with delicate rose-gold pearl drops and a sky-topaz halo ring.',
    image: IMAGES.heroNecklace,
    productIds: ['asma-01', 'asma-02', 'asma-03'],
    tone: 'pink',
  },
  {
    id: 'look-2',
    season: 'Editorial 02 · Heritage Wedding',
    title: 'Ivory Kundan & Heirloom Gold',
    subtitle: 'Timeless bridal majesty with luminous pearl cascades',
    editorialNote:
      'Pair the Noor Bridal Kundan Choker with sculpted filigree kadas for pheras and sangeet celebrations—hand-balanced so you stay radiant from morning rituals to midnight.',
    image: IMAGES.bridalKundan,
    productIds: ['asma-04', 'asma-07', 'asma-11'],
    tone: 'blue',
  },
  {
    id: 'look-3',
    season: 'Editorial 03 · Everyday Grace',
    title: 'Layered Wrist & Minimal Solitaires',
    subtitle: 'Effortless rose-gold stacks for workdays & brunches',
    editorialNote:
      'Combine slender pavé tennis bracelets with engraved gold bangles and a serene oval sky-blue solitaire for quiet luxury that transitions seamlessly across your calendar.',
    image: IMAGES.banglesStack,
    productIds: ['asma-05', 'asma-08', 'asma-09', 'asma-10'],
    tone: 'pink',
  },
];

export const LookbookPage: React.FC = () => {
  const { navigate, addToCart } = useStore();
  const [selectedLookId, setSelectedLookId] = useState<string>('all');

  const visibleLooks =
    selectedLookId === 'all' ? LOOKS : LOOKS.filter((l) => l.id === selectedLookId);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <p className="text-xs uppercase tracking-[0.18em] text-[#317FA8] font-semibold">
          The Style Journal
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#102341]">
          Asma Jewelery Lookbook
        </h1>
        <p className="text-sm sm:text-base text-[#42597A]">
          Curated styling stories showing how to layer necklaces, rings, and wrist stacks across celebrations.
        </p>

        <div className="flex flex-wrap justify-center gap-2 pt-3">
          <button
            type="button"
            onClick={() => setSelectedLookId('all')}
            className={`px-4 py-2 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
              selectedLookId === 'all'
                ? 'bg-[#102341] border-[#102341] text-white'
                : 'bg-white border-[#102341]/15 text-[#42597A] hover:bg-[#FFF5F8]'
            }`}
          >
            All Editorials
          </button>
          {LOOKS.map((look) => (
            <button
              key={look.id}
              type="button"
              onClick={() => setSelectedLookId(look.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                selectedLookId === look.id
                  ? 'bg-[#102341] border-[#102341] text-white'
                  : 'bg-white border-[#102341]/15 text-[#42597A] hover:bg-[#FFF5F8]'
              }`}
            >
              {look.title}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-12">
        {visibleLooks.map((look) => {
          const lookProducts = PRODUCTS.filter((p) => look.productIds.includes(p.id));
          return (
            <section
              key={look.id}
              className={`rounded-3xl border border-[#102341]/10 overflow-hidden ${
                look.tone === 'pink'
                  ? 'bg-gradient-to-br from-[#FFF5F8] via-white to-[#F0F8FD]'
                  : 'bg-gradient-to-br from-[#F0F8FD] via-white to-[#FFF5F8]'
              }`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div className="lg:col-span-6 min-h-[280px]">
                  <JewelleryImage
                    src={look.image}
                    alt={look.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between gap-6">
                  <div className="space-y-3">
                    <p className="text-xs uppercase tracking-[0.16em] text-[#C75B87] font-semibold">
                      {look.season}
                    </p>
                    <h2 className="font-serif text-3xl font-semibold text-[#102341]">
                      {look.title}
                    </h2>
                    <p className="font-serif text-lg italic text-[#317FA8]">{look.subtitle}</p>
                    <p className="text-sm text-[#42597A] leading-relaxed">{look.editorialNote}</p>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-[#102341]/10">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#102341]">
                      Pieces Featured in This Look
                    </p>
                    <div className="space-y-2.5">
                      {lookProducts.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-white border border-[#102341]/8"
                        >
                          <button
                            type="button"
                            onClick={() => navigate('product', { productId: item.id })}
                            className="flex items-center gap-3 min-w-0 text-left cursor-pointer group"
                          >
                            <div className="w-12 h-12 rounded-xl overflow-hidden bg-[#FFF5F8] shrink-0">
                              <JewelleryImage src={item.images[0]} alt={item.name} />
                            </div>
                            <div className="min-w-0">
                              <p className="font-serif text-base font-semibold text-[#102341] truncate group-hover:text-[#317FA8]">
                                {item.name}
                              </p>
                              <p className="text-xs text-[#42597A] tabular-nums">
                                {formatINR(item.discountPrice ?? item.price)}
                              </p>
                            </div>
                          </button>

                          <button
                            type="button"
                            onClick={() => addToCart(item.id)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#102341] text-white text-xs font-semibold hover:bg-[#1B3258] transition-colors shrink-0 cursor-pointer"
                          >
                            <ShoppingBag className="w-3.5 h-3.5" />
                            <span>Add</span>
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <div className="text-center pt-4">
        <button
          type="button"
          onClick={() => navigate('shop')}
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#102341] text-white text-xs font-semibold hover:bg-[#1B3258] transition-colors cursor-pointer"
        >
          <span>Shop Full Catalogue</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
