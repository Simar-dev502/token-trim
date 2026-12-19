
import mongoose, { Schema, Model } from "mongoose";
import { LeadInput } from "./leadSchema.js";

const leadSchema = new Schema<LeadInput>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      maxlength: 254,
    },
    company: {
      type: String,
      default: "",
      maxlength: 100,
    },
    message: {
      type: String,
      default: "",
      maxlength: 1000,
    },
  },
  {
    timestamps: true,
  }
);

const Lead: Model<LeadInput> =
  mongoose.models.Lead ||
  mongoose.model<LeadInput>("Lead", leadSchema);

export default Lead;
