import { connectDB } from "@/lib/mongodb";
import StudentProgress from "@/models/StudentProgress";
import { NextResponse } from "next/server";

export async function GET(req) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId");

    if (!userId) return NextResponse.json({ error: "User ID required" }, { status: 400 });

    const data = await StudentProgress.findOne({ userId }).lean();
    
    // Return structured data for the dashboard
    return NextResponse.json(data || { 
      testHistory: [], 
      testsTaken: 0, 
      averageScore: 0, 
      bestScore: 0 
    });
  } catch (error) {
    return NextResponse.json({ error: "Fetch error" }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    await connectDB();
    const { userId, score, total, difficulty } = await req.json();
    const percent = Math.round((score / total) * 100);

    const progress = await StudentProgress.findOneAndUpdate(
      { userId },
      { 
        $inc: { testsTaken: 1 },
        $max: { bestScore: percent },
        $push: { testHistory: { score, total, percentage: percent, difficulty, date: new Date() } }
      },
      { 
        upsert: true, 
        returnDocument: 'after' // Fixed the Mongoose warning here
      }
    );

    // Calculate Average
    const totalPercentage = progress.testHistory.reduce((acc, t) => acc + t.percentage, 0);
    progress.averageScore = Math.round(totalPercentage / progress.testHistory.length);
    await progress.save();

    return NextResponse.json(progress);
  } catch (error) {
    return NextResponse.json({ error: "Save error" }, { status: 500 });
  }
}