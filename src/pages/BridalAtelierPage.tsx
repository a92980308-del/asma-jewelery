import React, { useMemo, useState } from 'react';
import { Calendar, Check, MessageCircle, Sparkles } from 'lucide-react';
import { JewelleryImage } from '../components/JewelleryImage';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';
import { IMAGES, PRODUCTS } from '../data/catalog';
import { getWhatsAppContactUrl, OWNER_WHATSAPP_DISPLAY } from '../utils/whatsapp';

const OCCASIONS = ['Engagement & Roka', 'Mehendi & Haldi', 'Sangeet Night', 'Wedding Pheras', 'Reception Gala'];
const OUTFIT_TONES = [
  { name: 'Pastel Blush Pink', hex: '#F6C1D8' },
  { name: 'Sky Blue & Silver', hex: '#BBE0F4' },
  { name: 'Ivory & Pearl', hex: '#F4EFE6' },
  { name: 'Classic Crimson & Gold', hex: '#C65363' },
];

export const BridalAtelierPage: React.FC = () => {
  const { navigate } = useStore();
  const [selectedOccasion, setSelectedOccasion] = useState(OCCASIONS[0]);
  const [selectedTone, setSelectedTone] = useState(OUTFIT_TONES[0].name);
  const [brideName, setBrideName] = useState('');
  const [weddingDate, setWeddingDate] = useState('');
  const [customNotes, setCustomNotes] = useState('');

  const bridalProducts = useMemo(() => {
    return PRODUCTS.filter(
      (p) => p.collections.includes('bridal-collection') || p.category === 'Bridal Sets'
    );
  }, []);

  const consultationUrl = useMemo(() => {
    const summary = [
      'Hello Asma Jewelery Bridal Atelier! I would love a private bridal styling consultation.',
      brideName ? `Bride / Client Name: ${brideName}` : '',
      `Ceremony: ${selectedOccasion}`,
      `Outfit Palette: ${selectedTone}`,
      weddingDate ? `Event Date: ${weddingDate}` : '',
      customNotes ? `Styling Notes: ${customNotes}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    return getWhatsAppContactUrl(summary);
  }, [brideName, selectedOccasion, selectedTone, weddingDate, customNotes]);

  return (
    <div className="pb-20 space-y-16">
      <section className="bg-gradient-to-br from-[#FFF5F8] via-white to-[#EEF8FD] border-b border-[#102341]/8 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs uppercase tracking-[0.18em] text-[#C75B87] font-semibold">
              Bespoke Bridal Concierge
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#102341]">
              The Asma Bridal Atelier
            </h1>
            <p className="text-base text-[#42597A] leading-relaxed">
              From hand-strung pearl chokers with custom pastel silk doris to luminous aquamarine reception suites, our bridal stylists curate every detail around your trousseau.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-[#42597A]">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#C75B87] shrink-0" />
                <span>Complimentary dori colour matching</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#317FA8] shrink-0" />
                <span>Live WhatsApp video piece previews</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#C75B87] shrink-0" />
                <span>Custom bangle & ring size adjustments</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#317FA8] shrink-0" />
                <span>Hard velvet bridal keepsake trunks</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden border border-white shadow-xl">
              <JewelleryImage
                src={IMAGES.bridalKundan}
                alt="Asma Jewelery Bridal Kundan and Pearl Choker Suite"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Bridal Consultation Planner */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white border border-[#102341]/10 p-7 sm:p-10 space-y-8 shadow-sm">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#317FA8] font-semibold">
              <Sparkles className="w-4 h-4 text-[#C75B87]" />
              <span>Personal Styling Brief</span>
            </div>
            <h2 className="font-serif text-3xl font-semibold text-[#102341]">
              Plan Your Bridal Jewellery Pairing
            </h2>
            <p className="text-sm text-[#42597A]">
              Select your ceremony and ensemble shade to generate a tailored consultation request directly on WhatsApp (+91 {OWNER_WHATSAPP_DISPLAY}).
            </p>
          </div>

          <div className="space-y-6">
            <div>
              <p className="text-xs font-semibold text-[#102341] mb-2.5">1. Ceremony Occasion</p>
              <div className="flex flex-wrap gap-2">
                {OCCASIONS.map((occ) => (
                  <button
                    key={occ}
                    type="button"
                    onClick={() => setSelectedOccasion(occ)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer border ${
                      selectedOccasion === occ
                        ? 'bg-[#102341] border-[#102341] text-white'
                        : 'bg-[#FFF5F8] border-[#102341]/10 text-[#42597A] hover:text-[#102341]'
                    }`}
                  >
                    {occ}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-[#102341] mb-2.5">2. Outfit Colour Palette</p>
              <div className="flex flex-wrap gap-2.5">
                {OUTFIT_TONES.map((tone) => (
                  <button
                    key={tone.name}
                    type="button"
                    onClick={() => setSelectedTone(tone.name)}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer border ${
                      selectedTone === tone.name
                        ? 'bg-[#F0F8FD] border-[#102341] text-[#102341]'
                        : 'bg-white border-[#102341]/15 text-[#42597A] hover:border-[#102341]/40'
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-black/15"
                      style={{ backgroundColor: tone.hex }}
                    />
                    <span>{tone.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="bride-name" className="block text-xs font-semibold text-[#102341] mb-1.5">
                  Your Name
                </label>
                <input
                  id="bride-name"
                  type="text"
                  value={brideName}
                  onChange={(e) => setBrideName(e.target.value)}
                  placeholder="Bride or family member name"
                  className="w-full px-4 py-2.5 rounded-xl border border-[#102341]/15 text-sm focus:outline-none focus:border-[#317FA8]"
                />
              </div>
              <div>
                <label htmlFor="wedding-date" className="block text-xs font-semibold text-[#102341] mb-1.5">
                  Tentative Ceremony Date
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-[#7286A3] absolute left-3.5 top-3 pointer-events-none" />
                  <input
                    id="wedding-date"
                    type="date"
                    value={weddingDate}
                    onChange={(e) => setWeddingDate(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#102341]/15 text-sm focus:outline-none focus:border-[#317FA8]"
                  />
                </div>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="bridal-notes" className="block text-xs font-semibold text-[#102341] mb-1.5">
                  Neckline, Pearl Preference, or Custom Requests
                </label>
                <textarea
                  id="bridal-notes"
                  rows={3}
                  value={customNotes}
                  onChange={(e) => setCustomNotes(e.target.value)}
                  placeholder="E.g. Sweetheart blouse neckline, prefer lightweight chandbalis with ivory pearls..."
                  className="w-full px-4 py-2.5 rounded-xl border border-[#102341]/15 text-sm focus:outline-none focus:border-[#317FA8]"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={consultationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#102341] text-white text-xs sm:text-sm font-semibold hover:bg-[#1B3258] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#F4C4D7]" />
                <span>Book WhatsApp Bridal Consultation</span>
              </a>
              <button
                type="button"
                onClick={() => navigate('collections', { collectionSlug: 'bridal-collection' })}
                className="px-6 py-3.5 rounded-full bg-[#FFF5F8] border border-[#F4C4D7] text-xs font-semibold text-[#102341] hover:bg-[#FBE4ED] transition-colors cursor-pointer"
              >
                Explore All Bridal Sets
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Curated Bridal Pieces */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <h2 className="font-serif text-3xl font-semibold text-[#102341]">
          Signature Bridal Suites
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {bridalProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};
