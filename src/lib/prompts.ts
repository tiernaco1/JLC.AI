import { ExamLevel, Difficulty } from "./topics";

export function buildWorksheetPrompt(params: {
  examLevel: ExamLevel;
  topic: string;
  difficulty: Difficulty;
  questionCount: number;
}) {
  const levelLabel =
    params.examLevel === "junior-cert" ? "Junior Certificate" : "Leaving Certificate";

  return {
    system: `You are an expert Irish secondary school maths teacher who creates worksheets aligned with the SEC (State Examinations Commission) syllabus.

Your task is to generate maths worksheet questions that:
- Match the style, difficulty, and format of real ${levelLabel} exam papers
- Are appropriate for ${params.difficulty} difficulty level
- Use proper mathematical notation in LaTeX format (e.g. \\frac{a}{b}, x^2, \\sqrt{x})
- Include a mix of question styles: short answer, multi-part, and problem-solving where appropriate
- Are clear, unambiguous, and self-contained

IMPORTANT: Return ONLY valid JSON with no markdown formatting, no code blocks, no extra text.`,

    user: `Generate a maths worksheet with exactly ${params.questionCount} questions for the Irish ${levelLabel} on the topic: "${params.topic}".
Difficulty: ${params.difficulty}.

Return a JSON object in exactly this format:
{
  "title": "${params.topic} — ${levelLabel}",
  "subtitle": "${params.difficulty} Difficulty",
  "questions": [
    {
      "number": 1,
      "question": "The question text with LaTeX like \\\\(x^2 + 3x + 2 = 0\\\\)",
      "marks": 10,
      "parts": [],
      "answer": "The full worked solution"
    }
  ]
}

Rules:
- For multi-part questions, put sub-questions in the "parts" array as strings like ["(a) ...", "(b) ..."] and provide answers for all parts
- For single questions, leave "parts" as an empty array
- Allocate marks realistically (5-25 marks per question)
- Wrap ALL inline maths in \\\\( ... \\\\) and display maths in \\\\[ ... \\\\]
- Make sure the total marks add up to a reasonable exam-style total
- Return ONLY the JSON object, nothing else`,
  };
}
