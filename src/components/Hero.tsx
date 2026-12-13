import { ArrowDownRight, MapPin, ShoppingBag, Star, Truck } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

interface HeroProps {
  onOrderClick: () => void;
}

export function Hero({ onOrderClick }: HeroProps) {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-[#EAE0D2]/10 bg-[#0D0C0B]"
    >
      {/* Background Hero Photography with Measured Scrim */}
      <div className="relative mx-auto max-w-7xl px-4 pt-8 pb-12 sm:px-6 lg:px-8 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy Column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-medium tracking-wider text-[#D95D24] uppercase sm:text-sm">
              {BUSINESS_INFO.hero.kicker}
            </p>

            <h1 className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-tight text-[#F2EAE0] text-balance sm:text-5xl lg:text-[3.75rem]">
              {BUSINESS_INFO.hero.headline}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#C9B8A3] sm:text-lg">
              {BUSINESS_INFO.hero.subheadline}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOrderClick}
                className="inline-flex min-h-[48px] items-center gap-2.5 whitespace-nowrap shrink-0 rounded-md bg-[#D95D24] px-7 py-3 text-sm font-bold tracking-wide text-[#0D0C0B] transition-colors duration-150 hover:bg-[#E86C31] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2EAE0]"
              >
                <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{BUSINESS_INFO.hero.primaryCta}</span>
              </button>

              <a
                href="#cardapio"
                className="inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap shrink-0 rounded-md border border-[#EAE0D2]/25 bg-[#171513] px-6 py-3 text-sm font-semibold tracking-wide text-[#F2EAE0] transition-colors duration-150 hover:border-[#D95D24] hover:text-[#D95D24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D95D24]"
              >
                <span>{BUSINESS_INFO.hero.secondaryCta}</span>
                <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            {/* Adjacent Social Proof & Service Summary */}
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#EAE0D2]/10 pt-6 text-sm text-[#C9B8A3]">
              <div className="flex items-center gap-1.5 font-semibold text-[#F2EAE0]">
                <Star
                  className="h-4 w-4 fill-[#D95D24] text-[#D95D24]"
                  aria-hidden="true"
                />
                <span className="tabular-nums">
                  {BUSINESS_INFO.googleRating.score}
                </span>
                <span className="font-normal text-[#C9B8A3]">
                  ({BUSINESS_INFO.googleRating.reviewCount} avaliações no Google)
                </span>
              </div>
              <span aria-hidden="true" className="text-[#EAE0D2]/30">
                ·
              </span>
              <div className="flex items-center gap-1.5">
                <Truck className="h-4 w-4 text-[#D95D24]" aria-hidden="true" />
                <span>Delivery e retirada em Alfenas</span>
              </div>
            </div>
          </div>

          {/* Right Featured Photography Column */}
          <div className="relative lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#EAE0D2]/10 bg-[#171513] lg:h-full lg:min-h-[430px] lg:aspect-auto">
              <img
                src={BUSINESS_INFO.hero.heroImage}
                alt={BUSINESS_INFO.hero.heroImageAlt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0D0C0B]/85 via-[#0D0C0B]/15 to-transparent"
              />
              <div className="absolute right-0 bottom-0 left-0 flex flex-wrap items-end justify-between gap-4 p-5 sm:p-6">
                <div>
                  <p className="text-xs font-medium tracking-wider text-[#D95D24] uppercase">
                    {BUSINESS_INFO.brandName}
                  </p>
                  <p className="mt-1 font-display text-xl font-semibold text-[#F2EAE0] sm:text-2xl">
                    Preparo artesanal na brasa
                  </p>
                </div>
                <a
                  href="#unidades"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#EAE0D2] underline decoration-[#D95D24] underline-offset-4 hover:text-[#D95D24]"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#D95D24]" aria-hidden="true" />
                  <span>2 unidades em Alfenas-MG</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column Full-Width Proof & Service Strip Below Hero Split */}
        <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-[#EAE0D2]/10 bg-[#EAE0D2]/10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="bg-[#141210] p-5">
            <p className="text-xs font-medium text-[#C9B8A3]">Avaliação no Google</p>
            <p className="mt-1.5 font-display text-2xl font-bold text-[#F2EAE0] tabular-nums">
              4,8 / 5,0
            </p>
            <p className="mt-1 text-xs text-[#A89680]">
              Baseado em 127 avaliações de clientes
            </p>
          </div>
          <div className="bg-[#141210] p-5">
            <p className="text-xs font-medium text-[#C9B8A3]">Delivery e Retirada</p>
            <p className="mt-1.5 font-display text-2xl font-bold text-[#F2EAE0]">
              Pedido via WhatsApp
            </p>
            <p className="mt-1 text-xs text-[#A89680] tabular-nums">
              Atendimento direto: {BUSINESS_INFO.whatsappDisplay}
            </p>
          </div>
          <div className="bg-[#141210] p-5">
            <p className="text-xs font-medium text-[#C9B8A3]">Duas Unidades</p>
            <p className="mt-1.5 font-display text-2xl font-bold text-[#F2EAE0]">
              Alfenas-MG
            </p>
            <p className="mt-1 text-xs text-[#A89680]">
              Av. São José, 299 · Av. Afonso Pena, 735
            </p>
          </div>
          <div className="bg-[#141210] p-5">
            <p className="text-xs font-medium text-[#C9B8A3]">Funcionamento</p>
            <p className="mt-1.5 font-display text-2xl font-bold text-[#F2EAE0]">
              Terça a Domingo
            </p>
            <p className="mt-1 text-xs text-[#A89680]">
              Presencial, mesas ao ar livre e retirada
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
