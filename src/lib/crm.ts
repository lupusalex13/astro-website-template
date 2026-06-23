import { clientConfig } from "../config/client";

export interface Lead {
  name: string;
  phone: string;
  email?: string;
  message: string;
  source: string;
}

/**
 * Trimite un lead catre CRM-ul Alex.
 * MOMENTAN: stub - logheaza si trimite via Formspree ca fallback.
 * VIITOR: cand CRM-ul exista, va face POST catre clientConfig.integrations.crmEndpoint.
 */
export async function submitLead(
  lead: Lead
): Promise<{ ok: boolean; error?: string }> {
  console.log("[CRM stub] Lead primit:", {
    clientId: clientConfig.business.id,
    ...lead,
  });

  if (clientConfig.integrations.crmEndpoint) {
    try {
      const res = await fetch(
        `${clientConfig.integrations.crmEndpoint}/leads`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            clientId: clientConfig.business.id,
            ...lead,
          }),
        }
      );
      if (!res.ok) throw new Error(`CRM responded ${res.status}`);
      return { ok: true };
    } catch (err) {
      console.error("[CRM] Eroare:", err);
      // Fallback la Formspree
    }
  }

  if (clientConfig.integrations.formspreeFormId) {
    try {
      const res = await fetch(
        `https://formspree.io/f/${clientConfig.integrations.formspreeFormId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(lead),
        }
      );
      if (!res.ok) throw new Error(`Formspree responded ${res.status}`);
      return { ok: true };
    } catch (err: unknown) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : "Eroare necunoscuta",
      };
    }
  }

  return { ok: false, error: "Nicio integrare configurata" };
}

/**
 * Track event de site catre CRM.
 * MOMENTAN stub - cand CRM-ul exista, devine POST catre /events.
 */
export async function trackCrmEvent(
  name: string,
  payload?: Record<string, unknown>
) {
  console.log("[CRM stub] Event:", {
    clientId: clientConfig.business.id,
    name,
    payload,
  });
  // TODO: cand exista crmEndpoint, fetch POST catre /events
}
