import { Flame, Star } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

export function AboutSection() {
  return (
    <section
      id="sobre"
      className="border-b border-[#EAE0D2]/10 bg-[#12100E] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Visual Column */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-[#EAE0D2]/10 bg-[#171513]">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src="/src/assets/images/menu_churrasco_brasa_1797172218278.jpg"
                  alt="Churrasco na brasa preparado na Ruckus Burguer & BBQ"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-[#EAE0D2]/10 px-5 py-4">
                <div className="flex items-center gap-2 text-sm font-medium text-[#F2EAE0]">
                  <Star
                    className="h-4 w-4 fill-[#D95D24] text-[#D95D24]"
                    aria-hidden="true"
                  />
                  <span className="tabular-nums">
                    {BUSINESS_INFO.googleRating.score} estrelas no Google
                  </span>
                </div>
                <span className="text-xs text-[#A89680] tabular-nums">
                  {BUSINESS_INFO.googleRating.reviewCount} avaliações
                </span>
              </div>
            </div>
          </div>

          {/* Story & Differentiators Column */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#D95D24] uppercase">
              <Flame className="h-4 w-4" aria-hidden="true" />
              <span>Sobre a hamburgueria</span>
            </div>

            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F2EAE0] text-balance sm:text-4xl">
              {BUSINESS_INFO.about.title}
            </h2>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#C9B8A3]">
              {BUSINESS_INFO.about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#EAE0D2]/10 pt-8 sm:grid-cols-3">
              {BUSINESS_INFO.about.highlights.map((item) => (
                <div key={item.label}>
                  <h3 className="font-display text-lg font-semibold text-[#F2EAE0]">
                    {item.label}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#A89680]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
