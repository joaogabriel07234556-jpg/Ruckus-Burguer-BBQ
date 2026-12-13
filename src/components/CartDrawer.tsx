import { useEffect, useRef, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { BUSINESS_INFO, STORE_UNITS } from '../data/business';
import { CartItem, OrderCustomerDetails, PaymentMethod } from '../types/order';
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppUrl,
  calculateCartSubtotal,
  formatBRL,
} from '../utils/whatsapp';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  customerDetails: OrderCustomerDetails;
  onUpdateDetails: (updates: Partial<OrderCustomerDetails>) => void;
  onUpdateQuantity: (cartItemId: string, delta: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onClearCart: () => void;
}

const PAYMENT_OPTIONS: { id: PaymentMethod; label: string }[] = [
  { id: 'pix', label: 'Pix' },
  { id: 'credit', label: 'Cartão de Crédito' },
  { id: 'debit', label: 'Cartão de Débito' },
  { id: 'cash', label: 'Dinheiro' },
];

export function CartDrawer({
  isOpen,
  onClose,
  items,
  customerDetails,
  onUpdateDetails,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [formError, setFormError] = useState<string | null>(null);
  const [readyPayload, setReadyPayload] = useState<{
    message: string;
    url: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);
  const whatsappLinkRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Clear generated order summary whenever cart or details change
  useEffect(() => {
    setReadyPayload(null);
    setFormError(null);
  }, [items, customerDetails]);

  if (!isOpen) return null;

  const subtotal = calculateCartSubtotal(items);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const handlePrepareOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (items.length === 0) {
      setFormError('Adicione pelo menos um item do cardápio antes de finalizar.');
      return;
    }

    if (!customerDetails.customerName.trim()) {
      setFormError('Informe seu nome para identificar o pedido.');
      return;
    }

    if (customerDetails.fulfillment === 'delivery') {
      if (!customerDetails.streetAddress.trim()) {
        setFormError('Informe a rua e o número para entrega em Alfenas.');
        return;
      }
      if (!customerDetails.neighborhood.trim()) {
        setFormError('Informe o bairro para entrega.');
        return;
      }
    }

    const message = buildWhatsAppOrderMessage(items, customerDetails);
    const url = buildWhatsAppUrl(message);
    setReadyPayload({ message, url });

    // Trigger clean anchor navigation on next frame (avoids window.open)
    requestAnimationFrame(() => {
      whatsappLinkRef.current?.click();
    });
  };

  const handleCopyMessage = async () => {
    if (!readyPayload) return;
    try {
      await navigator.clipboard.writeText(readyPayload.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored silently if clipboard is restricted
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-xs"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0"
      />

      <aside className="relative z-10 flex h-full w-full max-w-lg flex-col border-l border-[#EAE0D2]/15 bg-[#12100E] shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#EAE0D2]/10 px-5 py-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#D95D24]" aria-hidden="true" />
            <h2
              id="cart-drawer-title"
              className="font-display text-xl font-bold text-[#F2EAE0]"
            >
              Seu Pedido <span className="tabular-nums">({totalCount})</span>
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {items.length > 0 && (
              <button
                type="button"
                onClick={onClearCart}
                className="min-h-[40px] rounded px-2.5 text-xs font-medium text-[#A89680] transition-colors hover:text-[#F2EAE0]"
              >
                Limpar
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar carrinho"
              className="flex h-10 w-10 items-center justify-center rounded-md border border-[#EAE0D2]/15 bg-[#1A1714] text-[#F2EAE0] transition-colors hover:border-[#D95D24]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Drawer Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#EAE0D2]/15 bg-[#1A1714] text-[#D95D24]">
                <ShoppingBag className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold text-[#F2EAE0]">
                Seu carrinho está vazio
              </h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#A89680]">
                Escolha hambúrgueres, combos, porções ou churrasco no cardápio digital para montar seu pedido.
              </p>
              <div className="mt-6 flex flex-col gap-3 w-full max-w-xs">
                <a
                  href="#cardapio"
                  onClick={onClose}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#D95D24] px-5 py-2.5 text-sm font-bold text-[#0D0C0B] transition-colors hover:bg-[#E86C31]"
                >
                  Explorar Cardápio
                </a>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#EAE0D2]/20 bg-[#1A1714] px-5 py-2.5 text-sm font-medium text-[#F2EAE0] transition-colors hover:border-[#D95D24]"
                >
                  <MessageCircle className="h-4 w-4 text-[#D95D24]" aria-hidden="true" />
                  <span>Falar no WhatsApp {BUSINESS_INFO.whatsappDisplay}</span>
                </a>
              </div>
            </div>
          ) : (
            <form id="whatsapp-order-form" onSubmit={handlePrepareOrder} className="space-y-6">
              {/* Itemized List */}
              <div className="space-y-3">
                {items.map((item) => {
                  const addonsSum = item.selectedAddons.reduce(
                    (acc, addon) => acc + addon.price,
                    0
                  );
                  const lineTotal = (item.unitPrice + addonsSum) * item.quantity;

                  return (
                    <div
                      key={item.cartItemId}
                      className="rounded-xl border border-[#EAE0D2]/10 bg-[#171513] p-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0 flex-1">
                          <h3 className="font-display text-base font-semibold text-[#F2EAE0]">
                            {item.name}
                          </h3>
                          <p className="mt-0.5 text-xs text-[#A89680] tabular-nums">
                            Unitário: {formatBRL(item.unitPrice)}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.cartItemId)}
                          aria-label={`Remover ${item.name}`}
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded text-[#A89680] transition-colors hover:bg-[#8B1E1E]/25 hover:text-[#F2EAE0]"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>

                      {item.selectedAddons.length > 0 && (
                        <ul className="mt-2 space-y-0.5 text-xs text-[#C9B8A3]">
                          {item.selectedAddons.map((addon) => (
                            <li key={addon.id} className="flex justify-between gap-2">
                              <span>+ {addon.name}</span>
                              <span className="tabular-nums text-[#A89680]">
                                {formatBRL(addon.price)}
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {item.itemNote && (
                        <p className="mt-2 text-xs italic text-[#A89680]">
                          Obs.: {item.itemNote}
                        </p>
                      )}

                      <div className="mt-3 flex items-center justify-between gap-3 border-t border-[#EAE0D2]/10 pt-3">
                        <div className="flex items-center rounded-md border border-[#EAE0D2]/15 bg-[#110F0D]">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.cartItemId, -1)}
                            aria-label={`Diminuir quantidade de ${item.name}`}
                            className="flex h-9 w-9 items-center justify-center text-[#EAE0D2] hover:text-[#D95D24]"
                          >
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <span className="min-w-[2rem] text-center text-xs font-bold text-[#F2EAE0] tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.cartItemId, 1)}
                            aria-label={`Aumentar quantidade de ${item.name}`}
                            className="flex h-9 w-9 items-center justify-center text-[#EAE0D2] hover:text-[#D95D24]"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <span className="font-display text-base font-bold text-[#F2EAE0] tabular-nums">
                          {formatBRL(lineTotal)}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Totals Summary */}
              <div className="rounded-xl border border-[#EAE0D2]/10 bg-[#171513] p-4 space-y-2 text-sm">
                <div className="flex items-center justify-between text-[#C9B8A3]">
                  <span>Subtotal dos itens</span>
                  <span className="font-semibold text-[#F2EAE0] tabular-nums">
                    {formatBRL(subtotal)}
                  </span>
                </div>
                <div className="flex items-center justify-between border-t border-[#EAE0D2]/10 pt-2 text-base font-bold text-[#F2EAE0]">
                  <span>Total estimado</span>
                  <span className="font-display text-xl text-[#D95D24] tabular-nums">
                    {formatBRL(subtotal)}
                  </span>
                </div>
                {customerDetails.fulfillment === 'delivery' && (
                  <p className="text-xs text-[#A89680]">
                    Taxa de entrega em Alfenas a confirmar pelo WhatsApp conforme o bairro.
                  </p>
                )}
              </div>

              {/* Fulfillment Toggle: Delivery vs Pickup */}
              <div className="space-y-4 border-t border-[#EAE0D2]/10 pt-5">
                <div>
                  <span className="block text-sm font-semibold text-[#F2EAE0]">
                    Como deseja receber?
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => onUpdateDetails({ fulfillment: 'delivery' })}
                      className={`flex min-h-[44px] items-center justify-center gap-2 rounded-md border px-3 py-2 text-sm font-semibold transition-colors ${
                        customerDetails.fulfillment === 'delivery'
                          ? 'border-[#D95D24] bg-[#D95D24] text-[#0D0C0B]'
                          : 'border-[#EAE0D2]/15 bg-[#171513] text-[#C9B8A3] hover:text-[#F2EAE0]'
                      }`}
                    >
                      <Truck className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Delivery</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onUpdateDetails({ fulfillment: 'pickup' })}
                      className={`flex min-h-[44px] items-center justify-center gap-2 rounded-md border px-3 py-2 text-sm font-semibold transition-colors ${
                        customerDetails.fulfillment === 'pickup'
                          ? 'border-[#D95D24] bg-[#D95D24] text-[#0D0C0B]'
                          : 'border-[#EAE0D2]/15 bg-[#171513] text-[#C9B8A3] hover:text-[#F2EAE0]'
                      }`}
                    >
                      <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Retirada</span>
                    </button>
                  </div>
                </div>

                {/* Customer Name */}
                <div>
                  <label
                    htmlFor="customer-name"
                    className="block text-sm font-medium text-[#F2EAE0]"
                  >
                    Seu nome <span className="text-[#D95D24]">*</span>
                  </label>
                  <input
                    id="customer-name"
                    type="text"
                    required
                    value={customerDetails.customerName}
                    onChange={(e) =>
                      onUpdateDetails({ customerName: e.target.value })
                    }
                    placeholder="Como podemos chamar você?"
                    className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#EAE0D2]/15 bg-[#171513] px-3.5 text-sm text-[#F2EAE0] placeholder:text-[#8E7D6A] focus:border-[#D95D24] focus:outline-none"
                  />
                </div>

                {/* Delivery Address or Pickup Unit */}
                {customerDetails.fulfillment === 'delivery' ? (
                  <div className="space-y-3">
                    <div>
                      <label
                        htmlFor="street-address"
                        className="block text-sm font-medium text-[#F2EAE0]"
                      >
                        Endereço (Rua e número) <span className="text-[#D95D24]">*</span>
                      </label>
                      <input
                        id="street-address"
                        type="text"
                        required
                        value={customerDetails.streetAddress}
                        onChange={(e) =>
                          onUpdateDetails({ streetAddress: e.target.value })
                        }
                        placeholder="Ex.: Rua das Flores, 120"
                        className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#EAE0D2]/15 bg-[#171513] px-3.5 text-sm text-[#F2EAE0] placeholder:text-[#8E7D6A] focus:border-[#D95D24] focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="neighborhood"
                          className="block text-sm font-medium text-[#F2EAE0]"
                        >
                          Bairro <span className="text-[#D95D24]">*</span>
                        </label>
                        <input
                          id="neighborhood"
                          type="text"
                          required
                          value={customerDetails.neighborhood}
                          onChange={(e) =>
                            onUpdateDetails({ neighborhood: e.target.value })
                          }
                          placeholder="Bairro em Alfenas"
                          className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#EAE0D2]/15 bg-[#171513] px-3.5 text-sm text-[#F2EAE0] placeholder:text-[#8E7D6A] focus:border-[#D95D24] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="reference"
                          className="block text-sm font-medium text-[#F2EAE0]"
                        >
                          Referência / Apto
                        </label>
                        <input
                          id="reference"
                          type="text"
                          value={customerDetails.reference}
                          onChange={(e) =>
                            onUpdateDetails({ reference: e.target.value })
                          }
                          placeholder="Ex.: Apto 202, próx. praça"
                          className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#EAE0D2]/15 bg-[#171513] px-3.5 text-sm text-[#F2EAE0] placeholder:text-[#8E7D6A] focus:border-[#D95D24] focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div>
                    <span className="block text-sm font-medium text-[#F2EAE0]">
                      Unidade para retirada
                    </span>
                    <div className="mt-2 space-y-2">
                      {STORE_UNITS.map((unit) => {
                        const selected = customerDetails.pickupUnitId === unit.id;
                        return (
                          <label
                            key={unit.id}
                            className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3 text-sm transition-colors ${
                              selected
                                ? 'border-[#D95D24] bg-[#D95D24]/10 text-[#F2EAE0]'
                                : 'border-[#EAE0D2]/10 bg-[#171513] text-[#C9B8A3]'
                            }`}
                          >
                            <input
                              type="radio"
                              name="pickupUnit"
                              value={unit.id}
                              checked={selected}
                              onChange={() =>
                                onUpdateDetails({ pickupUnitId: unit.id })
                              }
                              className="mt-1 accent-[#D95D24]"
                            />
                            <div>
                              <span className="block font-semibold text-[#F2EAE0]">
                                {unit.name}
                              </span>
                              <span className="text-xs text-[#A89680]">
                                {unit.streetAddress}, {unit.neighborhood}
                              </span>
                            </div>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Payment Method */}
                <div>
                  <span className="block text-sm font-medium text-[#F2EAE0]">
                    Forma de pagamento
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {PAYMENT_OPTIONS.map((option) => {
                      const active = customerDetails.paymentMethod === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() =>
                            onUpdateDetails({ paymentMethod: option.id })
                          }
                          className={`min-h-[42px] rounded-md border px-3 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                            active
                              ? 'border-[#D95D24] bg-[#D95D24]/15 text-[#F2EAE0]'
                              : 'border-[#EAE0D2]/15 bg-[#171513] text-[#C9B8A3] hover:text-[#F2EAE0]'
                          }`}
                        >
                          {option.label}
                        </button>
                      );
                    })}
                  </div>

                  {customerDetails.paymentMethod === 'cash' && (
                    <div className="mt-3">
                      <label
                        htmlFor="cash-change"
                        className="block text-xs font-medium text-[#C9B8A3]"
                      >
                        Precisa de troco para quanto? (opcional)
                      </label>
                      <input
                        id="cash-change"
                        type="text"
                        value={customerDetails.cashChangeFor}
                        onChange={(e) =>
                          onUpdateDetails({ cashChangeFor: e.target.value })
                        }
                        placeholder="Ex.: R$ 100,00 ou Não precisa"
                        className="mt-1.5 min-h-[42px] w-full rounded-md border border-[#EAE0D2]/15 bg-[#171513] px-3.5 text-sm text-[#F2EAE0] placeholder:text-[#8E7D6A] focus:border-[#D95D24] focus:outline-none"
                      />
                    </div>
                  )}
                </div>

                {/* General Notes */}
                <div>
                  <label
                    htmlFor="general-notes"
                    className="block text-sm font-medium text-[#F2EAE0]"
                  >
                    Observações do pedido (opcional)
                  </label>
                  <textarea
                    id="general-notes"
                    rows={2}
                    value={customerDetails.generalNotes}
                    onChange={(e) =>
                      onUpdateDetails({ generalNotes: e.target.value })
                    }
                    placeholder="Alguma instrução para entrega, talheres ou preparo?"
                    className="mt-1.5 w-full rounded-md border border-[#EAE0D2]/15 bg-[#171513] px-3.5 py-2.5 text-sm text-[#F2EAE0] placeholder:text-[#8E7D6A] focus:border-[#D95D24] focus:outline-none"
                  />
                </div>
              </div>

              {formError && (
                <div
                  role="alert"
                  className="rounded-lg border border-[#8B1E1E] bg-[#8B1E1E]/20 px-4 py-3 text-sm text-[#F2EAE0]"
                >
                  {formError}
                </div>
              )}

              {/* Ready to send confirmation & direct WhatsApp link + copy fallback */}
              {readyPayload && (
                <div className="rounded-xl border border-[#D95D24]/40 bg-[#1B1510] p-4 space-y-3">
                  <p className="text-sm font-semibold text-[#F2EAE0]">
                    Mensagem do pedido gerada!
                  </p>
                  <p className="text-xs leading-relaxed text-[#C9B8A3]">
                    Caso o WhatsApp não tenha aberto automaticamente, clique no botão abaixo para enviar seu pedido para {BUSINESS_INFO.whatsappDisplay} e aguarde a confirmação da equipe.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={readyPayload.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#D95D24] px-4 py-2 text-sm font-bold text-[#0D0C0B] hover:bg-[#E86C31]"
                    >
                      <span>Abrir WhatsApp Agora</span>
                      <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex min-h-[42px] items-center justify-center gap-1.5 whitespace-nowrap rounded-md border border-[#EAE0D2]/20 bg-[#141210] px-3.5 py-2 text-xs font-medium text-[#F2EAE0] hover:border-[#D95D24]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-[#D95D24]" aria-hidden="true" />
                          <span>Copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>Copiar texto</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {/* Hidden anchor triggered cleanly upon valid form submit */}
              <a
                ref={whatsappLinkRef}
                href={readyPayload?.url ?? '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="sr-only"
                tabIndex={-1}
              >
                Abrir WhatsApp
              </a>
            </form>
          )}
        </div>

        {/* Sticky Drawer Footer */}
        {items.length > 0 && (
          <div className="border-t border-[#EAE0D2]/10 bg-[#0D0C0B] px-5 py-4 sm:px-6">
            <button
              type="submit"
              form="whatsapp-order-form"
              className="flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-md bg-[#D95D24] px-6 py-3 text-sm font-bold text-[#0D0C0B] transition-colors hover:bg-[#E86C31] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2EAE0]"
            >
              <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Enviar Pedido pelo WhatsApp · {formatBRL(subtotal)}</span>
            </button>
            <p className="mt-2 text-center text-[11px] text-[#8E7D6A]">
              Sem pagamento online: você finaliza e confirma direto no WhatsApp {BUSINESS_INFO.whatsappDisplay}.
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
