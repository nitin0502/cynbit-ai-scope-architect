import mongoose from "mongoose";

const milestoneSchema = new mongoose.Schema(
  {
    phase: { type: String, required: true },
    duration: { type: String, required: true },
    deliverables: [{ type: String }],
  },
  { _id: false }
);

const scopeSchema = new mongoose.Schema(
  {
    clientName: { type: String, required: true, trim: true },
    clientEmail: { type: String, required: true, trim: true },
    projectTitle: { type: String, required: true, trim: true },
    rawRequirement: { type: String, required: true },
    complexityTier: {
      type: String,
      enum: ["MVP", "Growth Scale", "Enterprise AI"],
      default: "MVP",
    },
    estimatedWeeks: { type: Number, required: true },
    estimatedBudgetRange: { type: String, required: true },
    recommendedStack: [{ type: String }],
    architectureNotes: { type: String, required: true },
    keyFeatures: [{ type: String }],
    milestones: [milestoneSchema],
  },
  { timestamps: true }
);

export default mongoose.model("Scope", scopeSchema);