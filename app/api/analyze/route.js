export const runtime = "nodejs";
import { NextResponse } from "next/server";
import Groq from "groq-sdk";

// ✅ Using the fork that fixes the DOMMatrix / Canvas error
const pdf = require("pdf-parse-fork");

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(req) {
  try {
    const form = await req.formData();
    const file = form.get("resume");
    const jd = form.get("jobDescription");

    if (!file || !jd) return NextResponse.json({ error: "Missing input" }, { status: 400 });

    const buffer = Buffer.from(await file.arrayBuffer());

    // ✅ Extract text using the stable fork
    const data = await pdf(buffer);
    const resumeText = data.text.replace(/\s+/g, " ").trim();

    if (!resumeText || resumeText.length < 20) {
      throw new Error("Could not read resume text. Is the PDF a scanned image?");
    }

    console.log("--- Text Extracted Successfully ---");

    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: `You are an expert Career Mentor and ATS Optimizer. 
          Your goal is to provide an encouraging yet accurate Skill Match Score.
          RULES:
          1. Use Semantic Matching: If they have 'React', they match 'Frontend'. If they have 'Python', they match 'Data Science'.
          2. Industry Standard: A 7-8% score is only for a completely wrong resume (e.g., a Chef applying for Software). 
          3. For students/interns: If they have the foundation, the score should be between 65-85%.`
        },
        {
          role: "user",
          content: `Analyze this Resume against the Job Description.
          RESUME: ${resumeText}
          JD: ${jd}
          
          Return ONLY JSON:
          {
            "score": number,
            "matchingSkills": [],
            "missingSkills": [],
            "miniProjects": ["Project Title: Description using missing skills"],
            "resumeTips": ["Specific actionable advice"],
            "certifications": ["2 Global Certifications (e.g. AWS, Oracle, Google)"]
          }`
        }
      ],
      model: "llama-3.3-70b-versatile",
      response_format: { type: "json_object" }
    });

    const aiResponse = JSON.parse(chatCompletion.choices[0].message.content);
    return NextResponse.json(aiResponse);

  } catch (error) {
    console.error("Analysis Error:", error.message);
    return NextResponse.json({
      score: 0,
      matchingSkills: ["System Error"],
      missingSkills: [error.message],
      miniProjects: ["Check your Groq API key and PDF format"],
      resumeTips: ["Try converting your resume to a standard PDF via Google Docs/Word"],
      certifications: []
    });
  }
}