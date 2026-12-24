import React, { useMemo, useState } from 'react';
import { Gift, Sparkles } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/catalog';
import { getWhatsAppContactUrl } from '../utils/whatsapp';

type BudgetTier = 'all' | 'under-3000' | '3000-6000' | 'luxury';
type OccasionFilter = 'All' | 'Anniversary' | 'Wedding Trousseau' | 'Birthday' | 'Everyday Appreciation';

export const GiftingPage: React.FC = () => {
  const { navigate } = useStore();
  const [budget, setBudget] = useState<BudgetTier>('all');
  const [occasion, setOccasion] = useState<OccasionFilter>('All');
  const [giftMessage, setGiftMessage] = useState('');

  const giftProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const price = p.discountPrice ?? p.price;
      if (budget === 'under-3000' && price >= 3000) return false;
      if (budget === '3000-6000' && (price < 3000 || price > 6000)) return false;
      if (budget === 'luxury' && price <= 6000) return false;

      if (occasion === 'Wedding Trousseau') {
        return p.collections.includes('bridal-collection') || p.collections.includes('traditional-jewellery');
      }
      if (occasion === 'Anniversary') {
        return p.category === 'Rings' || p.category === 'Necklaces';
      }
      if (occasion === 'Birthday') {
        return p.category === 'Earrings' || p.category === 'Bangles';
      }
      if (occasion === 'Everyday Appreciation') {
        return p.collections.includes('daily-wear-jewellery');
      }
      return true;
    });
  }, [budget, occasion]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <section className="rounded-3xl bg-gradient-to-br from-[#FBE4ED] via-white to-[#DDF0FA] border border-[#102341]/10 p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#C75B87] font-semibold">
            <Gift className="w-4 h-4" />
            <span>Gifting Concierge</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#102341]">
            Gifts Wrapped in Pastel Velvet
          </h1>
          <p className="text-sm sm:text-base text-[#42597A] leading-relaxed">
            Every Asma Jewelery gift arrives nestled inside a cushioned keepsake box with a complimentary handwritten note card and satin ribbon—ready to delight without extra wrapping.
          </p>
        </div>

        <div className="lg:col-span-5 bg-white/90 rounded-2xl border border-[#102341]/10 p-6 space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#102341]">
            <Sparkles className="w-4 h-4 text-[#317FA8]" />
            <span>Complimentary Gift Card Preview</span>
          </div>
          <textarea
            rows={3}
            value={giftMessage}
            onChange={(e) => setGiftMessage(e.target.value)}
            placeholder="Write a personal note (e.g. Happy Anniversary! May you always shine...)"
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#102341]/15 text-xs text-[#102341] focus:outline-none focus:border-[#317FA8]"
          />
          <div className="flex items-center justify-between gap-2 pt-1">
            <span className="text-[11px] text-[#42597A]">
              Tip: Paste your note in Checkout Order Notes
            </span>
            <a
              href={getWhatsAppContactUrl(
                giftMessage
                  ? `Hello Asma Jewelery! I want to send a gift with this message: "${giftMessage}"`
                  : 'Hello Asma Jewelery! Please help me choose a jewellery gift.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-[#317FA8] hover:underline whitespace-nowrap"
            >
              Ask Gift Stylist
            </a>
          </div>
        </div>
      </section>

      {/* Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#102341]/10 pb-6">
        <div className="flex flex-wrap gap-2">
          {(['All', 'Anniversary', 'Birthday', 'Wedding Trousseau', 'Everyday Appreciation'] as OccasionFilter[]).map(
            (occ) => (
              <button
                key={occ}
                type="button"
                onClick={() => setOccasion(occ)}
                className={`px-4 py-2 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                  occasion === occ
                    ? 'bg-[#102341] border-[#102341] text-white'
                    : 'bg-white border-[#102341]/15 text-[#42597A] hover:bg-[#FFF5F8]'
                }`}
              >
                {occ}
              </button>
            )
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: 'all', label: 'All Budgets' },
              { id: 'under-3000', label: 'Under ₹3,000' },
              { id: '3000-6000', label: '₹3,000 – ₹6,000' },
              { id: 'luxury', label: 'Luxury ₹6,000+' },
            ] as { id: BudgetTier; label: string }[]
          ).map((tier) => (
            <button
              key={tier.id}
              type="button"
              onClick={() => setBudget(tier.id)}
              className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                budget === tier.id
                  ? 'bg-[#FCE7EF] text-[#102341] border border-[#E7A2BC]'
                  : 'bg-[#F0F8FD] text-[#42597A] hover:text-[#102341]'
              }`}
            >
              {tier.label}
            </button>
          ))}
        </div>
      </div>

      {giftProducts.length === 0 ? (
        <div className="rounded-3xl bg-[#FFF5F8]/60 border border-[#102341]/10 p-12 text-center space-y-3">
          <p className="font-serif text-2xl text-[#102341]">No gifts match that combination</p>
          <button
            type="button"
            onClick={() => {
              setBudget('all');
              setOccasion('All');
            }}
            className="px-5 py-2.5 rounded-full bg-[#102341] text-white text-xs font-semibold cursor-pointer"
          >
            Show All Gift Ideas
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {giftProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      <div className="text-center pt-2">
        <button
          type="button"
          onClick={() => navigate('checkout')}
          className="text-xs font-semibold text-[#317FA8] hover:underline cursor-pointer"
        >
          Ready to send a gift? Proceed to WhatsApp Checkout
        </button>
      </div>
    </div>
  );
};
