import mongoose from "mongoose";

const MessageSchema = new mongoose.Schema({
  text: { type: String, required: true },
  role: { type: String, enum: ["user", "model"], required: true },
  topic: { type: String, required: true }, // Crucial for progress tracking
  timestamp: { type: Date, default: Date.now },
});

// This prevents Mongoose from creating the model multiple times during Next.js hot reloads
export default mongoose.models.Message || mongoose.model("Message", MessageSchema);