import { z } from 'zod';

// form schemas lets us validate user input on the server side using the
// same types that the front‑end works with.  We export both the schema
// itself (for runtime validation) and an inferred TypeScript type so it
// can be used throughout the app.

export const invoiceFormSchema = z.object({
  customerId: z.string().nonempty('Customer is required'),
  // `FormData` always returns strings, so we coerce the value to a number
  // before validating.  The `positive()` check ensures the amount is
  // greater than 0.
  amount: z.coerce.number().positive('Amount must be a positive number'),
  status: z.enum(['pending', 'paid']),
});

export type InvoiceForm = z.infer<typeof invoiceFormSchema>;
