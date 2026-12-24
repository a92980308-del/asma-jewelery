import React, { useState } from 'react';
import { MessageCircle, PackageCheck, Search } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { SavedOrder } from '../types';
import { formatINR, getWhatsAppContactUrl, OWNER_WHATSAPP_DISPLAY } from '../utils/whatsapp';

export const TrackOrderPage: React.FC = () => {
  const { orderHistory, navigate } = useStore();
  const [orderIdInput, setOrderIdInput] = useState('');
  const [matchedOrder, setMatchedOrder] = useState<SavedOrder | null>(null);
  const [searchedId, setSearchedId] = useState<string>('');

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = orderIdInput.trim().toUpperCase();
    if (!cleaned) return;
    setSearchedId(cleaned);
    const found = orderHistory.find((o) => o.orderId.toUpperCase() === cleaned) || null;
    setMatchedOrder(found);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 min-h-[65vh]">
      <div className="text-center space-y-3">
        <p className="text-xs uppercase tracking-[0.18em] text-[#317FA8] font-semibold">
          Order Concierge
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#102341]">
          Track Your Order
        </h1>
        <p className="text-sm sm:text-base text-[#42597A] max-w-xl mx-auto">
          Look up an order reference saved on this device or request an instant live dispatch update directly on WhatsApp.
        </p>
      </div>

      <form
        onSubmit={handleLookup}
        className="rounded-3xl bg-gradient-to-r from-[#FFF5F8] via-white to-[#EEF8FD] border border-[#102341]/10 p-6 sm:p-8 flex flex-col sm:flex-row gap-3"
      >
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#7286A3] absolute left-4 top-3.5 pointer-events-none" />
          <input
            type="text"
            value={orderIdInput}
            onChange={(e) => setOrderIdInput(e.target.value)}
            placeholder="Enter Order Reference (e.g. ASMA-4821)"
            aria-label="Order Reference ID"
            className="w-full pl-11 pr-4 py-3 rounded-full bg-white border border-[#102341]/15 text-sm text-[#102341] focus:outline-none focus:border-[#317FA8]"
          />
        </div>
        <button
          type="submit"
          className="px-7 py-3 rounded-full bg-[#102341] text-white text-xs font-semibold hover:bg-[#1B3258] transition-colors cursor-pointer whitespace-nowrap"
        >
          Find Order
        </button>
      </form>

      {searchedId && (
        <div className="rounded-3xl bg-white border border-[#102341]/10 p-6 sm:p-8 space-y-4">
          {matchedOrder ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#102341]/10 pb-4">
                <div className="flex items-center gap-3">
                  <PackageCheck className="w-6 h-6 text-[#317FA8]" />
                  <div>
                    <h2 className="font-serif text-2xl font-semibold text-[#102341]">
                      Order {matchedOrder.orderId}
                    </h2>
                    <p className="text-xs text-[#42597A]">
                      Submitted {new Date(matchedOrder.createdAt).toLocaleString()} · Preparing via WhatsApp Concierge
                    </p>
                  </div>
                </div>
                <span className="text-sm font-semibold text-[#102341] tabular-nums">
                  {formatINR(matchedOrder.total)}
                </span>
              </div>

              <div className="divide-y divide-[#102341]/8 text-xs">
                {matchedOrder.items.map((item) => (
                  <div
                    key={`${item.productId}-${item.selectedColor}`}
                    className="py-2.5 flex justify-between"
                  >
                    <span className="text-[#42597A]">
                      {item.name} ({item.selectedColor}) × {item.quantity}
                    </span>
                    <span className="font-semibold text-[#102341] tabular-nums">
                      {formatINR(item.lineTotal)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={getWhatsAppContactUrl(
                    `Hello Asma Jewelery! Could you please share the live tracking status for Order ${matchedOrder.orderId}?`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#102341] text-white text-xs font-semibold hover:bg-[#1B3258] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#F4C4D7]" />
                  <span>Request Live Tracking on WhatsApp</span>
                </a>
              </div>
            </>
          ) : (
            <div className="text-center space-y-3 py-4">
              <p className="font-serif text-2xl text-[#102341]">
                Order “{searchedId}” Not Stored on This Browser
              </p>
              <p className="text-xs sm:text-sm text-[#42597A] max-w-md mx-auto">
                If you placed your order from another phone or cleared browser data, message our concierge with your order ID for an immediate tracking link.
              </p>
              <a
                href={getWhatsAppContactUrl(
                  `Hello Asma Jewelery! Please share the dispatch & tracking status for Order ${searchedId}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#102341] text-white text-xs font-semibold hover:bg-[#1B3258] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#F4C4D7]" />
                <span>Track via WhatsApp (+91 {OWNER_WHATSAPP_DISPLAY})</span>
              </a>
            </div>
          )}
        </div>
      )}

      {orderHistory.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-serif text-2xl font-semibold text-[#102341]">
            Your Recent Orders on This Device
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {orderHistory.map((ord) => (
              <div
                key={ord.orderId}
                className="p-5 rounded-2xl bg-white border border-[#102341]/10 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex justify-between items-center">
                    <span className="font-serif text-xl font-semibold text-[#102341]">
                      {ord.orderId}
                    </span>
                    <span className="text-sm font-semibold text-[#102341] tabular-nums">
                      {formatINR(ord.total)}
                    </span>
                  </div>
                  <p className="text-xs text-[#42597A] mt-1">
                    {new Date(ord.createdAt).toLocaleDateString()} · {ord.items.length} item(s) ·{' '}
                    {ord.customer.city}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setOrderIdInput(ord.orderId);
                      setSearchedId(ord.orderId);
                      setMatchedOrder(ord);
                    }}
                    className="px-4 py-2 rounded-full bg-[#FFF5F8] text-xs font-semibold text-[#102341] hover:bg-[#FBE4ED] cursor-pointer"
                  >
                    Inspect Summary
                  </button>
                  <a
                    href={getWhatsAppContactUrl(
                      `Hello Asma Jewelery! Please share an update on Order ${ord.orderId}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-full border border-[#102341]/15 text-xs font-semibold text-[#317FA8] hover:bg-[#F0F8FD]"
                  >
                    WhatsApp Update
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {orderHistory.length === 0 && !searchedId && (
        <div className="text-center pt-2">
          <button
            type="button"
            onClick={() => navigate('shop')}
            className="text-xs font-semibold text-[#317FA8] hover:underline cursor-pointer"
          >
            Browse Jewellery Catalogue
          </button>
        </div>
      )}
    </div>
  );
};
