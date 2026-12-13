import { Clock, ExternalLink, MapPin, ShoppingBag } from 'lucide-react';
import { STORE_UNITS } from '../data/business';

interface LocationsSectionProps {
  onOrderPickupAtUnit: (unitId: string) => void;
}

export function LocationsSection({ onOrderPickupAtUnit }: LocationsSectionProps) {
  return (
    <section
      id="unidades"
      className="border-b border-[#EAE0D2]/10 bg-[#12100E] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#D95D24] uppercase">
            Unidades e localização
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F2EAE0] text-balance sm:text-4xl">
            Duas casas em Alfenas-MG para atender você
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#C9B8A3]">
            Escolha a unidade mais próxima para aproveitar nosso atendimento presencial com mesas ao ar livre ou retirar seu pedido no balcão.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {STORE_UNITS.map((unit, index) => (
            <article
              key={unit.id}
              className="flex flex-col justify-between rounded-xl border border-[#EAE0D2]/10 bg-[#171513] p-6 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between gap-4 border-b border-[#EAE0D2]/10 pb-4">
                  <span className="text-xs font-semibold tracking-wider text-[#D95D24] uppercase">
                    0{index + 1}. {unit.neighborhood}
                  </span>
                  <span className="text-xs text-[#A89680]">{unit.cityState}</span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold text-[#F2EAE0]">
                  {unit.name}
                </h3>

                <div className="mt-4 space-y-2.5 text-sm text-[#C9B8A3]">
                  <p className="flex items-start gap-2.5">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#D95D24]"
                      aria-hidden="true"
                    />
                    <span>
                      {unit.streetAddress}, {unit.neighborhood}, {unit.cityState}
                    </span>
                  </p>
                  <p className="flex items-start gap-2.5">
                    <Clock
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#D95D24]"
                      aria-hidden="true"
                    />
                    <span>{unit.hoursNote}</span>
                  </p>
                </div>

                {/* Unboxed inline metadata list */}
                <p className="mt-5 text-xs text-[#A89680]">
                  {unit.features.join(' · ')}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#EAE0D2]/10 pt-5">
                <a
                  href={unit.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap shrink-0 rounded-md bg-[#D95D24] px-5 py-2.5 text-sm font-semibold text-[#0D0C0B] transition-colors duration-150 hover:bg-[#E86C31] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2EAE0]"
                >
                  <span>Abrir no Google Maps</span>
                  <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => onOrderPickupAtUnit(unit.id)}
                  className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap shrink-0 rounded-md border border-[#EAE0D2]/20 bg-[#1E1B18] px-4 py-2.5 text-sm font-medium text-[#F2EAE0] transition-colors duration-150 hover:border-[#D95D24] hover:text-[#D95D24]"
                >
                  <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Retirar nesta unidade</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
