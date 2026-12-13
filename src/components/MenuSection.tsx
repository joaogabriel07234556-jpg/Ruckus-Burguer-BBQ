import { useMemo, useState } from 'react';
import { Info, Plus, Search, SlidersHorizontal, X } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS, MENU_NOTICE } from '../data/menu';
import { MenuCategoryId, MenuItem } from '../types/order';
import { formatBRL } from '../utils/whatsapp';
import { ProductVisual } from './ProductVisual';

interface MenuSectionProps {
  onSelectItem: (item: MenuItem) => void;
  onQuickAdd: (item: MenuItem) => void;
}

export function MenuSection({ onSelectItem, onQuickAdd }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | MenuCategoryId>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categoryLabelMap = useMemo(() => {
    const map = new Map<MenuCategoryId, string>();
    MENU_CATEGORIES.forEach((c) => map.set(c.id, c.label));
    return map;
  }, []);

  const filteredItems = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCategory =
        activeCategory === 'all' || item.category === activeCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      const categoryLabel = categoryLabelMap.get(item.category)?.toLowerCase() ?? '';
      return (
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        categoryLabel.includes(query)
      );
    });
  }, [activeCategory, searchTerm, categoryLabelMap]);

  return (
    <section
      id="cardapio"
      className="border-b border-[#EAE0D2]/10 bg-[#0D0C0B] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Search */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#D95D24] uppercase">
              Cardápio digital
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F2EAE0] text-balance sm:text-4xl">
              Escolha seus favoritos e monte seu pedido
            </h2>
          </div>

          <div className="relative w-full lg:max-w-xs">
            <label htmlFor="menu-search" className="sr-only">
              Buscar produto no cardápio
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#A89680]"
              aria-hidden="true"
            />
            <input
              id="menu-search"
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar item ou categoria..."
              className="min-h-[44px] w-full rounded-md border border-[#EAE0D2]/15 bg-[#171513] pr-10 pl-10 text-sm text-[#F2EAE0] placeholder:text-[#8E7D6A] focus:border-[#D95D24] focus:outline-none"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                aria-label="Limpar busca"
                className="absolute top-1/2 right-2.5 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded text-[#A89680] hover:text-[#F2EAE0]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Editable Demo Catalog Notice */}
        <div className="mt-6 flex items-start gap-3 rounded-lg border border-[#D95D24]/30 bg-[#171310] px-4 py-3.5 text-sm text-[#D8C8B4]">
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-[#D95D24]"
            aria-hidden="true"
          />
          <p className="leading-relaxed">
            <strong className="font-semibold text-[#F2EAE0]">
              {MENU_NOTICE.title}:
            </strong>{' '}
            {MENU_NOTICE.description}
          </p>
        </div>

        {/* Category Filter Segmented Controls */}
        <div
          role="tablist"
          aria-label="Filtrar cardápio por categoria"
          className="mt-7 flex items-center gap-2 overflow-x-auto pb-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            onClick={() => setActiveCategory('all')}
            className={`min-h-[42px] whitespace-nowrap shrink-0 rounded-md px-4 py-2 text-sm font-medium transition-colors duration-150 ${
              activeCategory === 'all'
                ? 'bg-[#D95D24] font-semibold text-[#0D0C0B]'
                : 'border border-[#EAE0D2]/15 bg-[#171513] text-[#C9B8A3] hover:border-[#EAE0D2]/35 hover:text-[#F2EAE0]'
            }`}
          >
            Todos ({MENU_ITEMS.length})
          </button>

          {MENU_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category.id)}
                className={`min-h-[42px] whitespace-nowrap shrink-0 rounded-md px-4 py-2 text-sm font-medium transition-colors duration-150 ${
                  isSelected
                    ? 'bg-[#D95D24] font-semibold text-[#0D0C0B]'
                    : 'border border-[#EAE0D2]/15 bg-[#171513] text-[#C9B8A3] hover:border-[#EAE0D2]/35 hover:text-[#F2EAE0]'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        {filteredItems.length === 0 ? (
          <div className="mt-10 rounded-xl border border-[#EAE0D2]/10 bg-[#141210] px-6 py-12 text-center">
            <p className="font-display text-xl font-semibold text-[#F2EAE0]">
              Nenhum item encontrado
            </p>
            <p className="mt-2 text-sm text-[#A89680]">
              Tente outro termo de busca ou visualize todas as categorias.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchTerm('');
                setActiveCategory('all');
              }}
              className="mt-5 inline-flex min-h-[42px] items-center rounded-md border border-[#EAE0D2]/20 bg-[#1E1B18] px-5 py-2 text-sm font-medium text-[#F2EAE0] hover:border-[#D95D24]"
            >
              Ver todo o cardápio
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item) => {
              const hasAddons = Boolean(item.addons && item.addons.length > 0);
              const categoryName = categoryLabelMap.get(item.category) ?? '';

              return (
                <article
                  key={item.id}
                  className="group flex flex-col overflow-hidden rounded-xl border border-[#EAE0D2]/10 bg-[#141210] transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#D95D24]/40"
                >
                  {/* 4:3 Image Container */}
                  <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#EAE0D2]/10 bg-[#1A1714]">
                    <ProductVisual item={item} />
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-5">
                    {/* Unboxed Metadata Line (Zero-Pill Discipline) */}
                    <div className="flex items-center gap-2 text-xs text-[#A89680]">
                      <span className="font-medium text-[#D95D24]">
                        {categoryName}
                      </span>
                      {item.tag && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{item.tag}</span>
                        </>
                      )}
                    </div>

                    <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-[#F2EAE0]">
                      {item.name}
                    </h3>

                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#B8A895]">
                      {item.description}
                    </p>

                    {/* Price & Action Footer */}
                    <div className="mt-5 flex items-center justify-between gap-4 border-t border-[#EAE0D2]/10 pt-4">
                      <div>
                        <span className="block text-[11px] text-[#8E7D6A]">
                          Valor demonstrativo
                        </span>
                        <span className="font-display text-xl font-bold text-[#F2EAE0] tabular-nums">
                          {formatBRL(item.price)}
                        </span>
                      </div>

                      {hasAddons ? (
                        <button
                          type="button"
                          onClick={() => onSelectItem(item)}
                          className="inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md bg-[#D95D24] px-4 py-2 text-sm font-semibold text-[#0D0C0B] transition-colors duration-150 hover:bg-[#E86C31] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2EAE0]"
                        >
                          <SlidersHorizontal className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>Montar e Adicionar</span>
                        </button>
                      ) : (
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onSelectItem(item)}
                            className="inline-flex min-h-[42px] items-center whitespace-nowrap shrink-0 rounded-md border border-[#EAE0D2]/20 bg-[#1B1815] px-3 py-2 text-xs font-medium text-[#EAE0D2] transition-colors hover:border-[#D95D24]"
                          >
                            Detalhes
                          </button>
                          <button
                            type="button"
                            onClick={() => onQuickAdd(item)}
                            className="inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md bg-[#D95D24] px-4 py-2 text-sm font-semibold text-[#0D0C0B] transition-colors duration-150 hover:bg-[#E86C31] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2EAE0]"
                          >
                            <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
                            <span>Adicionar</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
