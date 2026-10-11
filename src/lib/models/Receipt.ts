import mongoose from 'mongoose';

const ReceiptSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true, // Index for user's receipts
  },
  receiptNumber: {
    type: String,
    required: true,
    unique: true,
    index: true, // Index for receipt lookups
  },
  type: {
    type: String,
    enum: ['receipt', 'invoice'],
    default: 'receipt',
    index: true,
  },
  customerName: {
    type: String,
    required: true,
    index: true, // Index for search
  },
  items: [{
    description: {
      type: String,
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
  }],
  subtotal: {
    type: Number,
    required: true,
    min: 0,
  },
  vat: {
    type: Number,
    default: 0,
    min: 0,
  },
  total: {
    type: Number,
    required: true,
    min: 0,
    index: true, // Index for sorting by total
  },
  paymentMethod: {
    type: String,
    default: 'Cash',
  },
  dueDate: {
    type: Date,
    default: null,
  },
  terms: {
    type: String,
    maxlength: 1000,
  },
  status: {
    type: String,
    enum: ['draft', 'paid', 'pending', 'cancelled'],
    default: 'paid',
  },
  notes: {
    type: String,
    maxlength: 500,
  },
  createdAt: {
    type: Date,
    default: Date.now,
    index: true, // Index for date-based queries
  },
});

// Compound indexes for common query patterns
ReceiptSchema.index({ userId: 1, createdAt: -1 }); // User's receipts sorted by date
ReceiptSchema.index({ userId: 1, receiptNumber: 1 }); // User's specific receipt
ReceiptSchema.index({ userId: 1, type: 1, createdAt: -1 });
ReceiptSchema.index({ createdAt: -1 }); // Recent receipts

export default mongoose.models.Receipt || mongoose.model('Receipt', ReceiptSchema);
