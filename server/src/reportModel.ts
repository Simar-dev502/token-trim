
import mongoose, { Schema } from "mongoose";

const reportModelSchema = new Schema(
  {
    shareId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    currentMonthlyCost: {
      type: Number,
      required: true,
    },
    optimizedMonthlyCost: {
      type: Number,
      required: true,
    },
    monthlySavings: {
      type: Number,
      required: true,
    },
    annualSavings: {
      type: Number,
      required: true,
    },
    workloads: [
      {
        label: { type: String, required: true },
        currentModel: { type: String, required: true },
        recommendedModel: { type: String, default: "" },
        currentCost: { type: Number, required: true },
        optimizedCost: { type: Number, required: true },
        savings: { type: Number, required: true },
      },
    ],
  },
  { timestamps: true }
);

const Report =
  mongoose.models.Report ||
  mongoose.model("Report", reportModelSchema);

export default Report;

