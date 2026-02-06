import { NextRequest, NextResponse } from "next/server";
import { openai } from "@/lib/openai";
import { buildWorksheetPrompt } from "@/lib/prompts";
import { GenerateRequest, Worksheet } from "@/lib/types";

export async function POST(request: NextRequest) {
  try {
    const body: GenerateRequest = await request.json();

    if (!body.examLevel || !body.topic || !body.difficulty || !body.questionCount) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    if (body.questionCount < 1 || body.questionCount > 20) {
      return NextResponse.json(
        { error: "Question count must be between 1 and 20" },
        { status: 400 }
      );
    }

    const prompt = buildWorksheetPrompt({
      examLevel: body.examLevel,
      topic: body.topic,
      difficulty: body.difficulty,
      questionCount: body.questionCount,
    });

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: prompt.system },
        { role: "user", content: prompt.user },
      ],
      temperature: 0.7,
      max_tokens: 4000,
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) {
      return NextResponse.json(
        { error: "No response from AI" },
        { status: 500 }
      );
    }

    // Parse the JSON response — strip markdown code fences if present
    let cleaned = content.trim();
    if (cleaned.startsWith("```")) {
      cleaned = cleaned.replace(/^```(?:json)?\n?/, "").replace(/\n?```$/, "");
    }

    const worksheet: Worksheet = JSON.parse(cleaned);

    return NextResponse.json(worksheet);
  } catch (error) {
    console.error("Generation error:", error);

    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { error: "Failed to parse AI response. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { error: "Failed to generate worksheet. Please try again." },
      { status: 500 }
    );
  }
}
