import mongoose from "mongoose";

const JobTrendSchema = new mongoose.Schema({
  roles: [
    {
      role: { type: String, required: true },
      count: { type: Number, required: true },
    }
  ],
  topSkills: [String],
  aiSummary: { type: String, required: true },
  scannedAt: { type: Date, default: Date.now },
});

// Check if the model exists before creating it to prevent Next.js compilation errors
const JobTrend = mongoose.models.JobTrend || mongoose.model("JobTrend", JobTrendSchema);

export default JobTrend;