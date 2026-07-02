import { createServerFn } from "@tanstack/react-start";
import { generateText } from "ai";
import { z } from "zod";
import { createLovableAiGatewayProvider } from "./ai-gateway.server";

const MODEL = "google/gemini-3-flash-preview";

function getModel() {
  const key = process.env.LOVABLE_API_KEY;
  if (!key) throw new Error("Missing LOVABLE_API_KEY");
  return createLovableAiGatewayProvider(key)(MODEL);
}

function extractJson(text: string): unknown {
  const cleaned = text.replace(/```json\s*/gi, "").replace(/```/g, "").trim();
  const start = cleaned.search(/[[{]/);
  if (start === -1) throw new Error("No JSON found");
  const slice = cleaned.slice(start);
  // Find matching end
  try {
    return JSON.parse(slice);
  } catch {
    // Try trimming trailing junk
    for (let i = slice.length; i > 0; i--) {
      try {
        return JSON.parse(slice.slice(0, i));
      } catch {}
    }
    throw new Error("Failed to parse JSON");
  }
}

// Generate interview questions
export const generateQuestions = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) =>
    z
      .object({
        category: z.string(),
        difficulty: z.enum(["Easy", "Medium", "Hard"]),
      })
      .parse(d),
  )
  .handler(async ({ data }) => {
    const { text } = await generateText({
      model: getModel(),
      prompt: `Generate exactly 10 realistic ${data.difficulty} level interview questions for the topic "${data.category}". Return ONLY a JSON array of 10 strings, no markdown, no explanations. Example: ["Question 1?", "Question 2?"]`,
    });
    const parsed = extractJson(text) as string[];
    return { questions: parsed };
  });

// Evaluate an answer
export const evaluateAnswer = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) =>
    z.object({ question: z.string(), answer: z.string() }).parse(d),
  )
  .handler(async ({ data }) => {
    const { text } = await generateText({
      model: getModel(),
      prompt: `You are an expert interview coach. Evaluate this answer.

Question: ${data.question}
Candidate's Answer: ${data.answer}

Return ONLY valid JSON (no markdown) matching this shape:
{
  "score": <number 0-10>,
  "strengths": [<3-5 short strings>],
  "weaknesses": [<3-5 short strings>],
  "betterAnswer": "<improved model answer, 3-6 sentences>",
  "tips": [<3-5 short interview tips>]
}`,
    });
    return extractJson(text) as {
      score: number;
      strengths: string[];
      weaknesses: string[];
      betterAnswer: string;
      tips: string[];
    };
  });

// Resume tips
export const resumeTips = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => z.object({ jobRole: z.string() }).parse(d))
  .handler(async ({ data }) => {
    const { text } = await generateText({
      model: getModel(),
      prompt: `Give ATS-friendly resume advice for the job role: "${data.jobRole}".
Return ONLY valid JSON (no markdown):
{
  "skillsToAdd": [<6-10 skills>],
  "improvements": [<5-7 resume improvement suggestions>],
  "commonMistakes": [<5-7 common mistakes>],
  "atsTips": [<5-7 ATS optimization tips>]
}`,
    });
    return extractJson(text) as {
      skillsToAdd: string[];
      improvements: string[];
      commonMistakes: string[];
      atsTips: string[];
    };
  });

// MCQ Quiz
export const generateQuiz = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) =>
    z
      .object({
        category: z.string(),
        difficulty: z.enum(["Easy", "Medium", "Hard"]),
      })
      .parse(d),
  )
  .handler(async ({ data }) => {
    const { text } = await generateText({
      model: getModel(),
      prompt: `Generate exactly 10 multiple choice questions for ${data.category} at ${data.difficulty} difficulty.
Return ONLY valid JSON array (no markdown):
[
  {
    "question": "...",
    "options": ["A option", "B option", "C option", "D option"],
    "correctIndex": 0,
    "explanation": "why this is correct"
  }
]
Exactly 10 items, exactly 4 options each.`,
    });
    return {
      quiz: extractJson(text) as Array<{
        question: string;
        options: string[];
        correctIndex: number;
        explanation: string;
      }>,
    };
  });

// HR questions
export const generateHR = createServerFn({ method: "POST" }).handler(async () => {
  const { text } = await generateText({
    model: getModel(),
    prompt: `Generate 10 common HR interview questions with strong sample answers.
Return ONLY valid JSON (no markdown):
[{ "question": "...", "sampleAnswer": "..." }]`,
  });
  return {
    items: extractJson(text) as Array<{ question: string; sampleAnswer: string }>,
  };
});

// Coding questions
export const generateCoding = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) =>
    z
      .object({
        difficulty: z.enum(["Easy", "Medium", "Hard"]),
      })
      .parse(d),
  )
  .handler(async ({ data }) => {
    const { text } = await generateText({
      model: getModel(),
      prompt: `Generate 5 ${data.difficulty} beginner-friendly coding interview problems.
Return ONLY valid JSON (no markdown):
[{
  "title": "...",
  "problem": "clear problem statement",
  "example": "sample input",
  "expectedOutput": "sample output",
  "hints": [<3 hints>]
}]`,
    });
    return {
      items: extractJson(text) as Array<{
        title: string;
        problem: string;
        example: string;
        expectedOutput: string;
        hints: string[];
      }>,
    };
  });
