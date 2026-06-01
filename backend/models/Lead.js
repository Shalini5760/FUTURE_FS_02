import mongoose from "mongoose";

const leadSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Lead name is required"],
      trim: true,
      minlength: [2, "Name must be at least 2 characters"],
      maxlength: [100, "Name cannot exceed 100 characters"],
    },

    email: {
      type: String,
      required: [true, "Lead email is required"],
      lowercase: true,
      trim: true,
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        "Please enter a valid email address",
      ],
    },

    phone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
    },

    company: {
      type: String,
      trim: true,
      default: "",
    },

    status: {
      type: String,
      enum: ["New", "Contacted", "Follow-up", "Converted"],
      default: "New",
    },

    source: {
      type: String,
      enum: [
        "Website",
        "LinkedIn",
        "Facebook",
        "Instagram",
        "Referral",
        "Cold Call",
        "Advertisement",
      ],
      default: "Website",
    },

    notes: {
      type: String,
      maxlength: [1000, "Notes cannot exceed 1000 characters"],
      default: "",
    },

    followUpDate: {
      type: Date,
    },

    converted: {
      type: Boolean,
      default: false,
    },

    convertedAt: {
      type: Date,
    },

    followUpHistory: [
      {
        note: {
          type: String,
          required: true,
        },

        followUpDate: {
          type: Date,
        },

        createdAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

leadSchema.index({ status: 1 });

leadSchema.index({ email: 1 });

leadSchema.index({ createdBy: 1 });

const Lead = mongoose.model("Lead", leadSchema);

export default Lead;