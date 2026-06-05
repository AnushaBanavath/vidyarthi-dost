import mongoose from "mongoose";

const TrendSchema = new mongoose.Schema({
  topRoles: [{ role: String, count: Number }],
  skills: [String],
  growthRate: String,
  analysis: String,
  timestamp: Date,
});

export default mongoose.models.Trend ||
  mongoose.model("Trend", TrendSchema);