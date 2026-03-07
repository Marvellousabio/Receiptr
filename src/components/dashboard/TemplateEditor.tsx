'use client';

import React, { useState, useCallback, useRef, useEffect } from 'react';
import {
  Squares2X2Icon,
  SwatchIcon,
  PhotoIcon,
  CursorArrowRaysIcon,
  TrashIcon,
  EyeIcon,
  DocumentDuplicateIcon,
  ArrowsPointingOutIcon,
  AdjustmentsHorizontalIcon,
  CheckIcon,
  XMarkIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  ArrowUturnLeftIcon,
  ArrowUturnRightIcon,
  PlusIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  ArrowPathIcon,
  Square2StackIcon
} from '@heroicons/react/24/outline';

// Template types
export type ShapeType = 'rectangle' | 'circle' | 'triangle' | 'triangle-right';

export interface TemplateElement {
  id: string;
  type: 'text' | 'image' | 'shape' | 'line' | 'barcode' | 'spacer';
  shapeType?: ShapeType;
  content?: string;
  x: number;
  y: number;
  width: number;
  height: number;
  fontSize?: number;
  fontWeight?: string;
  fontFamily?: string;
  fontStyle?: string;
  letterSpacing?: string;
  color?: string;
  backgroundColor?: string;
  textAlign?: 'left' | 'center' | 'right';
  borderRadius?: number;
  border?: string;
  opacity?: number;
  rotation?: number;
  src?: string;
  alt?: string;
  // Shadow properties
  shadowEnabled?: boolean;
  shadowColor?: string;
  shadowBlur?: number;
  shadowOffsetX?: number;
  shadowOffsetY?: number;
  // Layer index for z-ordering
  zIndex?: number;
}

export interface ReceiptTemplate {
  id: string;
  name: string;
  category: string;
  thumbnail: string;
  elements: TemplateElement[];
  defaultColors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
  };
  defaultFont: string;
}

