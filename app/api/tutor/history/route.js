import { connectDB } from "@/lib/mongodb";
import Chat from "@/models/chat";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

export async function GET(req) {
  try {
    await connectDB();
    const session = await getServerSession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (id && id.length === 24) {
      const chat = await Chat.findById(id);
      return NextResponse.json(chat);
    }

    const chats = await Chat.find({ userEmail: session.user.email })
      .select('title _id updatedAt')
      .sort({ updatedAt: -1 });

    return NextResponse.json(chats || []);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}