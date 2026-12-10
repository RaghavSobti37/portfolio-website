/** Raghav's WhatsApp number in wa.me form (country code, no +). */
export const WHATSAPP_NUMBER = '918591499393';

export const WA_PROJECT_TEXT = 'Hi Raghav, I have a project: ';
export const WA_WEBSITE_TEXT = 'Hi Raghav, I need a website / web app: ';

/** wa.me link that opens a chat with Raghav, prefilled with `text`. */
export const waLink = (text: string = WA_PROJECT_TEXT) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
