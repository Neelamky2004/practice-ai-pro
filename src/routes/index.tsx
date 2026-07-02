import { createFileRoute } from "@tanstack/react-router";
import InterviewApp from "@/components/InterviewApp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PrepAI — AI Interview Preparation Assistant" },
      {
        name: "description",
        content:
          "Practice technical interviews with AI-generated questions, personalized feedback, quizzes, coding problems, and ATS resume tips.",
      },
      { property: "og:title", content: "PrepAI — AI Interview Preparation" },
      {
        property: "og:description",
        content:
          "AI-powered interview prep: questions, evaluation, resume tips, quizzes, HR, and coding problems.",
      },
    ],
  }),
  component: InterviewApp,
});
