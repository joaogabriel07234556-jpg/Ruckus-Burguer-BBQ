import { BUSINESS_INFO, STORE_UNITS } from '../data/business';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#090807] py-12 text-sm text-[#A89680]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-[#EAE0D2]/10 pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <img
                src={BUSINESS_INFO.logoUrl}
                alt={`Logo ${BUSINESS_INFO.brandName}`}
                className="h-12 w-12 shrink-0 rounded-full object-cover ring-1 ring-[#EAE0D2]/15"
              />
              <p className="font-display text-xl font-bold tracking-wide text-[#F2EAE0]">
                {BUSINESS_INFO.brandName}
              </p>
            </div>
            <p className="mt-3 max-w-sm leading-relaxed">
              Hamburgueria artesanal e churrasco em Alfenas-MG. Delivery, retirada no balcão e atendimento presencial com mesas ao ar livre de terça a domingo.
            </p>
            <p className="mt-4 text-xs text-[#8E7D6A]">
              WhatsApp oficial:{' '}
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#D95D24] underline-offset-4 hover:underline tabular-nums"
              >
                {BUSINESS_INFO.whatsappDisplay}
              </a>
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="font-display text-sm font-semibold tracking-wider text-[#F2EAE0] uppercase">
              Unidades em Alfenas-MG
            </p>
            <ul className="mt-3 space-y-3 text-xs leading-relaxed">
              {STORE_UNITS.map((unit) => (
                <li key={unit.id}>
                  <span className="block font-medium text-[#EAE0D2]">
                    {unit.name}
                  </span>
                  <span>
                    {unit.streetAddress}, {unit.neighborhood} · {unit.cityState}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="font-display text-sm font-semibold tracking-wider text-[#F2EAE0] uppercase">
              Navegação
            </p>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <a href="#inicio" className="hover:text-[#F2EAE0]">
                  Início
                </a>
              </li>
              <li>
                <a href="#cardapio" className="hover:text-[#F2EAE0]">
                  Cardápio digital
                </a>
              </li>
              <li>
                <a href="#sobre" className="hover:text-[#F2EAE0]">
                  Sobre a hamburgueria
                </a>
              </li>
              <li>
                <a href="#unidades" className="hover:text-[#F2EAE0]">
                  Unidades e Google Maps
                </a>
              </li>
              <li>
                <a href="#informacoes" className="hover:text-[#F2EAE0]">
                  Informações comerciais
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 text-xs text-[#8E7D6A] sm:flex-row sm:items-center">
          <p>
            © {currentYear} {BUSINESS_INFO.brandName} · Alfenas-MG.
          </p>
          <p>
            Avaliação {BUSINESS_INFO.googleRating.score} estrelas no Google (
            {BUSINESS_INFO.googleRating.reviewCount} avaliações).
          </p>
        </div>
      </div>
    </footer>
  );
}
