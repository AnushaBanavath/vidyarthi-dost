import { connectDB } from "@/lib/mongodb";
import Chat from "@/models/chat";
import { getServerSession } from "next-auth";
import Groq from "groq-sdk";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(req) {
  try {
    await connectDB(); // Wait for Mongoose connection

    const session = await getServerSession();
    if (!session) return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 });

    const { messages, chatId } = await req.json();
    const lastMessage = messages[messages.length - 1].content;

    // AI Generation
    const completion = await groq.chat.completions.create({
      messages: [
        { role: "system", content: "You are Vidyarthi Dost, an academic tutor." },
        ...messages.map(m => ({ role: m.role, content: m.content }))
      ],
      model: "llama-3.3-70b-versatile",
    });
    const aiText = completion.choices[0]?.message?.content || "";

    // Save/Update Chat in MongoDB
    let currentChat;
    if (chatId && chatId.length === 24) {
      currentChat = await Chat.findByIdAndUpdate(chatId, {
        $push: { history: { $each: [{ role: "user", content: lastMessage }, { role: "assistant", content: aiText }] } },
        $set: { updatedAt: new Date() }
      }, { new: true });
    }

    if (!currentChat) {
      currentChat = await Chat.create({
        userEmail: session.user.email,
        title: lastMessage.substring(0, 30),
        history: [{ role: "user", content: lastMessage }, { role: "assistant", content: aiText }]
      });
    }

    return new Response(JSON.stringify({ text: aiText, chatId: currentChat._id }));
  } catch (error) {
    console.error("Tutor Error:", error);
    return new Response(JSON.stringify({ error: "Database timeout. Please refresh." }), { status: 500 });
  }
}