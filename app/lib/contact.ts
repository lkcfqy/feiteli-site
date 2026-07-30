export const contacts = {
  lucy: {
    role: "General Manager",
    name: "Lucy FU",
    whatsappDisplay: "+8619819741283",
    whatsappNumber: "8619819741283",
    email: "lucyfu451@gmail.com",
  },
  kevin: {
    role: "Assistant",
    name: "Kevin LI",
    whatsappDisplay: "+8201039157350",
    whatsappNumber: "821039157350",
    email: "lkcfqy@gmail.com",
  },
  location: "Ningjin, Shandong, China",
};

export const contact = contacts.lucy;

export const whatsappIntroMessage =
  "Hello Lucy, I would like to request a quotation for FEITELI fitness equipment. Please share your current catalogue, product specifications, MOQ, pricing, and delivery options.";

export function whatsappHref(message = whatsappIntroMessage) {
  const base = `https://wa.me/${contact.whatsappNumber}`;
  return `${base}?text=${encodeURIComponent(message)}`;
}
