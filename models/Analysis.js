import mongoose from "mongoose";

const AnalysisSchema = new mongoose.Schema({
  userEmail: {
    type: String,
    required: true
  },
  score: String,
  matchingSkills: [String],
  missingSkills: [String],
  githubLanguages: [String],
  recommendedProjects: [
    {
      skill: String,
      project: String
    }
  ],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.models.Analysis ||
  mongoose.model("Analysis", AnalysisSchema);