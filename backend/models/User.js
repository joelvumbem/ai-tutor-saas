import mongoose from 'mongoose';
import bcryptjs from 'bcryptjs';
import { USER_PLANS, USAGE_LIMITS } from '../config/constants.js';

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide a name'],
      trim: true
    },
    email: {
      type: String,
      required: [true, 'Please provide an email'],
      unique: true,
      lowercase: true,
      match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please provide a valid email']
    },
    password: {
      type: String,
      required: [true, 'Please provide a password'],
      minlength: 6,
      select: false
    },
    plan: {
      type: String,
      enum: [USER_PLANS.FREE, USER_PLANS.PREMIUM],
      default: USER_PLANS.FREE
    },
    dailyUsageCount: {
      type: Number,
      default: 0
    },
    lastUsageDate: {
      type: Date,
      default: null
    },
    isAdmin: {
      type: Boolean,
      default: false
    },
    createdAt: {
      type: Date,
      default: Date.now
    },
    updatedAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

// Hash password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();

  try {
    const salt = await bcryptjs.genSalt(10);
    this.password = await bcryptjs.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Compare password method
userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcryptjs.compare(enteredPassword, this.password);
};

// Get usage limit based on plan
userSchema.methods.getUsageLimit = function () {
  return USAGE_LIMITS[this.plan] || USAGE_LIMITS[USER_PLANS.FREE];
};

// Check if usage limit is exceeded
userSchema.methods.isUsageLimitExceeded = function () {
  const today = new Date().toDateString();
  const lastUsageToday = this.lastUsageDate?.toDateString() === today;

  if (!lastUsageToday) {
    return false;
  }

  return this.dailyUsageCount >= this.getUsageLimit();
};

// Increment usage count
userSchema.methods.incrementUsageCount = async function () {
  const today = new Date().toDateString();
  const lastUsageToday = this.lastUsageDate?.toDateString() === today;

  if (!lastUsageToday) {
    this.dailyUsageCount = 0;
  }

  this.dailyUsageCount += 1;
  this.lastUsageDate = new Date();
  await this.save();
};

// Reset daily usage (to be called by scheduler or admin)
userSchema.methods.resetDailyUsage = async function () {
  this.dailyUsageCount = 0;
  this.lastUsageDate = null;
  await this.save();
};

// Get remaining usage
userSchema.methods.getRemainingUsage = function () {
  const today = new Date().toDateString();
  const lastUsageToday = this.lastUsageDate?.toDateString() === today;

  if (!lastUsageToday) {
    return this.getUsageLimit();
  }

  return Math.max(0, this.getUsageLimit() - this.dailyUsageCount);
};

export default mongoose.model('User', userSchema);
