const CONSENT_KEY = "cookie_consent_v1";

export type ConsentCategories = {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
};

export function getConsent(): ConsentCategories | null {
  if (typeof localStorage === "undefined") return null;
  const raw = localStorage.getItem(CONSENT_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as ConsentCategories;
  } catch {
    return null;
  }
}

export function setConsent(categories: Omit<ConsentCategories, "necessary">) {
  const full: ConsentCategories = { necessary: true, ...categories };
  localStorage.setItem(CONSENT_KEY, JSON.stringify(full));
  window.dispatchEvent(new CustomEvent("consent-updated", { detail: full }));
}

export function hasConsent(category: keyof ConsentCategories): boolean {
  const c = getConsent();
  if (!c) return category === "necessary";
  return c[category] === true;
}
