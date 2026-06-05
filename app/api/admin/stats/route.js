import { connectDB } from "@/lib/mongodb";
import StudentProgress from "@/models/StudentProgress";
import { NextResponse } from "next/server";
// Import User only if you have the model file created
// import User from "@/models/User"; 

export async function GET() {
  try {
    await connectDB();

    // 1. Get Total Users (Fall back to StudentProgress if User model isn't ready)
    let totalUsers = 0;
    try {
      // If you have a User model, uncomment the next line:
      // totalUsers = await User.countDocuments();
      
      // Fallback: Count unique IDs in progress records
      const uniqueUsers = await StudentProgress.distinct("userId");
      totalUsers = uniqueUsers.length;
    } catch (e) {
      totalUsers = 0;
    }

    // 2. Aggregate Stats
    const stats = await StudentProgress.aggregate([
      {
        $group: {
          _id: null,
          totalTests: { $sum: "$testsTaken" },
          avgPlatformScore: { $avg: "$averageScore" },
        }
      }
    ]);

    const platformStats = stats[0] || { totalTests: 0, avgPlatformScore: 0 };

    // 3. Get Real Recent Activity
    const recentActivity = await StudentProgress.find()
      .sort({ updatedAt: -1 })
      .limit(10)
      .lean();

    return NextResponse.json({
      totalUsers,
      totalTests: platformStats.totalTests || 0,
      avgScore: Math.round(platformStats.avgPlatformScore || 0),
      recentActivity: recentActivity.map(user => ({
        email: user.userId,
        avgAccuracy: user.averageScore || 0,
        lastTopic: user.testHistory?.[user.testHistory.length - 1]?.difficulty || "N/A",
        testsCount: user.testsTaken || 0
      }))
    });
  } catch (error) {
    console.error("Critical Admin API Error:", error);
    return NextResponse.json({ 
      error: "Internal Server Error", 
      recentActivity: [],
      totalUsers: 0,
      totalTests: 0,
      avgScore: 0
    }, { status: 500 });
  }
}