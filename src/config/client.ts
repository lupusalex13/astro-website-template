export const clientConfig = {
  business: {
    id: "TODO_FILL",
    name: "TODO_FILL",
    tagline: "TODO_FILL",
    description: "TODO_FILL",
    foundedYear: 2025,
  },
  contact: {
    address: "TODO_FILL",
    phone: "TODO_FILL",
    whatsapp: null as string | null,
    email: "TODO_FILL",
    mapsUrl: "TODO_FILL",
    mapsEmbedUrl: "TODO_FILL",
  },
  schedule: [
    { days: "TODO", hours: "TODO" },
  ],
  social: {
    facebook: null as string | null,
    instagram: null as string | null,
    tiktok: null as string | null,
    youtube: null as string | null,
    linkedin: null as string | null,
  },
  tracking: {
    metaPixelId: null as string | null,
    tiktokPixelId: null as string | null,
    ga4MeasurementId: null as string | null,
    googleAdsId: null as string | null,
    linkedinPartnerId: null as string | null,
  },
  integrations: {
    formspreeFormId: import.meta.env.FORMSPREE_FORM_ID ?? "",
    crmEndpoint: null as string | null,
  },
  brand: {
    primaryColor: "#0a0a0a",
    accentColor: "#c9a961",
    backgroundColor: "#faf7f2",
    textColor: "#1a1a1a",
    headingFont: "'Playfair Display', serif",
    bodyFont: "'Inter', sans-serif",
  },
  seo: {
    siteUrl: "https://TODO.ro",
    defaultOgImage: "/images/og-default.jpg",
    locale: "ro_RO",
  },
};

export type ClientConfig = typeof clientConfig;
