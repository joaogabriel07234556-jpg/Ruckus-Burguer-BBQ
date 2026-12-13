import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { href: '#inicio', label: 'Início' },
  { href: '#cardapio', label: 'Cardápio' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#unidades', label: 'Unidades' },
  { href: '#informacoes', label: 'Informações' },
];

export function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#EAE0D2]/10 bg-[#0D0C0B]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark (single line, no subtitles or badges) */}
        <a
          href="#inicio"
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D95D24]"
        >
          <img
            src={BUSINESS_INFO.logoUrl}
            alt={`Logo ${BUSINESS_INFO.brandName}`}
            className="h-10 w-10 shrink-0 rounded-full object-cover ring-1 ring-[#EAE0D2]/15"
          />
          <span className="font-display text-lg font-bold tracking-wide text-[#F2EAE0] sm:text-xl">
            {BUSINESS_INFO.brandName}
          </span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 text-sm font-medium text-[#C9B8A3] transition-colors duration-150 hover:text-[#F2EAE0] hover:underline hover:underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D95D24]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Abrir carrinho de pedidos com ${cartCount} itens`}
            className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap shrink-0 rounded-md bg-[#D95D24] px-4 py-2 text-sm font-semibold text-[#0D0C0B] transition-colors duration-150 hover:bg-[#E86C31] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2EAE0]"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Pedido</span>
            <span className="tabular-nums font-bold">({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu de navegação'}
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-md border border-[#EAE0D2]/15 bg-[#171513] text-[#F2EAE0] transition-colors hover:border-[#D95D24]/60 lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <nav
          aria-label="Navegação mobile"
          className="border-t border-[#EAE0D2]/10 bg-[#12100E] px-4 py-3 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-md px-3 text-base font-medium text-[#EAE0D2] transition-colors hover:bg-[#1E1B18] hover:text-[#D95D24]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
