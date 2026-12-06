export type SiteItem = {
  brand: string;
  location: string;
  email: string;
  contact: string;
  whatsapp: string;
};

export type SiteLinks = {
  email: string;
  phone: string;
  whatsapp: string;
  map: string;
};

export const siteItem: SiteItem = {
  brand: "7xGrow",
  location: "Udaipur, Rajasthan, India",
  email: "hello@7xgrow.in",
  contact: "+1 (555) 123-4567",
  whatsapp: "+1 (555) 123-4567",
};

export const siteLinks: SiteLinks = {
  email: `mailto:${siteItem.email.trim()}`,
  phone: `tel:${siteItem.contact.replace(/[^\d+]/g, "")}`,
  whatsapp: `https://wa.me/${siteItem.whatsapp.replace(/\D/g, "")}`,
  map: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteItem.location)}`,
};