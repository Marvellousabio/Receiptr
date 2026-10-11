import { z } from 'zod';

// User registration schema
export const RegisterSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(50, 'Name too long'),
  email: z.string().email('Invalid email address'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number')
    .regex(/[^A-Za-z0-9]/, 'Password must contain at least one special character'),
  businessName: z.string().max(100, 'Business name too long').optional().or(z.literal('')),
  address: z.string().max(200, 'Address too long').optional().or(z.literal('')),
  phone: z.string().max(20, 'Phone number too long').optional().or(z.literal('')),
  website: z.string().url().optional().or(z.literal('')),
  logoUrl: z.string().url().optional().or(z.literal('')),
});

// User login schema
export const LoginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

// Update user profile schema
export const UpdateUserSchema = z.object({
  name: z.string().min(2).max(50).optional(),
  businessName: z.string().min(1).max(100).optional(),
  address: z.string().min(1).max(200).optional(),
  phone: z.string().min(10).max(20).optional(),
  website: z.string().url().optional().or(z.literal('')),
  logoUrl: z.string().url().optional().or(z.literal('')),
  vatRate: z.number().min(0).max(100).optional(),
});

// Template customization schema
export const TemplateCustomizationSchema = z.object({
  selectedTemplate: z.string().optional(),
  customTemplate: z.object({
    colors: z.object({
      primary: z.string().regex(/^#[0-9A-Fa-f]{6}$/, 'Invalid color format').optional(),
      secondary: z.string().regex(/^#[0-9A-Fa-f]{6}$/, 'Invalid color format').optional(),
      accent: z.string().regex(/^#[0-9A-Fa-f]{6}$/, 'Invalid color format').optional(),
    }).optional(),
    font: z.string().optional(),
    layout: z.object({
      showLogo: z.boolean().optional(),
      showQr: z.boolean().optional(),
      compactMode: z.boolean().optional(),
    }).optional(),
  }).optional(),
});

// Type exports
export type RegisterInput = z.infer<typeof RegisterSchema>;
export type LoginInput = z.infer<typeof LoginSchema>;
export type UpdateUserInput = z.infer<typeof UpdateUserSchema>;
export type TemplateCustomizationInput = z.infer<typeof TemplateCustomizationSchema>;

// Business schema
export const BusinessSchema = z.object({
  name: z.string().min(1, 'Business name is required').max(100, 'Business name too long'),
  address: z.string().min(1, 'Address is required').max(200, 'Address too long'),
  phone: z.string().min(10, 'Valid phone number required').max(20, 'Phone number too long'),
  website: z.string().url().optional().or(z.literal('')),
  logoUrl: z.string().url().optional().or(z.literal('')),
  vatRate: z.number().min(0).max(100).default(0),
  isDefault: z.boolean().default(false),
});

export type BusinessInput = z.infer<typeof BusinessSchema>;
