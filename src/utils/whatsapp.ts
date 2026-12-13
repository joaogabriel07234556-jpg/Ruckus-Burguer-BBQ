import { BUSINESS_INFO, STORE_UNITS } from '../data/business';
import { CartItem, OrderCustomerDetails, PaymentMethod } from '../types/order';

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export function getPaymentLabel(method: PaymentMethod): string {
  switch (method) {
    case 'pix':
      return 'Pix';
    case 'credit':
      return 'Cartão de Crédito';
    case 'debit':
      return 'Cartão de Débito';
    case 'cash':
      return 'Dinheiro';
  }
}

export function calculateCartSubtotal(items: CartItem[]): number {
  return items.reduce((sum, item) => {
    const addonsTotal = item.selectedAddons.reduce((aSum, addon) => aSum + addon.price, 0);
    return sum + (item.unitPrice + addonsTotal) * item.quantity;
  }, 0);
}

export function buildWhatsAppOrderMessage(
  items: CartItem[],
  details: OrderCustomerDetails
): string {
  const subtotal = calculateCartSubtotal(items);
  const selectedUnit =
    STORE_UNITS.find((u) => u.id === details.pickupUnitId) ?? STORE_UNITS[0];

  const lines: string[] = [];
  lines.push(`*NOVO PEDIDO — ${BUSINESS_INFO.brandName.toUpperCase()}*`);
  lines.push('');

  lines.push('*ITENS DO PEDIDO:*');
  items.forEach((item, index) => {
    const addonsTotal = item.selectedAddons.reduce((acc, a) => acc + a.price, 0);
    const lineTotal = (item.unitPrice + addonsTotal) * item.quantity;
    lines.push(`${index + 1}. ${item.quantity}x ${item.name} — ${formatBRL(lineTotal)}`);
    if (item.selectedAddons.length > 0) {
      lines.push(
        `   Adicionais: ${item.selectedAddons
          .map((a) => `${a.name} (+${formatBRL(a.price)})`)
          .join(', ')}`
      );
    }
    if (item.itemNote && item.itemNote.trim().length > 0) {
      lines.push(`   Obs. do item: ${item.itemNote.trim()}`);
    }
  });

  lines.push('');
  lines.push(`*Subtotal / Total estimado:* ${formatBRL(subtotal)}`);
  lines.push('');
  lines.push('*DADOS DO ATENDIMENTO:*');
  lines.push(`• Cliente: ${details.customerName.trim()}`);

  if (details.fulfillment === 'delivery') {
    lines.push('• Modalidade: Delivery (Entrega)');
    lines.push(`• Endereço: ${details.streetAddress.trim()}`);
    if (details.neighborhood.trim()) {
      lines.push(`• Bairro: ${details.neighborhood.trim()}`);
    }
    if (details.reference.trim()) {
      lines.push(`• Referência / Complemento: ${details.reference.trim()}`);
    }
    lines.push('• Observação: Taxa de entrega a confirmar conforme o bairro em Alfenas-MG.');
  } else {
    lines.push('• Modalidade: Retirada no balcão');
    lines.push(`• Unidade escolhida: ${selectedUnit.name} (${selectedUnit.streetAddress})`);
  }

  lines.push(`• Forma de pagamento: ${getPaymentLabel(details.paymentMethod)}`);
  if (details.paymentMethod === 'cash' && details.cashChangeFor.trim()) {
    lines.push(`• Troco para: ${details.cashChangeFor.trim()}`);
  }

  if (details.generalNotes.trim()) {
    lines.push('');
    lines.push(`*OBSERVAÇÕES GERAIS:*`);
    lines.push(details.generalNotes.trim());
  }

  lines.push('');
  lines.push('_Pedido montado pelo cardápio digital. Aguardando confirmação da equipe._');

  return lines.join('\n');
}

export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${BUSINESS_INFO.whatsappInternational}`;
  if (!message) {
    return `${base}?text=${encodeURIComponent(
      `Olá! Gostaria de fazer um pedido na ${BUSINESS_INFO.brandName}.`
    )}`;
  }
  return `${base}?text=${encodeURIComponent(message)}`;
}
