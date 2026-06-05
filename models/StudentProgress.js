import mongoose from "mongoose";

const StudentProgressSchema = new mongoose.Schema({
  userId: { type: String, required: true, unique: true },
  testHistory: [{
    score: Number,
    total: Number,
    percentage: Number,
    difficulty: { type: String, default: "General" },
    createdAt: { type: Date, default: Date.now }
  }],
  testsTaken: { type: Number, default: 0 },
  bestScore: { type: Number, default: 0 },
  averageScore: { type: Number, default: 0 },
}, { timestamps: true });

export default mongoose.models.StudentProgress || mongoose.model("StudentProgress", StudentProgressSchema);