// Predefined templates
export const receiptTemplates: ReceiptTemplate[] = [
  {
    id: 'classic',
    name: 'Classic',
    category: 'General',
    thumbnail: '📄',
    defaultColors: { primary: '#1f2937', secondary: '#6b7280', accent: '#3b82f6', background: '#ffffff' },
    defaultFont: 'Inter',
    elements: [
      { id: 'logo', type: 'image', x: 10, y: 10, width: 80, height: 60, src: '', alt: 'Logo' },
      { id: 'businessName', type: 'text', x: 100, y: 10, width: 190, height: 30, content: 'Business Name', fontSize: 20, fontWeight: 'bold', color: '#1f2937' },
      { id: 'address', type: 'text', x: 100, y: 40, width: 190, height: 20, content: '123 Business Street, City', fontSize: 10, color: '#6b7280' },
      { id: 'divider1', type: 'line', x: 10, y: 80, width: 280, height: 2, color: '#e5e7eb' },
      { id: 'receiptTitle', type: 'text', x: 10, y: 90, width: 280, height: 25, content: 'RECEIPT', fontSize: 18, fontWeight: 'bold', textAlign: 'center', color: '#1f2937' },
      { id: 'receiptNumber', type: 'text', x: 10, y: 115, width: 280, height: 15, content: 'Receipt #: REC-001', fontSize: 10, color: '#6b7280' },
      { id: 'date', type: 'text', x: 10, y: 130, width: 280, height: 15, content: 'Date: 2024-01-15', fontSize: 10, color: '#6b7280' },
      { id: 'divider2', type: 'line', x: 10, y: 150, width: 280, height: 1, color: '#e5e7eb' },
      { id: 'itemsHeader', type: 'text', x: 10, y: 160, width: 280, height: 20, content: 'Item                    Qty      Price', fontSize: 10, fontWeight: 'bold', color: '#1f2937' },
      { id: 'items', type: 'text', x: 10, y: 180, width: 280, height: 80, content: 'Product A               2       ₦1,000\nProduct B               1       ₦500\nProduct C               3       ₦750', fontSize: 10, color: '#6b7280' },
      { id: 'divider3', type: 'line', x: 10, y: 270, width: 280, height: 1, color: '#e5e7eb' },
      { id: 'subtotal', type: 'text', x: 10, y: 280, width: 200, height: 18, content: 'Subtotal:', fontSize: 11, color: '#6b7280' },
      { id: 'subtotalValue', type: 'text', x: 210, y: 280, width: 80, height: 18, content: '₦3,750', fontSize: 11, textAlign: 'right', color: '#1f2937' },
      { id: 'tax', type: 'text', x: 10, y: 298, width: 200, height: 18, content: 'Tax (5%):', fontSize: 11, color: '#6b7280' },
      { id: 'taxValue', type: 'text', x: 210, y: 298, width: 80, height: 18, content: '₦187.50', fontSize: 11, textAlign: 'right', color: '#1f2937' },
      { id: 'total', type: 'text', x: 10, y: 320, width: 200, height: 25, content: 'TOTAL:', fontSize: 14, fontWeight: 'bold', color: '#1f2937' },
      { id: 'totalValue', type: 'text', x: 210, y: 320, width: 80, height: 25, content: '₦3,937.50', fontSize: 14, fontWeight: 'bold', textAlign: 'right', color: '#3b82f6' },
      { id: 'payment', type: 'text', x: 10, y: 350, width: 280, height: 15, content: 'Payment: Cash', fontSize: 10, color: '#6b7280' },
      { id: 'footer', type: 'text', x: 10, y: 380, width: 280, height: 20, content: 'Thank you for your business!', fontSize: 10, textAlign: 'center', color: '#6b7280', fontStyle: 'italic' },
    ]
  },
  {
    id: 'modern',
    name: 'Modern',
    category: 'General',
    thumbnail: '💎',
    defaultColors: { primary: '#1e3a8a', secondary: '#3b82f6', accent: '#10b981', background: '#f8fafc' },
    defaultFont: 'Inter',
    elements: [
      { id: 'headerBg', type: 'shape', x: 0, y: 0, width: 300, height: 80, backgroundColor: '#1e3a8a', borderRadius: 0 },
      { id: 'logo', type: 'image', x: 20, y: 15, width: 50, height: 50, src: '', alt: 'Logo' },
      { id: 'businessName', type: 'text', x: 80, y: 20, width: 200, height: 25, content: 'Modern Business', fontSize: 18, fontWeight: 'bold', color: '#ffffff' },
      { id: 'contact', type: 'text', x: 80, y: 45, width: 200, height: 20, content: 'info@modernbiz.com | +1234567890', fontSize: 9, color: '#bfdbfe' },
      { id: 'receiptBadge', type: 'shape', x: 230, y: 10, width: 60, height: 25, backgroundColor: '#10b981', borderRadius: 4 },
      { id: 'receiptLabel', type: 'text', x: 230, y: 15, width: 60, height: 15, content: 'RECEIPT', fontSize: 9, fontWeight: 'bold', textAlign: 'center', color: '#ffffff' },
      { id: 'divider', type: 'line', x: 10, y: 85, width: 280, height: 2, color: '#3b82f6' },
      { id: 'receiptInfo', type: 'text', x: 10, y: 95, width: 280, height: 40, content: 'Receipt #: REC-002\nDate: Jan 15, 2024\nTime: 2:30 PM', fontSize: 10, color: '#64748b' },
      { id: 'customer', type: 'text', x: 10, y: 135, width: 280, height: 20, content: 'Customer: John Doe', fontSize: 11, fontWeight: 'bold', color: '#1e3a8a' },
      { id: 'itemsTable', type: 'text', x: 10, y: 160, width: 280, height: 100, content: '━━━━━━━━━━━━━━━━━━━━━\nItem              Qty      Amount\n━━━━━━━━━━━━━━━━━━━━━\nWeb Design         1      ₦50,000\nHosting           12      ₦24,000\nMaintenance        1      ₦12,000\n━━━━━━━━━━━━━━━━━━━━━', fontSize: 9, color: '#475569', fontFamily: 'monospace' },
      { id: 'totals', type: 'text', x: 10, y: 270, width: 280, height: 80, content: '         Subtotal:    ₦86,000.00\n         VAT (5%):    ₦4,300.00\n    ──────────────────────────\n         TOTAL:       ₦90,300.00', fontSize: 10, color: '#1e3a8a', fontFamily: 'monospace', fontWeight: 'bold' },
      { id: 'paymentInfo', type: 'shape', x: 10, y: 360, width: 280, height: 30, backgroundColor: '#ecfdf5', borderRadius: 4 },
      { id: 'paymentText', type: 'text', x: 20, y: 368, width: 260, height: 15, content: 'Payment Method: Bank Transfer', fontSize: 10, color: '#065f46' },
      { id: 'footer', type: 'text', x: 10, y: 400, width: 280, height: 30, content: 'Powered by Receiptr', fontSize: 8, textAlign: 'center', color: '#94a3b8' },
    ]
  },
  {
    id: 'minimal',
    name: 'Minimal',
    category: 'General',
    thumbnail: '⬜',
    defaultColors: { primary: '#000000', secondary: '#666666', accent: '#000000', background: '#ffffff' },
    defaultFont: 'Inter',
    elements: [
      { id: 'logo', type: 'image', x: 10, y: 10, width: 60, height: 40, src: '', alt: 'Logo' },
      { id: 'business', type: 'text', x: 80, y: 15, width: 210, height: 30, content: 'MINIMAL STORE', fontSize: 16, fontWeight: '300', letterSpacing: '2px', color: '#000000' },
      { id: 'line1', type: 'line', x: 10, y: 55, width: 280, height: 1, color: '#000000' },
      { id: 'meta', type: 'text', x: 10, y: 65, width: 280, height: 50, content: '#0034  ·  Jan 15, 2024  ·  14:30', fontSize: 10, textAlign: 'center', color: '#666666' },
      { id: 'items', type: 'text', x: 10, y: 120, width: 280, height: 120, content: 'Item A..........................₦500\nItem B..........................₦750\nItem C..........................₦250\n\n--------------------------', fontSize: 11, color: '#000000' },
      { id: 'total', type: 'text', x: 10, y: 250, width: 280, height: 30, content: 'TOTAL  ₦1,500', fontSize: 14, fontWeight: 'bold', textAlign: 'right', color: '#000000' },
      { id: 'footer', type: 'text', x: 10, y: 300, width: 280, height: 30, content: 'www.minimalstore.com', fontSize: 9, textAlign: 'center', color: '#666666' },
    ]
  },
  {
    id: 'retail',
    name: 'Retail Shop',
    category: 'Retail',
    thumbnail: '🛍️',
    defaultColors: { primary: '#7c3aed', secondary: '#a78bfa', accent: '#f59e0b', background: '#ffffff' },
    defaultFont: 'Inter',
    elements: [
      { id: 'header', type: 'shape', x: 0, y: 0, width: 300, height: 60, backgroundColor: '#7c3aed' },
      { id: 'logo', type: 'image', x: 15, y: 10, width: 40, height: 40, src: '', alt: 'Logo' },
      { id: 'title', type: 'text', x: 65, y: 15, width: 180, height: 30, content: 'RETAIL SHOP', fontSize: 20, fontWeight: 'bold', color: '#ffffff' },
      { id: 'tag', type: 'text', x: 220, y: 22, width: 70, height: 20, content: 'OFFICIAL RECEIPT', fontSize: 7, textAlign: 'center', color: '#f59e0b', fontWeight: 'bold' },
      { id: 'storeInfo', type: 'text', x: 10, y: 70, width: 280, height: 30, content: '123 Market Street\nLagos, Nigeria | Tel: 0800-RETAIL', fontSize: 9, textAlign: 'center', color: '#4b5563' },
      { id: 'divider', type: 'line', x: 10, y: 105, width: 280, height: 2, color: '#7c3aed' },
      { id: 'receiptNo', type: 'text', x: 10, y: 115, width: 280, height: 15, content: 'Receipt No: RTL-2024-0001', fontSize: 9, color: '#7c3aed', fontWeight: 'bold' },
      { id: 'dateTime', type: 'text', x: 10, y: 130, width: 280, height: 15, content: 'Date: 15/01/2024  Time: 14:30:22', fontSize: 9, color: '#6b7280' },
      { id: 'customer', type: 'text', x: 10, y: 150, width: 280, height: 15, content: 'Customer: Walk-in Customer', fontSize: 10, color: '#1f2937' },
      { id: 'itemsHeader', type: 'text', x: 10, y: 175, width: 280, height: 20, content: 'DESCRIPTION          QTY    AMOUNT', fontSize: 9, fontWeight: 'bold', color: '#7c3aed' },
      { id: 'items', type: 'text', x: 10, y: 195, width: 280, height: 80, content: 'T-Shirt (Blue) M     2    ₦8,000\nJeans (Black) 32    1    ₦12,000\nSneakers Size 42   1    ₦15,000', fontSize: 9, color: '#4b5563' },
      { id: 'line2', type: 'line', x: 10, y: 285, width: 280, height: 1, color: '#e5e7eb' },
      { id: 'subtotal', type: 'text', x: 10, y: 295, width: 200, height: 18, content: 'Subtotal:', fontSize: 11, color: '#4b5563' },
      { id: 'subtotalVal', type: 'text', x: 210, y: 295, width: 80, height: 18, content: '₦35,000', fontSize: 11, textAlign: 'right', color: '#1f2937' },
      { id: 'discount', type: 'text', x: 10, y: 313, width: 200, height: 18, content: 'Discount (10%):', fontSize: 11, color: '#10b981' },
      { id: 'discountVal', type: 'text', x: 210, y: 313, width: 80, height: 18, content: '-₦3,500', fontSize: 11, textAlign: 'right', color: '#10b981' },
      { id: 'tax', type: 'text', x: 10, y: 331, width: 200, height: 18, content: 'VAT (7.5%):', fontSize: 11, color: '#4b5563' },
      { id: 'taxVal', type: 'text', x: 210, y: 331, width: 80, height: 18, content: '₦2,362.50', fontSize: 11, textAlign: 'right', color: '#4b5563' },
      { id: 'totalBg', type: 'shape', x: 10, y: 355, width: 280, height: 35, backgroundColor: '#7c3aed', borderRadius: 4 },
      { id: 'total', type: 'text', x: 20, y: 362, width: 150, height: 22, content: 'TOTAL:', fontSize: 14, fontWeight: 'bold', color: '#ffffff' },
      { id: 'totalVal', type: 'text', x: 160, y: 362, width: 120, height: 22, content: '₦33,862.50', fontSize: 14, fontWeight: 'bold', textAlign: 'right', color: '#f59e0b' },
      { id: 'payment', type: 'text', x: 10, y: 400, width: 280, height: 15, content: 'Payment: POS | Card ending in 4242', fontSize: 9, color: '#6b7280' },
      { id: 'footer', type: 'text', x: 10, y: 425, width: 280, height: 25, content: 'Exchange within 7 days with receipt\nLike us on Facebook: @RetailShop', fontSize: 8, textAlign: 'center', color: '#9ca3af' },
    ]
  },
  {
    id: 'restaurant',
    name: 'Restaurant',
    category: 'Food & Beverage',
    thumbnail: '🍽️',
    defaultColors: { primary: '#b91c1c', secondary: '#fca5a5', accent: '#fbbf24', background: '#fffbeb' },
    defaultFont: 'Inter',
    elements: [
      { id: 'headerBg', type: 'shape', x: 0, y: 0, width: 300, height: 70, backgroundColor: '#b91c1c' },
      { id: 'logo', type: 'image', x: 10, y: 10, width: 50, height: 50, src: '', alt: 'Logo' },
      { id: 'restaurantName', type: 'text', x: 70, y: 15, width: 180, height: 25, content: 'THE GOLDEN GRILL', fontSize: 18, fontWeight: 'bold', color: '#ffffff' },
      { id: 'tagline', type: 'text', x: 70, y: 40, width: 180, height: 15, content: 'Fine Dining Experience', fontSize: 10, color: '#fca5a5' },
      { id: 'tableInfo', type: 'text', x: 220, y: 20, width: 70, height: 30, content: 'TABLE 5\nGuests: 2', fontSize: 10, textAlign: 'center', color: '#fbbf24', fontWeight: 'bold' },
      { id: 'address', type: 'text', x: 10, y: 80, width: 280, height: 20, content: '123 Culinary Ave, Food District, Lagos', fontSize: 9, textAlign: 'center', color: '#7f1d1d' },
      { id: 'line', type: 'line', x: 10, y: 105, width: 280, height: 2, color: '#b91c1c' },
      { id: 'orderInfo', type: 'text', x: 10, y: 115, width: 280, height: 30, content: 'Order #: 1245  |  Server: John  |  15 Jan 2024 7:30 PM', fontSize: 9, color: '#4b5563', textAlign: 'center' },
      { id: 'itemsHeader', type: 'text', x: 10, y: 150, width: 280, height: 18, content: 'QTY   ITEM                           AMOUNT', fontSize: 9, fontWeight: 'bold', color: '#b91c1c' },
      { id: 'items', type: 'text', x: 10, y: 170, width: 280, height: 80, content: '1     Grilled Salmon                   ₦8,500\n1     Caesar Salad                    ₦3,500\n2     Sparkling Water                  ₦2,000\n1     Chocolate Cake                   ₦2,500', fontSize: 9, color: '#4b5563' },
      { id: 'subtotal', type: 'text', x: 10, y: 260, width: 200, height: 16, content: 'Subtotal:', fontSize: 10, color: '#4b5563' },
      { id: 'subtotalVal', type: 'text', x: 210, y: 260, width: 80, height: 16, content: '₦16,500', fontSize: 10, textAlign: 'right', color: '#1f2937' },
      { id: 'service', type: 'text', x: 10, y: 276, width: 200, height: 16, content: 'Service Charge (10%):', fontSize: 10, color: '#4b5563' },
      { id: 'serviceVal', type: 'text', x: 210, y: 276, width: 80, height: 16, content: '₦1,650', fontSize: 10, textAlign: 'right', color: '#1f2937' },
      { id: 'tax', type: 'text', x: 10, y: 292, width: 200, height: 16, content: 'VAT (5%):', fontSize: 10, color: '#4b5563' },
      { id: 'taxVal', type: 'text', x: 210, y: 292, width: 80, height: 16, content: '₦825', fontSize: 10, textAlign: 'right', color: '#1f2937' },
      { id: 'totalBg', type: 'shape', x: 10, y: 315, width: 280, height: 30, backgroundColor: '#b91c1c', borderRadius: 4 },
      { id: 'total', type: 'text', x: 20, y: 320, width: 150, height: 20, content: 'TOTAL DUE:', fontSize: 12, fontWeight: 'bold', color: '#ffffff' },
      { id: 'totalVal', type: 'text', x: 160, y: 320, width: 120, height: 20, content: '₦18,975', fontSize: 12, fontWeight: 'bold', textAlign: 'right', color: '#fbbf24' },
      { id: 'footer', type: 'text', x: 10, y: 360, width: 280, height: 40, content: 'Thank you for dining with us!\nPlease come again.\nTips are not included but appreciated.', fontSize: 9, textAlign: 'center', color: '#7f1d1d', fontStyle: 'italic' },
    ]
  },
  {
    id: 'luxury',
    name: 'Luxury',
    category: 'Premium',
    thumbnail: '👑',
    defaultColors: { primary: '#1c1917', secondary: '#a8a29e', accent: '#d4af37', background: '#fefce8' },
    defaultFont: 'Playfair Display',
    elements: [
      { id: 'decorTop', type: 'shape', x: 0, y: 0, width: 300, height: 15, backgroundColor: '#d4af37' },
      { id: 'logo', type: 'image', x: 110, y: 30, width: 80, height: 60, src: '', alt: 'Logo' },
      { id: 'businessName', type: 'text', x: 10, y: 100, width: 280, height: 35, content: 'LUXURY BOUTIQUE', fontSize: 24, fontWeight: 'bold', textAlign: 'center', color: '#1c1917', letterSpacing: '3px' },
      { id: 'tagline', type: 'text', x: 10, y: 135, width: 280, height: 20, content: 'Exquisite Fashion & Style', fontSize: 11, textAlign: 'center', color: '#d4af37', fontStyle: 'italic', letterSpacing: '2px' },
      { id: 'dividerGold', type: 'line', x: 80, y: 160, width: 140, height: 2, color: '#d4af37' },
      { id: 'address', type: 'text', x: 10, y: 175, width: 280, height: 25, content: 'Victoria Island, Lagos\nTel: +234 900 LUXURY', fontSize: 9, textAlign: 'center', color: '#78716c' },
      { id: 'receiptInfo', type: 'text', x: 10, y: 210, width: 280, height: 30, content: 'Receipt No: LUX-2024-0001\nDate: January 15, 2024', fontSize: 10, textAlign: 'center', color: '#1c1917' },
      { id: 'divider', type: 'line', x: 30, y: 245, width: 240, height: 1, color: '#d4af37' },
      { id: 'items', type: 'text', x: 15, y: 260, width: 270, height: 80, content: 'Silk Evening Gown           ₦125,000\nLeather Handbag               ₦85,000\nDesigner Sunglasses           ₦45,000', fontSize: 10, color: '#44403c', fontFamily: 'Inter' },
      { id: 'divider2', type: 'line', x: 30, y: 350, width: 240, height: 1, color: '#d4af37' },
      { id: 'subtotal', type: 'text', x: 15, y: 360, width: 200, height: 20, content: 'Subtotal:', fontSize: 11, color: '#78716c' },
      { id: 'subtotalVal', type: 'text', x: 180, y: 360, width: 105, height: 20, content: '₦255,000', fontSize: 11, textAlign: 'right', color: '#1c1917' },
      { id: 'tax', type: 'text', x: 15, y: 380, width: 200, height: 20, content: 'VAT (5%):', fontSize: 11, color: '#78716c' },
      { id: 'taxVal', type: 'text', x: 180, y: 380, width: 105, height: 20, content: '₦12,750', fontSize: 11, textAlign: 'right', color: '#1c1917' },
      { id: 'totalBg', type: 'shape', x: 20, y: 405, width: 260, height: 35, backgroundColor: '#1c1917', borderRadius: 2 },
      { id: 'total', type: 'text', x: 30, y: 412, width: 130, height: 22, content: 'TOTAL:', fontSize: 13, fontWeight: 'bold', color: '#d4af37' },
      { id: 'totalVal', type: 'text', x: 160, y: 412, width: 110, height: 22, content: '₦267,750', fontSize: 13, fontWeight: 'bold', textAlign: 'right', color: '#ffffff' },
      { id: 'footer', type: 'text', x: 10, y: 455, width: 280, height: 30, content: 'Thank you for your patronage\nwww.luxuryboutique.com', fontSize: 9, textAlign: 'center', color: '#a8a29e', fontStyle: 'italic' },
      { id: 'decorBottom', type: 'shape', x: 0, y: 490, width: 300, height: 10, backgroundColor: '#d4af37' },
    ]
  },
  {
    id: 'service',
    name: 'Service Business',
    category: 'Services',
    thumbnail: '🔧',
    defaultColors: { primary: '#0369a1', secondary: '#7dd3fc', accent: '#22c55e', background: '#f0f9ff' },
    defaultFont: 'Inter',
    elements: [
      { id: 'headerBg', type: 'shape', x: 0, y: 0, width: 300, height: 55, backgroundColor: '#0369a1' },
      { id: 'icon', type: 'text', x: 15, y: 12, width: 30, height: 30, content: '🔧', fontSize: 24, textAlign: 'center' },
      { id: 'businessName', type: 'text', x: 55, y: 12, width: 200, height: 30, content: 'TechFix Services', fontSize: 20, fontWeight: 'bold', color: '#ffffff' },
      { id: 'tagline', type: 'text', x: 55, y: 35, width: 200, height: 15, content: 'Professional Solutions', fontSize: 10, color: '#7dd3fc' },
      { id: 'invoiceLabel', type: 'shape', x: 230, y: 12, width: 60, height: 30, backgroundColor: '#22c55e', borderRadius: 4 },
      { id: 'invoiceText', type: 'text', x: 230, y: 18, width: 60, height: 18, content: 'INVOICE', fontSize: 10, fontWeight: 'bold', textAlign: 'center', color: '#ffffff' },
      { id: 'contactInfo', type: 'text', x: 10, y: 65, width: 280, height: 35, content: '123 Tech Plaza, Lagos\nPhone: 0800-TECHFIX | Email: info@techfix.com', fontSize: 9, textAlign: 'center', color: '#0369a1' },
      { id: 'clientInfo', type: 'text', x: 10, y: 105, width: 280, height: 45, content: 'Bill To:\nJohn Smith\n456 Client Street, Lagos\njohn@email.com', fontSize: 10, color: '#1e293b' },
      { id: 'invoiceDetails', type: 'text', x: 10, y: 155, width: 280, height: 25, content: 'Invoice #: INV-2024-001  |  Date: Jan 15, 2024  |  Due: Jan 30, 2024', fontSize: 9, color: '#0369a1', fontWeight: 'bold' },
      { id: 'itemsHeader', type: 'shape', x: 10, y: 185, width: 280, height: 22, backgroundColor: '#e0f2fe' },
      { id: 'itemsHeaderText', type: 'text', x: 15, y: 190, width: 270, height: 15, content: 'DESCRIPTION                    QTY      AMOUNT', fontSize: 9, fontWeight: 'bold', color: '#0369a1' },
      { id: 'items', type: 'text', x: 15, y: 215, width: 270, height: 70, content: 'Website Development           1       ₦150,000\nServer Setup & Configuration     1       ₦75,000\nMonthly Maintenance               1       ₦25,000', fontSize: 9, color: '#334155' },
      { id: 'subtotal', type: 'text', x: 160, y: 295, width: 100, height: 18, content: 'Subtotal:', fontSize: 10, color: '#475569' },
      { id: 'subtotalVal', type: 'text', x: 240, y: 295, width: 50, height: 18, content: '₦250,000', fontSize: 10, textAlign: 'right', color: '#1e293b' },
      { id: 'tax', type: 'text', x: 160, y: 313, width: 100, height: 18, content: 'VAT (5%):', fontSize: 10, color: '#475569' },
      { id: 'taxVal', type: 'text', x: 240, y: 313, width: 50, height: 18, content: '₦12,500', fontSize: 10, textAlign: 'right', color: '#1e293b' },
      { id: 'totalBg', type: 'shape', x: 140, y: 335, width: 150, height: 30, backgroundColor: '#0369a1', borderRadius: 4 },
      { id: 'total', type: 'text', x: 150, y: 342, width: 60, height: 16, content: 'TOTAL:', fontSize: 10, fontWeight: 'bold', color: '#ffffff' },
      { id: 'totalVal', type: 'text', x: 200, y: 342, width: 80, height: 16, content: '₦262,500', fontSize: 10, fontWeight: 'bold', textAlign: 'right', color: '#22c55e' },
      { id: 'paymentInfo', type: 'text', x: 10, y: 380, width: 280, height: 30, content: 'Payment Details:\nFirst Bank - 1234567890 - TechFix Services\nPayment is due within 15 days.', fontSize: 9, color: '#64748b' },
      { id: 'footer', type: 'text', x: 10, y: 420, width: 280, height: 20, content: 'We appreciate your business!', fontSize: 10, textAlign: 'center', color: '#0369a1', fontStyle: 'italic' },
    ]
  },
  {
    id: 'simple',
    name: 'Simple',
    category: 'General',
    thumbnail: '📝',
    defaultColors: { primary: '#374151', secondary: '#9ca3af', accent: '#374151', background: '#ffffff' },
    defaultFont: 'Inter',
    elements: [
      { id: 'title', type: 'text', x: 10, y: 15, width: 280, height: 25, content: 'RECEIPT', fontSize: 20, fontWeight: 'bold', textAlign: 'center', color: '#374151' },
      { id: 'business', type: 'text', x: 10, y: 45, width: 280, height: 20, content: 'Business Name', fontSize: 12, textAlign: 'center', color: '#374151', fontWeight: 'bold' },
      { id: 'details', type: 'text', x: 10, y: 70, width: 280, height: 30, content: '#001 | Jan 15, 2024', fontSize: 10, textAlign: 'center', color: '#9ca3af' },
      { id: 'line', type: 'line', x: 20, y: 105, width: 260, height: 1, color: '#d1d5db' },
      { id: 'items', type: 'text', x: 10, y: 115, width: 280, height: 60, content: 'Item 1              ₦1,000\nItem 2              ₦500\nItem 3              ₦250', fontSize: 11, color: '#374151' },
      { id: 'line2', type: 'line', x: 20, y: 180, width: 260, height: 1, color: '#d1d5db' },
      { id: 'total', type: 'text', x: 10, y: 190, width: 280, height: 25, content: 'Total: ₦1,750', fontSize: 14, fontWeight: 'bold', textAlign: 'right', color: '#374151' },
      { id: 'footer', type: 'text', x: 10, y: 230, width: 280, height: 20, content: 'Thank you!', fontSize: 10, textAlign: 'center', color: '#9ca3af' },
    ]
  }
];

