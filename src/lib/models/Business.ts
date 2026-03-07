import mongoose from 'mongoose';

const BusinessSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true,
  },
  name: {
    type: String,
    required: true,
    index: true,
  },
  address: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
    required: true,
  },
  website: {
    type: String,
    default: '',
  },
  logoUrl: {
    type: String,
    default: '',
  },
  vatRate: {
    type: Number,
    default: 0,
  },
  isDefault: {
    type: Boolean,
    default: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
    index: true,
  },
});

// Compound indexes
BusinessSchema.index({ userId: 1, isDefault: -1 });
BusinessSchema.index({ userId: 1, createdAt: -1 });

export default mongoose.models.Business || mongoose.model('Business', BusinessSchema);
