import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    index: true,
  },
  password: {
    type: String,
    required: true,
  },
  businessName: {
    type: String,
    required: true,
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
  selectedTemplate: {
    type: String,
    default: 'classic',
  },
  customTemplate: {
    colors: {
      primary: { type: String, default: '#1f2937' },
      secondary: { type: String, default: '#f9fafb' },
      accent: { type: String, default: '#3b82f6' },
    },
    font: { type: String, default: 'inter' },
    layout: {
      showLogo: { type: Boolean, default: true },
      showQr: { type: Boolean, default: true },
      compactMode: { type: Boolean, default: false },
    },
  },
  // Email verification fields
  isEmailVerified: {
    type: Boolean,
    default: false,
  },
  emailVerificationToken: {
    type: String,
    default: null,
  },
  emailVerificationExpires: {
    type: Date,
    default: null,
  },
  // Password reset fields
  passwordResetToken: {
    type: String,
    default: null,
  },
  passwordResetExpires: {
    type: Date,
    default: null,
  },
  // Account status
  isActive: {
    type: Boolean,
    default: true,
  },
  lastLogin: {
    type: Date,
    default: null,
  },
  businesses: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Business',
  }],
  currentBusiness: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Business',
  },
  createdAt: {
    type: Date,
    default: Date.now,
    index: true,
  },
});

// Compound indexes for common queries
UserSchema.index({ email: 1 });
UserSchema.index({ createdAt: -1 });
UserSchema.index({ isEmailVerified: 1 });

export default mongoose.models.User || mongoose.model('User', UserSchema);
