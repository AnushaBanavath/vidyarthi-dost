import { NextResponse } from "next/server";
import Groq from "groq-sdk";
import { connectDB } from "@/lib/mongodb";
import Chat from "@/models/chat";
import StudentProgress from "@/models/StudentProgress";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function GET(req) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId");
    const topic = searchParams.get("topic") || "General IT Concepts";

    // 1. Difficulty Logic based on progress
    const progress = await StudentProgress.findOne({ userId });
    const testsCount = progress?.testsTaken || 0;
    
    let level = "Easy (Fundamentals)";
    if (testsCount === 1) level = "Medium (Application-based)";
    if (testsCount >= 2) level = "Hard (Advanced conceptual architecture)";

    // 2. Extract context from latest study chat
    const chat = await Chat.findOne({ userEmail: userId }).sort({ updatedAt: -1 });
    const context = chat ? chat.history.slice(-5).map(m => m.content).join("\n") : "Beginner introduction.";

    // 3. AI Generation via Groq
    const completion = await groq.chat.completions.create({
      messages: [
        { 
          role: "system", 
          content: `You are an academic examiner. Generate 5 MCQs for Level: ${level}. 
          Topic: ${topic}. Format: JSON object with "questions" array. 
          Each question needs: "question", "options" (4 strings), "correctAnswer" (exact string matching one option).` 
        },
        { role: "user", content: `Recent Study Context: ${context}` }
      ],
      model: "llama-3.3-70b-versatile",
      response_format: { type: "json_object" },
    });

    return NextResponse.json(JSON.parse(completion.choices[0].message.content));
  } catch (error) {
    console.error("Test Route Error:", error);
    return NextResponse.json({ questions: [] }, { status: 500 });
  }
}