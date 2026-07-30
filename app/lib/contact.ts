export const contact = {
  name: "Kevin LI",
  whatsappDisplay: "+8201039157350",
  whatsappNumber: "821039157350",
  email: "lkcfqy@gmail.com",
  location: "Ningjin, Shandong, China",
};

export const whatsappIntroMessage =
  "Hello Kevin, I would like to request a quotation for FEITELI fitness equipment. Please share your current catalogue, product specifications, MOQ, pricing, and delivery options.";

export function whatsappHref(message = whatsappIntroMessage) {
  const base = `https://wa.me/${contact.whatsappNumber}`;
  return `${base}?text=${encodeURIComponent(message)}`;
}
