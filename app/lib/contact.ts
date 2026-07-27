export const contact = {
  name: "Lucy Fu",
  whatsappDisplay: "+86 198 1974 1283",
  whatsappNumber: "8619819741283",
  email: "2285424600@qq.com",
  location: "Ningjin, Shandong, China",
};

export function whatsappHref(message?: string) {
  const base = `https://wa.me/${contact.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
