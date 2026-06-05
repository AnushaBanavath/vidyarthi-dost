import mongoose from 'mongoose';

const ChatSchema = new mongoose.Schema({
  userEmail: { type: String, required: true },
  title: { type: String, default: "New Conversation" },
  history: [
    {
      role: { type: String, enum: ['user', 'assistant'], required: true },
      content: { type: String, required: true },
      timestamp: { type: Date, default: Date.now }
    }
  ],
  updatedAt: { type: Date, default: Date.now }
});

// Important: Prevents re-compilation error in Next.js development
const Chat = mongoose.models.Chat || mongoose.model('Chat', ChatSchema);
export default Chat;