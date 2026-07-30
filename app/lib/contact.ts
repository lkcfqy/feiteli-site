export const contact = {
  name: "Kevin LI",
  whatsappDisplay: "+8201039157350",
  whatsappNumber: "821039157350",
  email: "lkcfqy@gmail.com",
  location: "Ningjin, Shandong, China",
};

export function whatsappHref(message?: string) {
  const base = `https://wa.me/${contact.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
