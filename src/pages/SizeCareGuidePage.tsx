import React, { useState } from 'react';
import { Check, Ruler, ShieldCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const RING_SIZES = [
  { us: 'US 5', indian: '10', diameterMm: '15.7 mm', circumferenceMm: '49.3 mm' },
  { us: 'US 6', indian: '12', diameterMm: '16.5 mm', circumferenceMm: '51.9 mm' },
  { us: 'US 7', indian: '14', diameterMm: '17.3 mm', circumferenceMm: '54.4 mm' },
  { us: 'US 8', indian: '16', diameterMm: '18.1 mm', circumferenceMm: '57.0 mm' },
  { us: 'US 9', indian: '18', diameterMm: '19.0 mm', circumferenceMm: '59.5 mm' },
];

const BANGLE_SIZES = [
  { size: '2.2', innerDiameter: '54.0 mm', circumference: '17.0 cm', fit: 'Petite wrist' },
  { size: '2.4', innerDiameter: '57.2 mm', circumference: '18.0 cm', fit: 'Small to medium wrist' },
  { size: '2.6', innerDiameter: '60.3 mm', circumference: '19.0 cm', fit: 'Medium wrist (Most common)' },
  { size: '2.8', innerDiameter: '63.5 mm', circumference: '20.0 cm', fit: 'Broad wrist' },
];

const NECKLACE_LENGTHS = [
  { style: 'Collar / Choker', length: '38 – 40 cm', placement: 'Sits gracefully along the collarbone; ideal for bridal & off-shoulder silhouettes.' },
  { style: 'Princess', length: '43 – 46 cm', placement: 'Classic everyday drop sitting just below the collarbone; our signature pendant length.' },
  { style: 'Matinee', length: '50 – 56 cm', placement: 'Falls gracefully at the upper bust; pairs effortlessly with layered pendants & sarees.' },
];

export const SizeCareGuidePage: React.FC = () => {
  const { navigate } = useStore();
  const [selectedGuide, setSelectedGuide] = useState<'rings' | 'bangles' | 'necklaces'>('rings');

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#317FA8] font-semibold">
          <Ruler className="w-4 h-4 text-[#C75B87]" />
          <span>Sizing & Preservation</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#102341]">
          Jewellery Size & Care Guide
        </h1>
        <p className="text-sm sm:text-base text-[#42597A]">
          Find your ideal fit across rings, bangles, and necklaces—and preserve your rose gold, 22K gold, and pearl finishes for years.
        </p>
      </div>

      {/* Sizing Charts */}
      <section className="rounded-3xl bg-white border border-[#102341]/10 p-6 sm:p-10 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#102341]/10 pb-5">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#102341]">
            Interactive Fit Reference
          </h2>

          <div className="inline-flex p-1 rounded-full bg-[#F0F8FD] border border-[#102341]/10 self-start">
            {(
              [
                { id: 'rings', label: 'Rings' },
                { id: 'bangles', label: 'Bangles' },
                { id: 'necklaces', label: 'Necklaces' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedGuide(tab.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  selectedGuide === tab.id
                    ? 'bg-[#102341] text-white'
                    : 'text-[#42597A] hover:text-[#102341]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {selectedGuide === 'rings' && (
          <div className="space-y-4">
            <p className="text-xs sm:text-sm text-[#42597A]">
              Measure the inner diameter of a well-fitting ring with a ruler in millimetres, or wrap a strip of paper snugly around your finger.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="border-b border-[#102341]/10 text-[#42597A] uppercase tracking-wider text-[11px]">
                    <th className="py-3 pr-4 font-semibold">US Size</th>
                    <th className="py-3 pr-4 font-semibold">Indian Size</th>
                    <th className="py-3 pr-4 font-semibold">Inner Diameter</th>
                    <th className="py-3 font-semibold">Inner Circumference</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#102341]/8 tabular-nums">
                  {RING_SIZES.map((row) => (
                    <tr key={row.us}>
                      <td className="py-3 pr-4 font-semibold text-[#102341]">{row.us}</td>
                      <td className="py-3 pr-4 text-[#42597A]">{row.indian}</td>
                      <td className="py-3 pr-4 text-[#102341]">{row.diameterMm}</td>
                      <td className="py-3 text-[#42597A]">{row.circumferenceMm}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {selectedGuide === 'bangles' && (
          <div className="space-y-4">
            <p className="text-xs sm:text-sm text-[#42597A]">
              Bring your thumb and little finger together to measure the widest part of your hand, or measure the inside diameter of an existing bangle.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="border-b border-[#102341]/10 text-[#42597A] uppercase tracking-wider text-[11px]">
                    <th className="py-3 pr-4 font-semibold">Bangle Size</th>
                    <th className="py-3 pr-4 font-semibold">Inner Diameter</th>
                    <th className="py-3 pr-4 font-semibold">Circumference</th>
                    <th className="py-3 font-semibold">Fit Guidance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#102341]/8 tabular-nums">
                  {BANGLE_SIZES.map((row) => (
                    <tr key={row.size}>
                      <td className="py-3 pr-4 font-semibold text-[#102341]">{row.size}</td>
                      <td className="py-3 pr-4 text-[#102341]">{row.innerDiameter}</td>
                      <td className="py-3 pr-4 text-[#42597A]">{row.circumference}</td>
                      <td className="py-3 text-[#42597A]">{row.fit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {selectedGuide === 'necklaces' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {NECKLACE_LENGTHS.map((neck) => (
              <div
                key={neck.style}
                className="p-5 rounded-2xl bg-[#FFF5F8]/70 border border-[#102341]/8 space-y-2"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-[#C75B87] tabular-nums">
                  {neck.length}
                </p>
                <h3 className="font-serif text-xl font-semibold text-[#102341]">{neck.style}</h3>
                <p className="text-xs text-[#42597A] leading-relaxed">{neck.placement}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Care Rituals */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-3xl bg-gradient-to-br from-[#FFF5F8] via-white to-[#FBE4ED]/50 border border-[#102341]/10 p-7 space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C75B87]">
            <ShieldCheck className="w-4 h-4" />
            <span>Jewellery Care Rituals</span>
          </div>
          <h2 className="font-serif text-2xl font-semibold text-[#102341]">
            Keep Your Finish Luminous
          </h2>
          <ul className="space-y-2.5 text-xs sm:text-sm text-[#42597A]">
            <li className="flex items-start gap-2">
              <Check className="w-4 h-4 text-[#C75B87] shrink-0 mt-0.5" />
              <span>Apply perfume, hairspray, and lotions before putting on your jewellery.</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-4 h-4 text-[#C75B87] shrink-0 mt-0.5" />
              <span>Wipe rose gold and polki kundan gently with the complimentary dry microfibre cloth after wear.</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-4 h-4 text-[#C75B87] shrink-0 mt-0.5" />
              <span>Store pieces individually in zip-sealed pouches inside your velvet keepsake box away from humidity.</span>
            </li>
          </ul>
        </div>

        <div className="rounded-3xl bg-gradient-to-br from-[#F0F8FD] via-white to-[#DDF0FA]/50 border border-[#102341]/10 p-7 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <h2 className="font-serif text-2xl font-semibold text-[#102341]">
              Freshwater Pearl & Gemstone Notes
            </h2>
            <p className="text-xs sm:text-sm text-[#42597A] leading-relaxed">
              Natural freshwater pearls and delicate morganite or topaz stones thrive when worn regularly and kept away from ultrasonic cleaners or harsh soaps. Simply buff softly with a damp cotton cloth and air-dry flat.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => navigate('shop')}
              className="px-6 py-2.5 rounded-full bg-[#102341] text-white text-xs font-semibold hover:bg-[#1B3258] transition-colors cursor-pointer"
            >
              Shop With Confidence
            </button>
            <button
              type="button"
              onClick={() => navigate('contact')}
              className="px-6 py-2.5 rounded-full bg-white border border-[#102341]/15 text-xs font-semibold text-[#102341] hover:bg-[#FFF5F8] transition-colors cursor-pointer"
            >
              Ask Sizing Question
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
