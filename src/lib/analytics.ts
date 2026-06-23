import { trackEvent } from "./pixels";
import { trackCrmEvent } from "./crm";

export function trackPageView(page: string) {
  trackCrmEvent("page_view", { page });
}

export function trackLead(source: string) {
  trackEvent("Lead", { source });
  trackCrmEvent("lead", { source });
}

export function trackContactFormSubmit() {
  trackEvent("Contact", { form: "contact" });
  trackCrmEvent("contact_form_submit");
}

export function trackPhoneClick(source: string = "unknown") {
  trackEvent("Phone_Click", { source });
  trackCrmEvent("phone_click", { source });
}

export function trackWhatsAppClick(source: string = "unknown") {
  trackEvent("WhatsApp_Click", { source });
  trackCrmEvent("whatsapp_click", { source });
}
