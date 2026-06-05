import { NextResponse } from "next/server";
import Groq from "groq-sdk";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(req) {
  try {
    const { history } = await req.json();

    // 1. Format history into a readable string for the AI
    const conversationContext = history
      .map((session) => `Topic: ${session.topic || "General"} - Title: ${session.title}`)
      .join(", ");

    // 2. The System Prompt: Strict instructions for JSON output
    const systemPrompt = `
      You are an expert academic examiner for "Vidyarthi-Dost".
      Based on the user's recent study history: [${conversationContext}], 
      generate 5 high-quality, challenging multiple-choice questions (MCQs).
      
      RULES:
      1. Return ONLY a valid JSON object.
      2. No introductory text or markdown formatting outside the JSON.
      3. Each question must have exactly 4 options.
      4. Ensure the questions are technically accurate to the specific topics mentioned.
    `;

    const completion = await groq.chat.completions.create({
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: "Generate the dynamic assessment now." },
      ],
      model: "llama-3.3-70b-versatile", // Or your preferred Groq model
      response_format: { type: "json_object" }, // Ensures valid JSON
    });

    const responseContent = JSON.parse(completion.choices[0].message.content);

    return NextResponse.json(responseContent);
  } catch (error) {
    console.error("Test Generation Error:", error);
    return NextResponse.json({ error: "Failed to generate test" }, { status: 500 });
  }
}