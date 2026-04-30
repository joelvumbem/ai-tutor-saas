import mongoose from 'mongoose';
import { INPUT_TYPES } from '../config/constants.js';

const querySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    inputType: {
      type: String,
      enum: [INPUT_TYPES.TEXT, INPUT_TYPES.FILE],
      required: true
    },
    inputText: {
      type: String,
      required: function () {
        return this.inputType === INPUT_TYPES.TEXT;
      }
    },
    fileUrl: {
      type: String,
      required: function () {
        return this.inputType === INPUT_TYPES.FILE;
      }
    },
    fileName: {
      type: String,
      required: function () {
        return this.inputType === INPUT_TYPES.FILE;
      }
    },
    fileType: {
      type: String,
      enum: ['pdf', 'doc', 'docx', 'txt']
    },
    response: {
      explanation: String,
      summary: String,
      steps: [String]
    },
    tokenUsage: {
      input: Number,
      output: Number,
      total: Number
    },
    model: {
      type: String,
      default: 'claude-3-sonnet'
    },
    createdAt: {
      type: Date,
      default: Date.now,
      index: true
    },
    updatedAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

// Index for fast retrieval
querySchema.index({ userId: 1, createdAt: -1 });

// Get user's query history
querySchema.statics.getQueryHistory = function (userId, limit = 10) {
  return this.find({ userId })
    .sort({ createdAt: -1 })
    .limit(limit)
    .lean();
};

// Get today's usage count for a user
querySchema.statics.getTodayUsageCount = async function (userId) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const count = await this.countDocuments({
    userId,
    createdAt: { $gte: today }
  });

  return count;
};

export default mongoose.model('Query', querySchema);
