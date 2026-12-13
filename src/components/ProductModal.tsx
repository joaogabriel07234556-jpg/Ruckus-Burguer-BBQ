import { useEffect, useState } from 'react';
import { Check, Minus, Plus, X } from 'lucide-react';
import { AddonOption, MenuItem, SelectedAddon } from '../types/order';
import { formatBRL } from '../utils/whatsapp';
import { ProductVisual } from './ProductVisual';

interface ProductModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onAddToCart: (
    item: MenuItem,
    quantity: number,
    selectedAddons: SelectedAddon[],
    itemNote: string
  ) => void;
}

export function ProductModal({ item, onClose, onAddToCart }: ProductModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);
  const [itemNote, setItemNote] = useState('');

  useEffect(() => {
    setQuantity(1);
    setSelectedAddonIds([]);
    setItemNote('');
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const availableAddons: AddonOption[] = item.addons ?? [];

  const toggleAddon = (addonId: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(addonId)
        ? prev.filter((id) => id !== addonId)
        : [...prev, addonId]
    );
  };

  const selectedAddons: SelectedAddon[] = availableAddons
    .filter((addon) => selectedAddonIds.includes(addon.id))
    .map((addon) => ({
      id: addon.id,
      name: addon.name,
      price: addon.price,
    }));

  const addonsUnitSum = selectedAddons.reduce((sum, a) => sum + a.price, 0);
  const totalPrice = (item.price + addonsUnitSum) * quantity;

  const handleConfirm = () => {
    onAddToCart(item, quantity, selectedAddons, itemNote.trim());
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-0 backdrop-blur-xs sm:items-center sm:p-4"
    >
      {/* Backdrop click */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0"
      />

      <div className="relative z-10 flex max-h-[92vh] w-full max-w-xl flex-col overflow-hidden rounded-t-2xl border border-[#EAE0D2]/15 bg-[#141210] sm:rounded-2xl">
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar detalhes do produto"
          className="absolute top-3 right-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-[#0D0C0B]/85 text-[#F2EAE0] border border-[#EAE0D2]/20 transition-colors hover:border-[#D95D24] hover:text-[#D95D24]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {/* Scrollable Content */}
        <div className="overflow-y-auto">
          <div className="aspect-[16/9] w-full overflow-hidden border-b border-[#EAE0D2]/10 bg-[#1A1714]">
            <ProductVisual item={item} />
          </div>

          <div className="p-5 sm:p-6">
            <div className="flex items-center gap-2 text-xs text-[#A89680]">
              <span className="font-semibold text-[#D95D24]">
                Item demonstrativo editável
              </span>
              {item.tag && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{item.tag}</span>
                </>
              )}
            </div>

            <h3
              id="product-modal-title"
              className="mt-2 font-display text-2xl font-bold text-[#F2EAE0]"
            >
              {item.name}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-[#C9B8A3]">
              {item.description}
            </p>

            <p className="mt-3 font-display text-lg font-semibold text-[#F2EAE0] tabular-nums">
              Base: {formatBRL(item.price)}
            </p>

            {/* Add-ons Section */}
            {availableAddons.length > 0 && (
              <div className="mt-6 border-t border-[#EAE0D2]/10 pt-5">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-display text-base font-semibold text-[#F2EAE0]">
                    Adicionais opcionais
                  </h4>
                  <span className="text-xs text-[#A89680]">
                    Selecione quantos desejar
                  </span>
                </div>

                <div className="mt-3 space-y-2">
                  {availableAddons.map((addon) => {
                    const checked = selectedAddonIds.includes(addon.id);
                    return (
                      <label
                        key={addon.id}
                        className={`flex min-h-[46px] cursor-pointer items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-sm transition-colors ${
                          checked
                            ? 'border-[#D95D24] bg-[#D95D24]/10 text-[#F2EAE0]'
                            : 'border-[#EAE0D2]/10 bg-[#1A1714] text-[#C9B8A3] hover:border-[#EAE0D2]/25'
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleAddon(addon.id)}
                            className="sr-only"
                          />
                          <span
                            aria-hidden="true"
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                              checked
                                ? 'border-[#D95D24] bg-[#D95D24] text-[#0D0C0B]'
                                : 'border-[#EAE0D2]/30 bg-[#0D0C0B]'
                            }`}
                          >
                            {checked && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                          </span>
                          <span>{addon.name}</span>
                        </span>

                        <span className="shrink-0 font-medium text-[#F2EAE0] tabular-nums">
                          + {formatBRL(addon.price)}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Item Note */}
            <div className="mt-6 border-t border-[#EAE0D2]/10 pt-5">
              <label
                htmlFor="item-note-input"
                className="block text-sm font-medium text-[#F2EAE0]"
              >
                Observação do item (opcional)
              </label>
              <textarea
                id="item-note-input"
                rows={2}
                value={itemNote}
                onChange={(e) => setItemNote(e.target.value)}
                placeholder="Ex.: ponto da carne, retirar ingrediente, embalagem separada..."
                className="mt-2 w-full rounded-md border border-[#EAE0D2]/15 bg-[#1A1714] px-3.5 py-2.5 text-sm text-[#F2EAE0] placeholder:text-[#8E7D6A] focus:border-[#D95D24] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Sticky Modal Footer */}
        <div className="flex items-center justify-between gap-4 border-t border-[#EAE0D2]/10 bg-[#110F0D] px-5 py-4 sm:px-6">
          {/* Quantity Stepper */}
          <div className="flex items-center rounded-md border border-[#EAE0D2]/20 bg-[#1A1714]">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="Diminuir quantidade"
              className="flex h-11 w-11 items-center justify-center text-[#EAE0D2] transition-colors hover:text-[#D95D24] disabled:opacity-40"
              disabled={quantity <= 1}
            >
              <Minus className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="min-w-[2.25rem] text-center text-sm font-bold text-[#F2EAE0] tabular-nums">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              aria-label="Aumentar quantidade"
              className="flex h-11 w-11 items-center justify-center text-[#EAE0D2] transition-colors hover:text-[#D95D24]"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleConfirm}
            className="flex min-h-[44px] flex-1 items-center justify-between gap-3 rounded-md bg-[#D95D24] px-5 py-2.5 text-sm font-bold text-[#0D0C0B] transition-colors hover:bg-[#E86C31]"
          >
            <span>Adicionar</span>
            <span className="tabular-nums">{formatBRL(totalPrice)}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
