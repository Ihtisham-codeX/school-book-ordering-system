import { useEffect, useState } from 'react';
import type { ContactConfig } from '@the-providers/shared';
import { LoadingPage } from '../../components/common/LoadingPage';
import { apiClient } from '../../services/apiClient';

export function useContactConfig() {
  const [contact, setContact] = useState<ContactConfig | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    apiClient
      .getContactConfig()
      .then(setContact)
      .catch(() => setFailed(true));
  }, []);

  return { contact, failed };
}

function renderContactList(contact: ContactConfig) {
  return (
    <dl>
      <dt>WhatsApp</dt>
      <dd>
        <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noreferrer">
          +{contact.whatsapp}
        </a>
      </dd>
      <dt>Phone</dt>
      <dd>
        <a href={`tel:${contact.phone.replace(/[^\d+]/g, '')}`}>{contact.phone}</a>
      </dd>
      <dt>Email</dt>
      <dd>
        <a href={`mailto:${contact.email}`}>{contact.email}</a>
      </dd>
      <dt>City</dt>
      <dd>{contact.city}</dd>
    </dl>
  );
}

export function ContactPage() {
  const { contact, failed } = useContactConfig();

  return (
    <section className="info-page">
      <h1>Contact us</h1>
      {failed && (
        <p className="error-box" role="alert">
          We couldn’t load the contact details. Refresh the page to try again.
        </p>
      )}
      {!failed && !contact && <LoadingPage message="Loading contact details…" />}
      {contact && renderContactList(contact)}
    </section>
  );
}
