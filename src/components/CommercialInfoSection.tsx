import { ExternalLink, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function CommercialInfoSection() {
  return (
    <section
      id="informacoes"
      className="border-b border-[#EAE0D2]/10 bg-[#0D0C0B] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#D95D24] uppercase">
              Informações comerciais
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F2EAE0] text-balance sm:text-4xl">
              Estrutura pensada para receber você ou entregar em casa
            </h2>
          </div>

          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap shrink-0 self-start rounded-md border border-[#EAE0D2]/20 bg-[#171513] px-5 py-2.5 text-sm font-semibold text-[#F2EAE0] transition-colors hover:border-[#D95D24] hover:text-[#D95D24] lg:self-auto"
          >
            <MessageCircle className="h-4 w-4 text-[#D95D24]" aria-hidden="true" />
            <span>WhatsApp {BUSINESS_INFO.whatsappDisplay}</span>
          </a>
        </div>

        {/* 6 Commercial Features Grid */}
        <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-[#EAE0D2]/10 bg-[#EAE0D2]/10 sm:grid-cols-2 lg:grid-cols-3">
          {BUSINESS_INFO.commercialAmenities.map((item, idx) => (
            <div key={item.title} className="bg-[#141210] p-6">
              <span className="text-xs font-semibold text-[#D95D24] tabular-nums">
                0{idx + 1}.
              </span>
              <h3 className="mt-2 font-display text-xl font-semibold text-[#F2EAE0]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#B8A895]">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Social Media & Operating Hours Confirmation Note */}
        <div className="mt-8 flex flex-col justify-between gap-6 rounded-xl border border-[#EAE0D2]/10 bg-[#141210] p-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-[#F2EAE0]">
              Funcionamento: {BUSINESS_INFO.operatingDays}
            </p>
            <p className="mt-1 text-sm text-[#A89680]">
              {BUSINESS_INFO.operatingHoursStatus}. Acompanhe novidades e promoções pelas redes sociais.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={BUSINESS_INFO.socialLinks.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap rounded-md border border-[#EAE0D2]/20 bg-[#1C1916] px-4 py-2 text-sm font-medium text-[#F2EAE0] transition-colors hover:border-[#D95D24] hover:text-[#D95D24]"
            >
              <span>Instagram</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={BUSINESS_INFO.socialLinks.facebook.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap rounded-md border border-[#EAE0D2]/20 bg-[#1C1916] px-4 py-2 text-sm font-medium text-[#F2EAE0] transition-colors hover:border-[#D95D24] hover:text-[#D95D24]"
            >
              <span>Facebook</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
