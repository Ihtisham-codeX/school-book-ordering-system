import { z } from 'zod';

export const CartItemInputSchema = z.object({
  bookId: z
    .string()
    .trim()
    .min(1, 'Book ID is required')
    .regex(/^[a-z0-9-]+$/, 'Invalid book ID format'),
  quantity: z.number().int().min(1, 'Quantity must be at least 1').max(99, 'Maximum 99 per book'),
});

export const CartSummaryRequestSchema = z.object({
  items: z.array(CartItemInputSchema).max(100),
});

export const CustomerDetailsSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name').max(100),
  phone: z
    .string()
    .trim()
    .min(7, 'Please enter a valid phone number')
    .max(20)
    .refine(
      (value) => /^\+?[\d ()-]+$/.test(value) && value.replace(/\D/g, '').length >= 7,
      'Enter a phone number with at least 7 digits'
    ),
  address: z.string().trim().min(5, 'Please enter your delivery address').max(300),
});

export const WhatsAppOrderRequestSchema = z.object({
  customer: CustomerDetailsSchema,
  items: z.array(CartItemInputSchema).min(1, 'Add at least one book to your cart').max(100),
});
