import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
export async function POST(req: NextRequest) {
  try {
    const { review, tone, responseType } = await req.json();
    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: "https://api.deepseek.com/v1" });
    const prompt = `Analyze the following restaurant review and ${responseType === "respond and analyze" ? "provide feedback analysis + " : ""}generate a ${tone.toLowerCase()} response.\n\nReview:\n"${review}"\n\n${responseType === "respond and analyze" ? `Feedback Analysis:\n1. Sentiment (positive/negative/mixed) and intensity (1-5 stars implied)\n2. Key themes: food quality, service, ambiance, value, cleanliness, etc.\n3. Specific praise or complaints mentioned\n4. Emotional cues from the reviewer\n5. Whether the reviewer is likely to return or recommend\n\n` : ""}Response (${tone}):\nGenerate a professional restaurant owner/manager response that:\n- Thanks the reviewer specifically for what they mentioned\n- Addresses any concerns professionally\n- Invites them back or acknowledges their loyalty\n- Keeps it authentic and not overly corporate\n- Is appropriate for public display\n\nFormat: ${responseType === "respond and analyze" ? "Analysis section first, then response." : "Response only."}`;
    const completion = await openai.chat.completions.create({ model: "deepseek-chat", messages: [{ role: "user", content: prompt }], max_tokens: 1200, temperature: 0.7 });
    return NextResponse.json({ output: completion.choices[0]?.message?.content || "No response generated." });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Generation failed" }, { status: 500 });
  }
}
