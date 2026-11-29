export const WHATSAPP_PHONE_NUMBER = '916381869083'; // Official Mohanraj Legacy WhatsApp
export const WHATSAPP_DISPLAY_PHONE = '+91 63818 69083';

export const STORE_LOCATION = 'Opp. to Nirmal Skywin Mall, Salem - 636007, Tamil Nadu, India';
export const STORE_PROMO_CODE = 'LEGACY10';
export const STORE_DISCOUNT_PERCENT = 10;

export function getWhatsAppOrderUrl(items: Array<{ title: string; quantity: number; price: number; selectedColor?: string }>, total: number): string {
  if (items.length === 0) {
    const defaultMsg = `Hello Mohanraj Legacy! I am inquiring about placing an order with 10% OFF code ${STORE_PROMO_CODE}.`;
    return `https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent(defaultMsg)}`;
  }

  const itemsList = items
    .map(
      (item, idx) =>
        `${idx + 1}. *${item.title}*${item.selectedColor ? ` (Color: ${item.selectedColor})` : ''} × ${item.quantity} = ₹${(item.price * item.quantity).toLocaleString('en-IN')}`
    )
    .join('\n');

  const message = `👋 Hello *Mohanraj Legacy* (Salem)!

I would like to place an order for the following items:

${itemsList}

💰 *Estimated Total: ₹${total.toLocaleString('en-IN')}*
🏷️ *Promo Code Applied: ${STORE_PROMO_CODE} (10% OFF)*

Please confirm availability, shipping timeframe, and payment instructions. Thank you!`;

  return `https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function getWhatsAppProductUrl(productTitle: string, price: number, selectedColor?: string): string {
  const message = `👋 Hello *Mohanraj Legacy* (Salem)!

I would like to order:
• *${productTitle}*
${selectedColor ? `• Color: ${selectedColor}\n` : ''}• Price: ₹${price.toLocaleString('en-IN')}
🏷️ Special 10% OFF with code: *${STORE_PROMO_CODE}*

Please share availability and order details. Thank you!`;

  return `https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function getWhatsAppGeneralChatUrl(): string {
  const message = `👋 Hello *Mohanraj Legacy*! I would like to inquire about your collections at the Salem showroom (Opp. Nirmal Skywin Mall) and place an order.`;
  return `https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent(message)}`;
}
