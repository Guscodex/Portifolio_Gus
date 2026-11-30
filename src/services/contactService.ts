import { CONTACT_CONFIG } from '../config/contactConfig';

export interface ContactSubmission {
  name: string;
  email: string;
  organization: string;
  contactType: string;
  subject: string;
  message: string;
  sentAt: string;
}

/**
 * Sends the contact form to the portfolio owner's inbox via Web3Forms.
 * Replies go straight to the visitor thanks to the `replyto` field.
 */
export async function sendContactMessage(data: ContactSubmission): Promise<void> {
  const response = await fetch(CONTACT_CONFIG.WEB3FORMS_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      access_key: CONTACT_CONFIG.WEB3FORMS_ACCESS_KEY,
      subject: `[Portfólio] ${data.contactType} — ${data.subject}`,
      from_name: `${data.name} (via Portfólio)`,
      replyto: data.email,
      Nome: data.name,
      'E-mail': data.email,
      'Organização': data.organization || '—',
      'Tipo de contato': data.contactType,
      Assunto: data.subject,
      Mensagem: data.message,
      'Enviado em': data.sentAt,
    }),
  });

  const result = (await response.json().catch(() => null)) as
    | { success?: boolean; message?: string }
    | null;

  if (!response.ok || !result?.success) {
    throw new Error(result?.message || `Web3Forms error (${response.status})`);
  }
}
