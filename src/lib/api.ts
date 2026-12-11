export interface LeadPayload {
  name: string;
  email: string;
  mobile: string;
  meta: string;
}

const PROPACITY_LEAD_WEBHOOK_URL =
  "https://api.propacity.in/api/v1/webhooks/integration/cb36512d-f334-4c1a-b479-2d5ba649670f/insertLead";

/**
  Submits a lead to the Propacity API integration webhook.
 */
export async function submitLead(payload: LeadPayload): Promise<boolean> {
  try {
    const response = await fetch(PROPACITY_LEAD_WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      console.error("Failed to submit lead:", response.status, response.statusText);
      return false;
    }

    return true;
  } catch (error) {
    console.error("Error submitting lead to API:", error);
    return false;
  }
}
