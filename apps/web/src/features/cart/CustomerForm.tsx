import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ORDER_NOTICES,
  WhatsAppOrderRequestSchema,
  type CartItemInput,
  type WhatsAppOrderResponse,
} from '@the-providers/shared';

import { apiClient } from '../../services/apiClient';

const fields = [
  { key: 'name', label: 'Full name', max: 100 },
  { key: 'phone', label: 'Phone number', max: 20 },
  { key: 'address', label: 'Delivery address', max: 300 },
] as const;

export function CustomerForm({
  items,
  total,
}: {
  items: CartItemInput[];
  total: number | undefined;
}) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [order, setOrder] = useState<WhatsAppOrderResponse>();
  const [copyHint, setCopyHint] = useState('');
  const request = useRef(0);

  useEffect(() => {
    setOrder(undefined);
    setBusy(false);
    return () => {
      request.current++;
    };
  }, [items]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || total === undefined) return;
    const customer = Object.fromEntries(new FormData(event.currentTarget));
    const parsed = WhatsAppOrderRequestSchema.safeParse({ customer, items });
    if (!parsed.success) {
      const messages: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] === 'customer' ? String(issue.path[1]) : 'form';
        messages[key] ??= issue.message;
      }
      setErrors(messages);
      return;
    }
    setErrors({});
    setCopyHint('');
    setOrder(undefined);
    setBusy(true);
    const id = ++request.current;
    try {
      const result = await apiClient.prepareOrder(parsed.data);
      if (request.current !== id) return;
      if (result.grandTotal !== total) {
        setErrors({ form: 'Prices changed. Close and reopen your cart to review the new total.' });
        return;
      }
      setOrder(result);
      if (result.whatsappUrl.length <= 1800) {
        window.open(result.whatsappUrl, '_blank', 'noopener,noreferrer');
      }
    } catch {
      if (request.current === id)
        setErrors({ form: 'We couldn’t prepare your order. Check your cart and try again.' });
    } finally {
      if (request.current === id) setBusy(false);
    }
  }

  async function copyMessage(message: string) {
    try {
      await navigator.clipboard.writeText(message);
      setCopyHint('Copied. Paste the message in WhatsApp.');
    } catch {
      setCopyHint('Select and copy the message above, then paste it in WhatsApp.');
    }
  }

  return (
    <form
      className="customer-form"
      autoComplete="off"
      noValidate
      onSubmit={submit}
      onChange={() => {
        setOrder(undefined);
        setErrors({});
      }}
    >
      <h3>Delivery details</h3>
      {fields.map(({ key, label, max }) => {
        const props = {
          name: key,
          id: 'customer-' + key,
          required: true,
          maxLength: max,
          readOnly: busy,
          'aria-invalid': !!errors[key],
          'aria-describedby': errors[key] ? key + '-error' : undefined,
        };
        return (
          <div key={key}>
            <label htmlFor={props.id}>{label}</label>
            {key === 'address' ? (
              <textarea {...props} rows={3} />
            ) : (
              <input {...props} type={key === 'phone' ? 'tel' : 'text'} />
            )}
            {errors[key] && (
              <span id={key + '-error'} role="alert">
                {errors[key]}
              </span>
            )}
          </div>
        );
      })}
      <p>{ORDER_NOTICES.PRESS_SEND}</p>
      {errors.form && <p role="alert">{errors.form}</p>}
      <button className="order-btn" disabled={busy || total === undefined}>
        {busy ? 'Preparing order…' : 'Order on WhatsApp'}
      </button>
      {order &&
        (order.whatsappUrl.length > 1800 ? (
          <>
            <label>
              Order message
              <textarea
                rows={6}
                value={order.message}
                readOnly
                onFocus={(e) => e.target.select()}
              />
            </label>
            <button type="button" onClick={() => copyMessage(order.message)}>
              Copy order message
            </button>
            <span role="status">{copyHint}</span>
            <a
              href={'https://wa.me/' + order.whatsappNumber}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open WhatsApp to paste your order
            </a>
          </>
        ) : (
          <a href={order.whatsappUrl} target="_blank" rel="noopener noreferrer">
            If WhatsApp didn’t open, continue here
          </a>
        ))}
    </form>
  );
}
