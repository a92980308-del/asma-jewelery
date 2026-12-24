import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { getWhatsAppContactUrl, OWNER_WHATSAPP_DISPLAY } from '../utils/whatsapp';

export const Footer: React.FC = () => {
  const { navigate } = useStore();

  return (
    <footer className="bg-[#F0F8FD] border-t border-[#102341]/10 text-[#102341]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2 space-y-4">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="font-serif text-2xl font-semibold text-[#102341] text-left cursor-pointer"
            >
              Asma Jewelery
            </button>
            <p className="text-sm leading-relaxed text-[#42597A] max-w-sm">
              Timeless fine jewellery crafted with pastel gemstones, lustrous freshwater pearls, and heirloom finishes designed for life’s cherished moments.
            </p>
            <a
              href={getWhatsAppContactUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#102341]/15 text-xs font-semibold text-[#102341] hover:bg-[#FFF5F8] transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#317FA8]" />
              <span>WhatsApp Concierge: +91 {OWNER_WHATSAPP_DISPLAY}</span>
            </a>
          </div>

          <div>
            <h3 className="font-serif text-lg font-semibold text-[#102341] mb-4">Boutique</h3>
            <ul className="space-y-2.5 text-sm text-[#42597A]">
              <li>
                <button type="button" onClick={() => navigate('home')} className="hover:text-[#102341] transition-colors cursor-pointer">
                  Home
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('shop')} className="hover:text-[#102341] transition-colors cursor-pointer">
                  Shop All Jewellery
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('collections')} className="hover:text-[#102341] transition-colors cursor-pointer">
                  Curated Collections
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('lookbook')} className="hover:text-[#102341] transition-colors cursor-pointer">
                  Style Lookbook
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('about')} className="hover:text-[#102341] transition-colors cursor-pointer">
                  About Asma Jewelery
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-lg font-semibold text-[#102341] mb-4">Atelier & Guides</h3>
            <ul className="space-y-2.5 text-sm text-[#42597A]">
              <li>
                <button type="button" onClick={() => navigate('bridal-atelier')} className="hover:text-[#102341] transition-colors cursor-pointer">
                  Bridal Atelier
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('gifting')} className="hover:text-[#102341] transition-colors cursor-pointer">
                  Gifting Concierge
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('size-care-guide')} className="hover:text-[#102341] transition-colors cursor-pointer">
                  Size & Care Guide
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('collections', { collectionSlug: 'bridal-collection' })}
                  className="hover:text-[#102341] transition-colors cursor-pointer"
                >
                  Bridal Collection
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('collections', { collectionSlug: 'daily-wear-jewellery' })}
                  className="hover:text-[#102341] transition-colors cursor-pointer"
                >
                  Daily Wear Jewellery
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-lg font-semibold text-[#102341] mb-4">Client Care</h3>
            <ul className="space-y-2.5 text-sm text-[#42597A]">
              <li>
                <button type="button" onClick={() => navigate('track-order')} className="hover:text-[#102341] transition-colors cursor-pointer">
                  Track Your Order
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('wishlist')} className="hover:text-[#102341] transition-colors cursor-pointer">
                  Saved Wishlist
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('cart')} className="hover:text-[#102341] transition-colors cursor-pointer">
                  Shopping Bag
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('faq')} className="hover:text-[#102341] transition-colors cursor-pointer">
                  FAQ
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('policies')} className="hover:text-[#102341] transition-colors cursor-pointer">
                  Shipping & Policies
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('contact')} className="hover:text-[#102341] transition-colors cursor-pointer">
                  Contact & Store Hours
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#102341]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#42597A]">
          <p>© {new Date().getFullYear()} Asma Jewelery. All rights reserved.</p>
          <p>Complimentary insured shipping on orders ₹2,999+ · Direct WhatsApp ordering available</p>
        </div>
      </div>
    </footer>
  );
};
