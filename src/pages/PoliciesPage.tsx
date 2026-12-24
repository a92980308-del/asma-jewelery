import React from 'react';
import { Lock, RefreshCw, ShieldCheck, Truck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { FREE_SHIPPING_THRESHOLD, formatINR, STANDARD_SHIPPING_FEE } from '../utils/whatsapp';

export const PoliciesPage: React.FC = () => {
  const { navigate } = useStore();

  const sections = [
    {
      icon: Truck,
      title: 'Insured Shipping & Delivery Timelines',
      points: [
        `Orders of ${formatINR(FREE_SHIPPING_THRESHOLD)} or more qualify for complimentary insured shipping across India.`,
        `Orders under ${formatINR(FREE_SHIPPING_THRESHOLD)} carry a flat ${formatINR(STANDARD_SHIPPING_FEE)} secure courier fee.`,
        'Ready-to-ship jewellery dispatches within 24 business hours; made-to-order bridal ensembles dispatch within 48 hours.',
        'Estimated delivery is 3–5 business days for metro cities and 5–7 business days for regional PIN codes.',
      ],
    },
    {
      icon: RefreshCw,
      title: '7-Day Exchange & Return Policy',
      points: [
        'We offer a 7-day effortless exchange or store credit on unworn pieces with original packaging and security tags intact.',
        'Ring and bangle size swaps are handled free of charge once per order.',
        'In the rare case of transit damage, share a continuous unboxing video via WhatsApp within 48 hours of delivery for an immediate free replacement.',
        'Custom-engraved or bespoke-dyed bridal dori pieces are eligible for adjustment rather than cancellation once dispatched.',
      ],
    },
    {
      icon: ShieldCheck,
      title: 'Payment & Cash on Delivery (COD) Terms',
      points: [
        'All orders placed via our WhatsApp Checkout are confirmed directly by our concierge prior to dispatch.',
        'Accepted methods include UPI (Google Pay, PhonePe, Paytm), Bank Transfer, Card Payment Links, and Cash on Delivery for serviceable PIN codes.',
        'For bridal orders exceeding ₹15,000, a small confirmation advance may be requested before dispatch.',
      ],
    },
    {
      icon: Lock,
      title: 'Privacy & Customer Trust',
      points: [
        'Your name, phone number, and delivery address entered at checkout are formatted solely into your WhatsApp order message and saved locally in your own browser for convenience.',
        'Asma Jewelery never sells or shares client contact information with third-party marketers.',
      ],
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <p className="text-xs uppercase tracking-[0.18em] text-[#C75B87] font-semibold">
          Boutique Standards
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#102341]">
          Shipping, Returns & Policies
        </h1>
        <p className="text-sm sm:text-base text-[#42597A]">
          Clear, customer-first commitments behind every Asma Jewelery box.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {sections.map((section) => {
          const Icon = section.icon;
          return (
            <section
              key={section.title}
              className="rounded-3xl bg-white border border-[#102341]/10 p-7 space-y-4"
            >
              <div className="w-11 h-11 rounded-2xl bg-[#FFF5F8] text-[#C75B87] flex items-center justify-center">
                <Icon className="w-5 h-5" />
              </div>
              <h2 className="font-serif text-2xl font-semibold text-[#102341]">
                {section.title}
              </h2>
              <ul className="space-y-2.5 text-xs sm:text-sm text-[#42597A] leading-relaxed list-disc pl-4">
                {section.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      <div className="rounded-3xl bg-gradient-to-r from-[#FFF5F8] via-white to-[#EEF8FD] border border-[#102341]/10 p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-[#102341]">
            Need Help With an Exchange or Sizing?
          </h2>
          <p className="text-xs sm:text-sm text-[#42597A]">
            Our concierge responds Monday to Saturday, 10:00 AM – 8:00 PM IST.
          </p>
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => navigate('faq')}
            className="px-5 py-2.5 rounded-full bg-white border border-[#102341]/15 text-xs font-semibold text-[#102341] hover:bg-[#FFF5F8] cursor-pointer"
          >
            Read FAQ
          </button>
          <button
            type="button"
            onClick={() => navigate('contact')}
            className="px-5 py-2.5 rounded-full bg-[#102341] text-white text-xs font-semibold hover:bg-[#1B3258] cursor-pointer"
          >
            Contact Us
          </button>
        </div>
      </div>
    </div>
  );
};
