import { z } from 'zod';

// Item schema for receipt line items
export const ReceiptItemSchema = z.object({
  description: z.string().min(1, 'Description is required').max(200, 'Description too long'),
  quantity: z.number().int().positive('Quantity must be at least 1').max(10000, 'Quantity too large'),
  price: z.number().nonnegative('Price must be positive').max(999999999, 'Price too large'),
});

// Create receipt schema
export const CreateReceiptSchema = z.object({
  type: z.enum(['receipt', 'invoice']).default('receipt'),
  customerName: z.string().min(1, 'Customer name is required').max(100, 'Customer name too long'),
  items: z.array(ReceiptItemSchema).min(1, 'At least one item is required').max(100, 'Maximum 100 items allowed'),
  paymentMethod: z.enum(['Cash', 'Card', 'Transfer', 'Other']).default('Cash'),
  dueDate: z.iso.date().optional(),
  notes: z.string().max(500, 'Notes too long').optional(),
  terms: z.string().max(1000, 'Terms too long').optional(),
}).refine((document) => document.type !== 'invoice' || Boolean(document.dueDate), {
  message: 'Due date is required for invoices',
  path: ['dueDate'],
});

// Update receipt schema (partial update)
export const UpdateReceiptSchema = CreateReceiptSchema.partial();

// Receipt query parameters schema
export const ReceiptQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(20),
  search: z.string().optional(),
  date: z.string().optional(),
  sortBy: z.enum(['createdAt', 'receiptNumber', 'customerName', 'total']).default('createdAt'),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
});

// Type exports
export type ReceiptItem = z.infer<typeof ReceiptItemSchema>;
export type CreateReceiptInput = z.infer<typeof CreateReceiptSchema>;
export type UpdateReceiptInput = z.infer<typeof UpdateReceiptSchema>;
export type ReceiptQueryParams = z.infer<typeof ReceiptQuerySchema>;