// Categories for filtering
const categories = ['All', 'General', 'Retail', 'Food & Beverage', 'Premium', 'Services'];

// Fonts
const fonts = [
  { id: 'inter', name: 'Inter', family: 'Inter, sans-serif' },
  { id: 'roboto', name: 'Roboto', family: 'Roboto, sans-serif' },
  { id: 'opensans', name: 'Open Sans', family: 'Open Sans, sans-serif' },
  { id: 'playfair', name: 'Playfair Display', family: 'Playfair Display, serif' },
  { id: 'merriweather', name: 'Merriweather', family: 'Merriweather, serif' },
  { id: 'montserrat', name: 'Montserrat', family: 'Montserrat, sans-serif' },
  { id: 'poppins', name: 'Poppins', family: 'Poppins, sans-serif' },
];

interface TemplateEditorProps {
  initialTemplate?: string;
  onSave?: (template: ReceiptTemplate) => void;
}

export default function TemplateEditor({ initialTemplate, onSave }: TemplateEditorProps) {
  const [selectedTemplateId, setSelectedTemplateId] = useState(initialTemplate || 'classic');
  const [elements, setElements] = useState<TemplateElement[]>([]);
  const [selectedElementId, setSelectedElementId] = useState<string | null>(null);
  const [activeTool, setActiveTool] = useState<'select' | 'text' | 'image' | 'shape' | 'line'>('select');
  const [showTemplates, setShowTemplates] = useState(true);
  const [category, setCategory] = useState('All');
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [colorPickerType, setColorPickerType] = useState<'primary' | 'secondary' | 'accent' | 'background' | 'element'>('element');
  const [zoom, setZoom] = useState(100);
  const [history, setHistory] = useState<TemplateElement[][]>([[]]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [draggedElement, setDraggedElement] = useState<string | null>(null);
  const [resizing, setResizing] = useState<string | null>(null);
  const [showElementPanel, setShowElementPanel] = useState(true);
  const [templateColors, setTemplateColors] = useState({
    primary: '#1f2937',
    secondary: '#6b7280',
    accent: '#3b82f6',
    background: '#ffffff'
  });
  const [templateFont, setTemplateFont] = useState('Inter');
  const [shapeType, setShapeType] = useState<ShapeType>('rectangle');
  const [isRotating, setIsRotating] = useState(false);
  const [rotationStart, setRotationStart] = useState({ angle: 0, elementRotation: 0 });

  const canvasRef = useRef<HTMLDivElement>(null);

  // Load template when selected
  React.useEffect(() => {
    const template = receiptTemplates.find(t => t.id === selectedTemplateId);
    if (template) {
      // Deep clone elements to avoid mutation and add z-index
      const clonedElements = JSON.parse(JSON.stringify(template.elements)).map((el: TemplateElement, index: number) => ({
        ...el,
        zIndex: index
      }));
      setElements(clonedElements);
      setTemplateColors(template.defaultColors);
      setTemplateFont(template.defaultFont);
      setSelectedElementId(null);
      // Reset history
      setHistory([clonedElements]);
      setHistoryIndex(0);
    }
  }, [selectedTemplateId]);

  // Get selected element
  const selectedElement = elements.find(el => el.id === selectedElementId);

  // Save to history
  const saveToHistory = useCallback((newElements: TemplateElement[]) => {
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(JSON.parse(JSON.stringify(newElements)));
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
  }, [history, historyIndex]);

  // Undo
  const undo = () => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1);
      setElements(JSON.parse(JSON.stringify(history[historyIndex - 1])));
    }
  };

  // Redo
  const redo = () => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(historyIndex + 1);
      setElements(JSON.parse(JSON.stringify(history[historyIndex + 1])));
    }
  };

  // Handle element drag
  const handleElementMouseDown = (e: React.MouseEvent, elementId: string) => {
    e.stopPropagation();
    setSelectedElementId(elementId);
    setDraggedElement(elementId);
  };

  // Handle rotation
  const handleRotationStart = (e: React.MouseEvent, element: TemplateElement) => {
    e.stopPropagation();
    const rect = (e.target as HTMLElement).closest('.element-container')?.getBoundingClientRect();
    if (!rect) return;

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const angle = Math.atan2(e.clientY - centerY, e.clientX - centerX) * (180 / Math.PI);

    setIsRotating(true);
    setRotationStart({ angle, elementRotation: element.rotation || 0 });
  };

  // Rotation mouse move handler
  useEffect(() => {
    const handleRotateMove = (e: MouseEvent) => {
      if (!isRotating || !selectedElementId || !canvasRef.current) return;

      const element = elements.find(el => el.id === selectedElementId);
      if (!element) return;

      const rect = canvasRef.current.getBoundingClientRect();
      const centerX = rect.left + element.x + element.width / 2;
      const centerY = rect.top + element.y + element.height / 2;
      const currentAngle = Math.atan2(e.clientY - centerY, e.clientX - centerX) * (180 / Math.PI);

      let newRotation = rotationStart.elementRotation + (currentAngle - rotationStart.angle);
      newRotation = ((newRotation % 360) + 360) % 360; // Keep 0-360

      setElements(prev => prev.map(el =>
        el.id === selectedElementId ? { ...el, rotation: newRotation } : el
      ));
    };

    const handleRotateEnd = () => {
      if (isRotating) {
        saveToHistory(elements);
      }
      setIsRotating(false);
    };

    if (isRotating) {
      window.addEventListener('mousemove', handleRotateMove);
      window.addEventListener('mouseup', handleRotateEnd);
    }

    return () => {
      window.removeEventListener('mousemove', handleRotateMove);
      window.removeEventListener('mouseup', handleRotateEnd);
    };
  }, [isRotating, selectedElementId, elements, rotationStart, saveToHistory]);

  // Handle rotate from input
  const handleRotate = (value: number) => {
    if (!selectedElementId) return;
    const clampedValue = Math.max(0, Math.min(360, value));
    setElements(prev => prev.map(el =>
      el.id === selectedElementId ? { ...el, rotation: clampedValue } : el
    ));
  };

  const handleRotateCommit = () => {
    saveToHistory(elements);
  };

  const handleCanvasMouseMove = (e: React.MouseEvent) => {
    if (!draggedElement || !canvasRef.current) return;

    const rect = canvasRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / (zoom / 100)) - 60;
    const y = ((e.clientY - rect.top) / (zoom / 100)) - 20;

    setElements(prev => prev.map(el =>
      el.id === draggedElement
        ? { ...el, x: Math.max(0, Math.min(x, 300 - el.width)), y: Math.max(0, Math.min(y, 500 - el.height)) }
        : el
    ));
  };

  const handleCanvasMouseUp = () => {
    if (draggedElement) {
      saveToHistory(elements);
    }
    setDraggedElement(null);
  };

  // Handle resize
  const handleResizeMouseDown = (e: React.MouseEvent, elementId: string) => {
    e.stopPropagation();
    setResizing(elementId);
  };

  React.useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!resizing || !canvasRef.current) return;

      const rect = canvasRef.current.getBoundingClientRect();
      const element = elements.find(el => el.id === resizing);
      if (!element) return;

      const x = ((e.clientX - rect.left) / (zoom / 100)) - element.x;
      const y = ((e.clientY - rect.top) / (zoom / 100)) - element.y;

      setElements(prev => prev.map(el =>
        el.id === resizing
          ? { ...el, width: Math.max(20, x), height: Math.max(10, y) }
          : el
      ));
    };

    const handleMouseUp = () => {
      if (resizing) {
        saveToHistory(elements);
      }
      setResizing(null);
    };

    if (resizing) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [resizing, elements, zoom, saveToHistory]);

  // Add new element
  const addElement = (type: 'text' | 'image' | 'shape' | 'line', customShapeType?: ShapeType) => {
    const id = `${type}-${Date.now()}`;
    const maxZIndex = elements.length > 0 ? Math.max(...elements.map(e => e.zIndex || 0)) : 0;
    const newElement: TemplateElement = {
      id,
      type,
      shapeType: type === 'shape' ? (customShapeType || shapeType) : undefined,
      x: 50,
      y: 50,
      width: type === 'text' ? 150 : 80,
      height: type === 'text' ? 30 : 80,
      content: type === 'text' ? 'New Text' : undefined,
      fontSize: 14,
      fontWeight: 'normal',
      color: templateColors.primary,
      backgroundColor: type === 'shape' ? templateColors.accent : undefined,
      textAlign: 'left',
      zIndex: maxZIndex + 1,
      opacity: 1,
      rotation: 0,
      shadowEnabled: false,
      shadowColor: '#000000',
      shadowBlur: 10,
      shadowOffsetX: 2,
      shadowOffsetY: 2,
    };

    const newElements = [...elements, newElement];
    setElements(newElements);
    setSelectedElementId(id);
    saveToHistory(newElements);
    setActiveTool('select');
  };

  // Add shape with specific type
  const addShape = (shapeTypeToAdd: ShapeType) => {
    addElement('shape', shapeTypeToAdd);
  };

  // Delete element
  const deleteElement = () => {
    if (!selectedElementId) return;
    const newElements = elements.filter(el => el.id !== selectedElementId);
    setElements(newElements);
    setSelectedElementId(null);
    saveToHistory(newElements);
  };

  // Duplicate element
  const duplicateElement = () => {
    if (!selectedElement) return;
    const maxZIndex = elements.length > 0 ? Math.max(...elements.map(e => e.zIndex || 0)) : 0;
    const newElement = {
      ...selectedElement,
      id: `${selectedElement.type}-${Date.now()}`,
      x: selectedElement.x + 20,
      y: selectedElement.y + 20,
      zIndex: maxZIndex + 1,
    };
    const newElements = [...elements, newElement];
    setElements(newElements);
    setSelectedElementId(newElement.id);
    saveToHistory(newElements);
  };

  // Layer management
  const bringForward = () => {
    if (!selectedElementId) return;
    const maxZIndex = Math.max(...elements.map(e => e.zIndex || 0));
    setElements(prev => prev.map(el =>
      el.id === selectedElementId ? { ...el, zIndex: Math.min(maxZIndex + 1, (el.zIndex || 0) + 1) } : el
    ));
    saveToHistory(elements);
  };

  const sendBackward = () => {
    if (!selectedElementId) return;
    const minZIndex = Math.min(...elements.map(e => e.zIndex || 0));
    setElements(prev => prev.map(el =>
      el.id === selectedElementId ? { ...el, zIndex: Math.max(minZIndex - 1, (el.zIndex || 0) - 1) } : el
    ));
    saveToHistory(elements);
  };

  // Alignment functions
  const alignElements = (alignment: 'left' | 'center' | 'right' | 'top' | 'middle' | 'bottom') => {
    if (!selectedElementId) return;

    const selectedEl = elements.find(el => el.id === selectedElementId);
    if (!selectedEl) return;

    // Get all other elements for multi-select alignment
    const otherElements = elements.filter(el => el.id !== selectedElementId);

    let newElements = [...elements];

    if (otherElements.length > 0) {
      // Multi-select alignment
      switch (alignment) {
        case 'left':
          const minX = Math.min(...otherElements.map(e => e.x));
          newElements = newElements.map(el =>
            el.id === selectedElementId ? { ...el, x: minX } : el
          );
          break;
        case 'center':
          const centerX = otherElements.reduce((sum, e) => sum + e.x + e.width / 2, 0) / otherElements.length;
          newElements = newElements.map(el =>
            el.id === selectedElementId ? { ...el, x: centerX - selectedEl.width / 2 } : el
          );
          break;
        case 'right':
          const maxRight = Math.max(...otherElements.map(e => e.x + e.width));
          newElements = newElements.map(el =>
            el.id === selectedElementId ? { ...el, x: maxRight - selectedEl.width } : el
          );
          break;
        case 'top':
          const minY = Math.min(...otherElements.map(e => e.y));
          newElements = newElements.map(el =>
            el.id === selectedElementId ? { ...el, y: minY } : el
          );
          break;
        case 'middle':
          const centerY = otherElements.reduce((sum, e) => sum + e.y + e.height / 2, 0) / otherElements.length;
          newElements = newElements.map(el =>
            el.id === selectedElementId ? { ...el, y: centerY - selectedEl.height / 2 } : el
          );
          break;
        case 'bottom':
          const maxBottom = Math.max(...otherElements.map(e => e.y + e.height));
          newElements = newElements.map(el =>
            el.id === selectedElementId ? { ...el, y: maxBottom - selectedEl.height } : el
          );
          break;
      }
    } else {
      // Single element - align to canvas
      const canvasWidth = 300;
      const canvasHeight = 500;

      switch (alignment) {
        case 'left':
          newElements = newElements.map(el =>
            el.id === selectedElementId ? { ...el, x: 0 } : el
          );
          break;
        case 'center':
          newElements = newElements.map(el =>
            el.id === selectedElementId ? { ...el, x: (canvasWidth - selectedEl.width) / 2 } : el
          );
          break;
        case 'right':
          newElements = newElements.map(el =>
            el.id === selectedElementId ? { ...el, x: canvasWidth - selectedEl.width } : el
          );
          break;
        case 'top':
          newElements = newElements.map(el =>
            el.id === selectedElementId ? { ...el, y: 0 } : el
          );
          break;
        case 'middle':
          newElements = newElements.map(el =>
            el.id === selectedElementId ? { ...el, y: (canvasHeight - selectedEl.height) / 2 } : el
          );
          break;
        case 'bottom':
          newElements = newElements.map(el =>
            el.id === selectedElementId ? { ...el, y: canvasHeight - selectedEl.height } : el
          );
          break;
      }
    }

    setElements(newElements);
    saveToHistory(newElements);
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Delete selected element
      if ((e.key === 'Delete' || e.key === 'Backspace') && selectedElementId) {
        e.preventDefault();
        deleteElement();
      }

      // Ctrl+D: Duplicate
      if (e.ctrlKey && e.key === 'd' && selectedElementId) {
        e.preventDefault();
        duplicateElement();
      }

      // Ctrl+Z: Undo
      if (e.ctrlKey && !e.shiftKey && e.key === 'z') {
        e.preventDefault();
        undo();
      }

      // Ctrl+Shift+Z: Redo
      if (e.ctrlKey && e.shiftKey && e.key === 'Z') {
        e.preventDefault();
        redo();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedElementId]);

  // Update element property
  const updateElement = (property: string, value: any) => {
    if (!selectedElementId) return;
    setElements(prev => prev.map(el =>
      el.id === selectedElementId ? { ...el, [property]: value } : el
    ));
  };

  // Update template colors
  const updateTemplateColor = (type: 'primary' | 'secondary' | 'accent' | 'background', color: string) => {
    setTemplateColors(prev => ({ ...prev, [type]: color }));
  };

  // Get filtered templates
  const filteredTemplates = category === 'All'
    ? receiptTemplates
    : receiptTemplates.filter(t => t.category === category);

  // Save template
  const handleSave = () => {
    const template = receiptTemplates.find(t => t.id === selectedTemplateId);
    if (template && onSave) {
      onSave({
        ...template,
        elements,
        defaultColors: templateColors,
        defaultFont: templateFont,
      });
    }
  };

  // Render element
  const renderElement = (element: TemplateElement) => {
    const isSelected = element.id === selectedElementId;
    const font = fonts.find(f => f.id === templateFont) || fonts[0];

    // Build shadow style
    const shadowStyle: React.CSSProperties = element.shadowEnabled ? {
      boxShadow: `${element.shadowOffsetX || 0}px ${element.shadowOffsetY || 0}px ${element.shadowBlur || 0}px ${element.shadowColor || '#000000'}`,
    } : {};

    // Build rotation transform
    const rotationTransform = element.rotation ? {
      transform: `rotate(${element.rotation}deg)`,
      transformOrigin: 'center center',
    } : {};

    const style: React.CSSProperties = {
      position: 'absolute',
      left: element.x,
      top: element.y,
      width: element.width,
      height: element.height,
      fontSize: element.fontSize,
      fontWeight: element.fontWeight,
      fontFamily: element.fontFamily || font.family,
      color: element.color,
      backgroundColor: element.backgroundColor,
      textAlign: element.textAlign,
      borderRadius: element.borderRadius,
      border: isSelected ? '2px solid #3b82f6' : element.border,
      opacity: element.opacity || 1,
      cursor: activeTool === 'select' ? 'move' : 'default',
      userSelect: 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: element.textAlign || 'left',
      whiteSpace: element.type === 'text' ? 'pre-wrap' : 'nowrap',
      overflow: 'hidden',
      zIndex: element.zIndex || 0,
      ...shadowStyle,
      ...rotationTransform,
    };

    // Render shape based on shapeType
    const renderShape = () => {
      const shapeStyle: React.CSSProperties = {
        width: '100%',
        height: '100%',
        backgroundColor: element.backgroundColor,
      };

      switch (element.shapeType) {
        case 'circle':
          return <div style={{ ...shapeStyle, borderRadius: '50%' }} />;
        case 'triangle':
          return (
            <div
              style={{
                width: 0,
                height: 0,
                borderLeft: `${element.width / 2}px solid transparent`,
                borderRight: `${element.width / 2}px solid transparent`,
                borderBottom: `${element.height}px solid ${element.backgroundColor || '#3b82f6'}`,
              }}
            />
          );
        case 'triangle-right':
          return (
            <div
              style={{
                width: 0,
                height: 0,
                borderTop: `${element.height / 2}px solid transparent`,
                borderBottom: `${element.height / 2}px solid transparent`,
                borderLeft: `${element.width}px solid ${element.backgroundColor || '#3b82f6'}`,
              }}
            />
          );
        default:
          return <div style={{ ...shapeStyle, borderRadius: element.borderRadius }} />;
      }
    };

    return (
      <div
        key={element.id}
        style={style}
        onMouseDown={(e) => handleElementMouseDown(e, element.id)}
        className={`group element-container ${isSelected ? 'ring-2 ring-blue-500 ring-offset-1' : ''}`}
      >
        {element.type === 'text' && element.content}
        {element.type === 'shape' && renderShape()}
        {element.type === 'line' && (
          <div style={{ width: '100%', height: element.height, backgroundColor: element.color }} />
        )}
        {element.type === 'image' && (
          element.src ? (
            <img src={element.src} alt={element.alt || ''} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
          ) : (
            <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f3f4f6', border: '2px dashed #d1d5db', color: '#9ca3af', fontSize: 10 }}>
              Add Logo
            </div>
          )
        )}

        {/* Resize handle */}
        {isSelected && (
          <div
            style={{
              position: 'absolute',
              right: -6,
              bottom: -6,
              width: 12,
              height: 12,
              backgroundColor: '#3b82f6',
              borderRadius: '50%',
              cursor: 'se-resize',
              zIndex: 1000,
            }}
            onMouseDown={(e) => handleResizeMouseDown(e, element.id)}
          />
        )}

        {/* Rotation handle */}
        {isSelected && (
          <div
            style={{
              position: 'absolute',
              top: -28,
              left: '50%',
              transform: 'translateX(-50%)',
              width: 24,
              height: 24,
              backgroundColor: '#3b82f6',
              borderRadius: '50%',
              cursor: 'grab',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 1000,
            }}
            onMouseDown={(e) => handleRotationStart(e, element)}
            title="Rotate"
          >
            <ArrowPathIcon className="w-4 h-4 text-white" />
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="flex flex-col md:flex-row h-[50vh] md:h-[calc(100vh-200px)] md:min-h-[600px] bg-secondary rounded-lg overflow-hidden border border-gray-200">
      {/* Left Toolbar - vertical on desktop, horizontal on mobile */}
      <div className="w-full md:w-16 bg-primary border-r border-gray-200 flex flex-row md:flex-col items-center py-2 md:py-3 gap-2 px-2 md:px-0 overflow-x-auto md:overflow-x-visible">
        <button
          onClick={() => setShowTemplates(!showTemplates)}
          className={`p-2 rounded-lg transition-colors ${showTemplates ? 'bg-accent text-white' : 'text-secondary hover:bg-secondary'}`}
          title="Templates"
        >
          <Squares2X2Icon className="w-5 h-5" />
        </button>

        <div className="w-8 h-px bg-gray-200 my-1" />

        <button
          onClick={() => setActiveTool('select')}
          className={`p-2 rounded-lg transition-colors ${activeTool === 'select' ? 'bg-accent text-white' : 'text-secondary hover:bg-secondary'}`}
          title="Select"
        >
          <CursorArrowRaysIcon className="w-5 h-5" />
        </button>

        <button
          onClick={() => addElement('text')}
          className={`p-2 rounded-lg transition-colors ${activeTool === 'text' ? 'bg-accent text-white' : 'text-secondary hover:bg-secondary'}`}
          title="Add Text"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
          </svg>
        </button>

        <button
          onClick={() => addElement('image')}
          className={`p-2 rounded-lg transition-colors ${activeTool === 'image' ? 'bg-accent text-white' : 'text-secondary hover:bg-secondary'}`}
          title="Add Image"
        >
          <PhotoIcon className="w-5 h-5" />
        </button>

        <button
          onClick={() => addElement('shape')}
          className={`p-2 rounded-lg transition-colors ${activeTool === 'shape' ? 'bg-accent text-white' : 'text-secondary hover:bg-secondary'}`}
          title="Add Shape"
        >
          <div className="w-5 h-5 border-2 border-current rounded-sm" />
        </button>

        {/* Shape type dropdown */}
        <div className="relative group">
          <button
            className="p-2 text-secondary hover:bg-secondary rounded-lg"
            title="Shape Types"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          <div className="absolute left-full ml-1 top-0 hidden group-hover:flex gap-1 bg-primary p-1 rounded-lg shadow-lg z-50">
            <button
              onClick={() => addShape('rectangle')}
              className="p-2 hover:bg-secondary rounded"
              title="Rectangle"
            >
              <div className="w-5 h-4 border-2 border-current rounded-sm" />
            </button>
            <button
              onClick={() => addShape('circle')}
              className="p-2 hover:bg-secondary rounded"
              title="Circle"
            >
              <div className="w-5 h-5 border-2 border-current rounded-full" />
            </button>
            <button
              onClick={() => addShape('triangle')}
              className="p-2 hover:bg-secondary rounded"
              title="Triangle"
            >
              <div className="w-0 h-0 border-l-2 border-r-2 border-b-4 border-l-transparent border-r-transparent" style={{ borderBottomColor: 'currentColor' }} />
            </button>
          </div>
        </div>

        <button
          onClick={() => addElement('line')}
          className={`p-2 rounded-lg transition-colors ${activeTool === 'line' ? 'bg-accent text-white' : 'text-secondary hover:bg-secondary'}`}
          title="Add Line"
        >
          <div className="w-5 h-0.5 bg-current" />
        </button>

        <div className="w-8 h-px bg-gray-200 my-1" />

        <button
          onClick={undo}
          disabled={historyIndex <= 0}
          className="p-2 rounded-lg text-secondary hover:bg-secondary disabled:opacity-30 disabled:cursor-not-allowed"
          title="Undo"
        >
          <ArrowUturnLeftIcon className="w-5 h-5" />
        </button>

        <button
          onClick={redo}
          disabled={historyIndex >= history.length - 1}
          className="p-2 rounded-lg text-secondary hover:bg-secondary disabled:opacity-30 disabled:cursor-not-allowed"
          title="Redo"
        >
          <ArrowUturnRightIcon className="w-5 h-5" />
        </button>

        <div className="w-8 h-px bg-gray-200 my-1" />

        {/* Alignment Tools */}
        <div className="relative group">
          <button
            className={`p-2 rounded-lg transition-colors ${selectedElementId ? 'text-secondary hover:bg-secondary' : 'text-gray-300 cursor-not-allowed'}`}
            title="Align"
            disabled={!selectedElementId}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5h16M4 12h16M4 19h10" />
            </svg>
          </button>
          <div className="absolute left-full ml-1 top-0 hidden group-hover:flex gap-1 bg-primary p-1 rounded-lg shadow-lg z-50">
            <button
              onClick={() => alignElements('left')}
              className="p-2 hover:bg-secondary rounded"
              title="Align Left"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h10M4 18h14" />
              </svg>
            </button>
            <button
              onClick={() => alignElements('center')}
              className="p-2 hover:bg-secondary rounded"
              title="Align Center"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M7 12h10M5 18h14" />
              </svg>
            </button>
            <button
              onClick={() => alignElements('right')}
              className="p-2 hover:bg-secondary rounded"
              title="Align Right"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M10 12h10M6 18h14" />
              </svg>
            </button>
            <button
              onClick={() => alignElements('top')}
              className="p-2 hover:bg-secondary rounded"
              title="Align Top"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 4h14M12 8v12M19 4v14" />
              </svg>
            </button>
            <button
              onClick={() => alignElements('middle')}
              className="p-2 hover:bg-secondary rounded"
              title="Align Middle"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M7 12v4M17 12v4M19 8h-14" />
              </svg>
            </button>
            <button
              onClick={() => alignElements('bottom')}
              className="p-2 hover:bg-secondary rounded"
              title="Align Bottom"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 20h14M12 4v12M7 16h10" />
              </svg>
            </button>
          </div>
        </div>

        {/* Layer Management */}
        <button
          onClick={bringForward}
          disabled={!selectedElementId}
          className="p-2 rounded-lg text-secondary hover:bg-secondary disabled:opacity-30 disabled:cursor-not-allowed"
          title="Bring Forward"
        >
          <ArrowUpIcon className="w-5 h-5" />
        </button>

        <button
          onClick={sendBackward}
          disabled={!selectedElementId}
          className="p-2 rounded-lg text-secondary hover:bg-secondary disabled:opacity-30 disabled:cursor-not-allowed"
          title="Send Backward"
        >
          <ArrowDownIcon className="w-5 h-5" />
        </button>
      </div>

      {/* Templates Panel - left on desktop, hidden on mobile (toggle button) */}
      {showTemplates && (
        <div className="hidden md:flex w-64 bg-primary border-r border-gray-200 flex-col">
          <div className="p-3 border-b border-gray-200">
            <h3 className="font-semibold text-primary mb-2">Templates</h3>
            <div className="flex flex-wrap gap-1">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-2 py-1 text-xs rounded-md transition-colors ${category === cat
                    ? 'bg-accent text-white'
                    : 'bg-secondary text-secondary hover:bg-gray-100'
                    }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-2">
            <div className="grid grid-cols-2 gap-2">
              {filteredTemplates.map(template => (
                <div
                  key={template.id}
                  onClick={() => setSelectedTemplateId(template.id)}
                  className={`cursor-pointer rounded-lg p-2 transition-colors ${selectedTemplateId === template.id
                    ? 'bg-accent/10 ring-2 ring-accent'
                    : 'bg-secondary hover:bg-gray-100'
                    }`}
                >
                  <div className="text-2xl mb-1 text-center">{template.thumbnail}</div>
                  <div className="text-xs text-center text-primary font-medium truncate">
                    {template.name}
                  </div>
                  <div className="text-[10px] text-center text-secondary">
                    {template.category}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Canvas Area */}
      <div className="flex-1 flex flex-col bg-gray-100">
        {/* Top Bar */}
        <div className="h-12 bg-primary border-b border-gray-200 flex items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-secondary">{receiptTemplates.find(t => t.id === selectedTemplateId)?.name}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setZoom(Math.max(50, zoom - 10))}
              className="p-1 rounded hover:bg-secondary text-secondary"
            >
              -
            </button>
            <span className="text-sm text-secondary w-12 text-center">{zoom}%</span>
            <button
              onClick={() => setZoom(Math.min(150, zoom + 10))}
              className="p-1 rounded hover:bg-secondary text-secondary"
            >
              +
            </button>

            <div className="w-px h-6 bg-gray-200 mx-2" />

            <button
              onClick={() => setShowElementPanel(!showElementPanel)}
              className={`p-2 rounded-lg transition-colors ${showElementPanel ? 'bg-accent text-white' : 'text-secondary hover:bg-secondary'}`}
              title="Toggle Panel"
            >
              <AdjustmentsHorizontalIcon className="w-4 h-4" />
            </button>

            <button
              onClick={handleSave}
              className="px-3 py-1.5 bg-accent text-white text-sm rounded-lg font-medium hover:bg-accent/90 transition-colors"
            >
              Save Template
            </button>
          </div>
        </div>

        {/* Canvas */}
        <div
          className="flex-1 overflow-auto p-8 flex items-start justify-center"
          onMouseMove={handleCanvasMouseMove}
          onMouseUp={handleCanvasMouseUp}
          onMouseLeave={handleCanvasMouseUp}
        >
          <div
            ref={canvasRef}
            style={{
              width: 300 * (zoom / 100),
              height: 500 * (zoom / 100),
              backgroundColor: templateColors.background,
              transform: `scale(${zoom / 100})`,
              transformOrigin: 'top center',
            }}
            className="relative shadow-lg"
            onClick={() => setSelectedElementId(null)}
          >
            {elements.map(renderElement)}
          </div>
        </div>
      </div>

      {/* Right Properties Panel - hidden on mobile, shown on desktop */}
      {showElementPanel && (
        <div className="hidden md:flex w-72 bg-primary border-l border-gray-200 flex-col overflow-y-auto">
          {/* Template Colors */}
          <div className="p-4 border-b border-gray-200">
            <h3 className="font-semibold text-primary mb-3">Template Colors</h3>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-secondary mb-1 block">Primary</label>
                <div
                  className="w-full h-8 rounded cursor-pointer border border-gray-200"
                  style={{ backgroundColor: templateColors.primary }}
                  onClick={() => { setColorPickerType('primary'); setShowColorPicker(true); }}
                />
              </div>
              <div>
                <label className="text-xs text-secondary mb-1 block">Secondary</label>
                <div
                  className="w-full h-8 rounded cursor-pointer border border-gray-200"
                  style={{ backgroundColor: templateColors.secondary }}
                  onClick={() => { setColorPickerType('secondary'); setShowColorPicker(true); }}
                />
              </div>
              <div>
                <label className="text-xs text-secondary mb-1 block">Accent</label>
                <div
                  className="w-full h-8 rounded cursor-pointer border border-gray-200"
                  style={{ backgroundColor: templateColors.accent }}
                  onClick={() => { setColorPickerType('accent'); setShowColorPicker(true); }}
                />
              </div>
              <div>
                <label className="text-xs text-secondary mb-1 block">Background</label>
                <div
                  className="w-full h-8 rounded cursor-pointer border border-gray-200"
                  style={{ backgroundColor: templateColors.background }}
                  onClick={() => { setColorPickerType('background'); setShowColorPicker(true); }}
                />
              </div>
            </div>
          </div>

          {/* Font Selection */}
          <div className="p-4 border-b border-gray-200">
            <h3 className="font-semibold text-primary mb-3">Font</h3>
            <select
              value={templateFont}
              onChange={(e) => setTemplateFont(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent"
            >
              {fonts.map(font => (
                <option key={font.id} value={font.id} style={{ fontFamily: font.family }}>
                  {font.name}
                </option>
              ))}
            </select>
          </div>

          {/* Element Properties */}
          {selectedElement && (
            <div className="p-4 border-b border-gray-200">
              <h3 className="font-semibold text-primary mb-3">Element Properties</h3>

              <div className="space-y-3">
                {/* Content (for text) */}
                {selectedElement.type === 'text' && (
                  <div>
                    <label className="text-xs text-secondary mb-1 block">Text Content</label>
                    <textarea
                      value={selectedElement.content || ''}
                      onChange={(e) => updateElement('content', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      rows={3}
                    />
                  </div>
                )}

                {/* Font Size */}
                {selectedElement.type === 'text' && (
                  <div>
                    <label className="text-xs text-secondary mb-1 block">Font Size</label>
                    <input
                      type="number"
                      value={selectedElement.fontSize || 14}
                      onChange={(e) => updateElement('fontSize', parseInt(e.target.value))}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      min={8}
                      max={72}
                    />
                  </div>
                )}

                {/* Font Weight */}
                {selectedElement.type === 'text' && (
                  <div>
                    <label className="text-xs text-secondary mb-1 block">Font Weight</label>
                    <select
                      value={selectedElement.fontWeight || 'normal'}
                      onChange={(e) => updateElement('fontWeight', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                    >
                      <option value="light">Light</option>
                      <option value="normal">Normal</option>
                      <option value="medium">Medium</option>
                      <option value="semibold">Semibold</option>
                      <option value="bold">Bold</option>
                    </select>
                  </div>
                )}

                {/* Text Align */}
                {selectedElement.type === 'text' && (
                  <div>
                    <label className="text-xs text-secondary mb-1 block">Text Align</label>
                    <div className="flex gap-1">
                      {['left', 'center', 'right'].map(align => (
                        <button
                          key={align}
                          onClick={() => updateElement('textAlign', align)}
                          className={`flex-1 py-1.5 text-xs rounded ${selectedElement.textAlign === align
                            ? 'bg-accent text-white'
                            : 'bg-secondary text-secondary hover:bg-gray-100'
                            }`}
                        >
                          {align.charAt(0).toUpperCase() + align.slice(1)}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Color */}
                <div>
                  <label className="text-xs text-secondary mb-1 block">Color</label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      value={selectedElement.color || '#000000'}
                      onChange={(e) => updateElement('color', e.target.value)}
                      className="w-10 h-10 rounded cursor-pointer border border-gray-200"
                    />
                    <input
                      type="text"
                      value={selectedElement.color || '#000000'}
                      onChange={(e) => updateElement('color', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                </div>

                {/* Background Color (for shapes) */}
                {selectedElement.type === 'shape' && (
                  <div>
                    <label className="text-xs text-secondary mb-1 block">Background Color</label>
                    <div className="flex gap-2">
                      <input
                        type="color"
                        value={selectedElement.backgroundColor || '#cccccc'}
                        onChange={(e) => updateElement('backgroundColor', e.target.value)}
                        className="w-10 h-10 rounded cursor-pointer border border-gray-200"
                      />
                      <input
                        type="text"
                        value={selectedElement.backgroundColor || '#cccccc'}
                        onChange={(e) => updateElement('backgroundColor', e.target.value)}
                        className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>
                  </div>
                )}

                {/* Border Radius */}
                {selectedElement.type === 'shape' && (
                  <div>
                    <label className="text-xs text-secondary mb-1 block">Border Radius</label>
                    <input
                      type="range"
                      value={selectedElement.borderRadius || 0}
                      onChange={(e) => updateElement('borderRadius', parseInt(e.target.value))}
                      className="w-full"
                      min={0}
                      max={50}
                    />
                  </div>
                )}

                {/* Opacity */}
                <div>
                  <label className="text-xs text-secondary mb-1 block">Opacity: {Math.round((selectedElement.opacity || 1) * 100)}%</label>
                  <input
                    type="range"
                    value={selectedElement.opacity || 1}
                    onChange={(e) => updateElement('opacity', parseFloat(e.target.value))}
                    onMouseUp={handleRotateCommit}
                    className="w-full"
                    min={0}
                    max={1}
                    step={0.1}
                  />
                </div>

                {/* Rotation */}
                <div>
                  <label className="text-xs text-secondary mb-1 block">Rotation: {selectedElement.rotation || 0}°</label>
                  <div className="flex gap-2 items-center">
                    <input
                      type="range"
                      value={selectedElement.rotation || 0}
                      onChange={(e) => handleRotate(parseInt(e.target.value))}
                      onMouseUp={handleRotateCommit}
                      className="flex-1"
                      min={0}
                      max={360}
                      step={1}
                    />
                    <input
                      type="number"
                      value={selectedElement.rotation || 0}
                      onChange={(e) => {
                        const val = parseInt(e.target.value) || 0;
                        handleRotate(val);
                      }}
                      onBlur={handleRotateCommit}
                      className="w-16 px-2 py-1 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      min={0}
                      max={360}
                    />
                  </div>
                </div>

                {/* Shape Type (for shapes) */}
                {selectedElement.type === 'shape' && (
                  <div>
                    <label className="text-xs text-secondary mb-1 block">Shape Type</label>
                    <select
                      value={selectedElement.shapeType || 'rectangle'}
                      onChange={(e) => updateElement('shapeType', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                    >
                      <option value="rectangle">Rectangle</option>
                      <option value="circle">Circle</option>
                      <option value="triangle">Triangle</option>
                      <option value="triangle-right">Triangle Right</option>
                    </select>
                  </div>
                )}

                {/* Drop Shadow */}
                <div className="border-t border-gray-200 pt-3">
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs text-secondary">Drop Shadow</label>
                    <button
                      onClick={() => updateElement('shadowEnabled', !selectedElement.shadowEnabled)}
                      className={`w-10 h-5 rounded-full transition-colors ${selectedElement.shadowEnabled ? 'bg-accent' : 'bg-gray-300'}`}
                    >
                      <div className={`w-4 h-4 rounded-full bg-white transition-transform ${selectedElement.shadowEnabled ? 'translate-x-5' : 'translate-x-0.5'}`} />
                    </button>
                  </div>
                  
                  {selectedElement.shadowEnabled && (
                    <div className="space-y-2 pl-2 border-l-2 border-gray-200">
                      {/* Shadow Color */}
                      <div>
                        <label className="text-xs text-secondary mb-1 block">Shadow Color</label>
                        <div className="flex gap-2">
                          <input
                            type="color"
                            value={selectedElement.shadowColor || '#000000'}
                            onChange={(e) => updateElement('shadowColor', e.target.value)}
                            className="w-10 h-8 rounded cursor-pointer border border-gray-200"
                          />
                          <input
                            type="text"
                            value={selectedElement.shadowColor || '#000000'}
                            onChange={(e) => updateElement('shadowColor', e.target.value)}
                            className="flex-1 px-2 py-1 border border-gray-200 rounded-lg text-sm"
                          />
                        </div>
                      </div>

                      {/* Shadow Blur */}
                      <div>
                        <label className="text-xs text-secondary mb-1 block">Blur: {selectedElement.shadowBlur || 10}px</label>
                        <input
                          type="range"
                          value={selectedElement.shadowBlur || 10}
                          onChange={(e) => updateElement('shadowBlur', parseInt(e.target.value))}
                          className="w-full"
                          min={0}
                          max={50}
                        />
                      </div>

                      {/* Shadow Offset X */}
                      <div>
                        <label className="text-xs text-secondary mb-1 block">Offset X: {selectedElement.shadowOffsetX || 2}px</label>
                        <input
                          type="range"
                          value={selectedElement.shadowOffsetX || 2}
                          onChange={(e) => updateElement('shadowOffsetX', parseInt(e.target.value))}
                          className="w-full"
                          min={-20}
                          max={20}
                        />
                      </div>

                      {/* Shadow Offset Y */}
                      <div>
                        <label className="text-xs text-secondary mb-1 block">Offset Y: {selectedElement.shadowOffsetY || 2}px</label>
                        <input
                          type="range"
                          value={selectedElement.shadowOffsetY || 2}
                          onChange={(e) => updateElement('shadowOffsetY', parseInt(e.target.value))}
                          className="w-full"
                          min={-20}
                          max={20}
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Layer Info */}
                <div className="border-t border-gray-200 pt-3">
                  <label className="text-xs text-secondary mb-1 block">Layer: {selectedElement.zIndex || 0}</label>
                  <div className="flex gap-2">
                    <button
                      onClick={bringForward}
                      className="flex-1 py-1.5 bg-secondary text-primary text-xs rounded-lg hover:bg-gray-100 flex items-center justify-center gap-1"
                    >
                      <ArrowUpIcon className="w-3 h-3" />
                      Forward
                    </button>
                    <button
                      onClick={sendBackward}
                      className="flex-1 py-1.5 bg-secondary text-primary text-xs rounded-lg hover:bg-gray-100 flex items-center justify-center gap-1"
                    >
                      <ArrowDownIcon className="w-3 h-3" />
                      Backward
                    </button>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-2">
                  <button
                    onClick={duplicateElement}
                    className="flex-1 py-2 bg-secondary text-primary text-sm rounded-lg hover:bg-gray-100 flex items-center justify-center gap-1"
                  >
                    <DocumentDuplicateIcon className="w-4 h-4" />
                    Duplicate
                  </button>
                  <button
                    onClick={deleteElement}
                    className="flex-1 py-2 bg-red-50 text-red-600 text-sm rounded-lg hover:bg-red-100 flex items-center justify-center gap-1"
                  >
                    <TrashIcon className="w-4 h-4" />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* No element selected */}
          {!selectedElement && (
            <div className="p-4">
              <p className="text-sm text-secondary text-center">
                Select an element to edit its properties
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
