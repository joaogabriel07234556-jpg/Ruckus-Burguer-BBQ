import { MessageCircle, ShoppingBag } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { buildWhatsAppUrl, formatBRL } from '../utils/whatsapp';

interface FloatingActionsProps {
  cartCount: number;
  cartSubtotal: number;
  onOpenCart: () => void;
}

export function FloatingActions({
  cartCount,
  cartSubtotal,
  onOpenCart,
}: FloatingActionsProps) {
  return (
    <>
      {/* Desktop & Empty-Cart Mobile Floating WhatsApp Button */}
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Pedir pelo WhatsApp ${BUSINESS_INFO.whatsappDisplay}`}
        className={`fixed right-4 bottom-4 z-30 inline-flex min-h-[48px] items-center gap-2.5 rounded-full border border-[#D95D24]/60 bg-[#171513] px-4 py-2.5 text-sm font-semibold text-[#F2EAE0] shadow-lg transition-transform duration-150 hover:-translate-y-0.5 hover:border-[#D95D24] hover:bg-[#1E1A16] sm:right-6 sm:bottom-6 ${
          cartCount > 0 ? 'hidden md:inline-flex' : 'inline-flex'
        }`}
      >
        <MessageCircle className="h-5 w-5 text-[#D95D24]" aria-hidden="true" />
        <span className="whitespace-nowrap">WhatsApp</span>
      </a>

      {/* Compact Mobile Bottom Bar when Cart has Items (strictly <= 15% mobile height) */}
      {cartCount > 0 && (
        <div className="fixed right-0 bottom-0 left-0 z-30 border-t border-[#EAE0D2]/15 bg-[#0D0C0B]/95 px-3 py-2 backdrop-blur-md md:hidden">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenCart}
              className="flex min-h-[44px] flex-1 items-center justify-between gap-2 rounded-md bg-[#D95D24] px-4 py-2 text-sm font-bold text-[#0D0C0B]"
            >
              <span className="flex items-center gap-2">
                <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Ver Pedido ({cartCount})</span>
              </span>
              <span className="tabular-nums">{formatBRL(cartSubtotal)}</span>
            </button>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Abrir WhatsApp da Ruckus"
              className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-md border border-[#EAE0D2]/20 bg-[#171513] text-[#D95D24]"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </>
  );
}
