/**
 * Placeholder notification helper for form submissions.
 *
 * No email/CRM provider is configured yet. In production, wire this up
 * to a transactional email provider (e.g. Resend, Postmark) using an
 * environment variable such as `NOTIFY_API_KEY`, and send the submitted
 * form data securely server-to-server. Never log full form contents —
 * only a non-identifying summary — to avoid exposing sensitive personal
 * or medical information in server logs.
 */

export async function notifyNewSubmission(formType: string) {
  if (!process.env.NOTIFY_API_KEY) {
    // No provider configured yet — this is expected in development.
    console.info(`[forms] New ${formType} submission received.`);
    return;
  }

  // TODO: integrate a production email/CRM provider here using
  // process.env.NOTIFY_API_KEY once one has been chosen.
}
