import mongoose from 'mongoose';
import { SUBSCRIPTION_STATUS, PAYMENT_METHODS } from '../config/constants.js';

const subscriptionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    status: {
      type: String,
      enum: [SUBSCRIPTION_STATUS.PENDING, SUBSCRIPTION_STATUS.APPROVED, SUBSCRIPTION_STATUS.REJECTED],
      default: SUBSCRIPTION_STATUS.PENDING
    },
    paymentMethod: {
      type: String,
      enum: [PAYMENT_METHODS.MTN],
      default: PAYMENT_METHODS.MTN
    },
    paymentId: {
      type: String,
      required: true,
      unique: true
    },
    phoneNumber: {
      type: String,
      required: true
    },
    amount: {
      type: Number,
      default: 9.99 // Premium subscription cost in USD
    },
    currency: {
      type: String,
      default: 'USD'
    },
    createdAt: {
      type: Date,
      default: Date.now,
      index: true
    },
    approvedAt: {
      type: Date,
      default: null
    },
    rejectedAt: {
      type: Date,
      default: null
    },
    approvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null
    },
    rejectionReason: {
      type: String,
      default: null
    },
    updatedAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

// Index for fast retrieval
subscriptionSchema.index({ userId: 1, createdAt: -1 });
subscriptionSchema.index({ status: 1, createdAt: -1 });

// Approve subscription
subscriptionSchema.methods.approve = async function (adminId) {
  this.status = SUBSCRIPTION_STATUS.APPROVED;
  this.approvedAt = new Date();
  this.approvedBy = adminId;
  await this.save();

  // Update user plan to premium
  const User = mongoose.model('User');
  await User.findByIdAndUpdate(this.userId, { plan: 'premium' });

  return this;
};

// Reject subscription
subscriptionSchema.methods.reject = async function (adminId, reason = null) {
  this.status = SUBSCRIPTION_STATUS.REJECTED;
  this.rejectedAt = new Date();
  this.approvedBy = adminId;
  this.rejectionReason = reason;
  await this.save();
  return this;
};

// Get pending subscriptions
subscriptionSchema.statics.getPendingSubscriptions = function () {
  return this.find({ status: SUBSCRIPTION_STATUS.PENDING })
    .populate('userId', 'name email')
    .sort({ createdAt: -1 })
    .lean();
};

// Get pending count
subscriptionSchema.statics.getPendingCount = function () {
  return this.countDocuments({ status: SUBSCRIPTION_STATUS.PENDING });
};

export default mongoose.model('Subscription', subscriptionSchema);
