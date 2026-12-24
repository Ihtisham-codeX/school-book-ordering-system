import { useEffect, useState } from 'react';
import type { ContactConfig } from '@the-providers/shared';
import { apiClient } from '../../services/apiClient';

/**
 * Contact & Quick WhatsApp Enquiry boundary.
 * TODO(US-13, US-14 – Team A): Style full contact section & floating WhatsApp enquiry button.
 */
export function ContactPage() {
  const [contact, setContact] = useState<ContactConfig | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    apiClient
      .getContactConfig()
      .then(setContact)
      .catch((err: unknown) =>
        setError(err instanceof Error ? err.message : 'Unable to load contact details')
      );
  }, []);

  return (
    <section className="scaffold-banner" aria-labelledby="contact-heading">
      <h1 id="contact-heading">Contact The Providers (US-13 / US-14)</h1>
      {error && (
        <div className="error-box" role="alert">
          {error}
        </div>
      )}
      {contact ? (
        <ul>
          <li>Store: {contact.storeName}</li>
          <li>City: {contact.city}</li>
          <li>Phone: {contact.phone}</li>
          <li>WhatsApp: +{contact.whatsapp}</li>
          <li>Email: {contact.email}</li>
        </ul>
      ) : (
        !error && <p>Loading store contact configuration...</p>
      )}
    </section>
  );
}
