import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Brain,
  Sparkles,
  Loader2,
  Code2,
  Database,
  Binary,
  Atom,
  Bug,
  Calculator,
  Users,
  Coffee,
  FileText,
  ClipboardList,
  Zap,
  Github,
  Linkedin,
  Moon,
  Sun,
  CheckCircle2,
  XCircle,
  Lightbulb,
  Target,
  TrendingUp,
  AlertTriangle,
} from "lucide-react";
import { toast } from "sonner";
import { useServerFn } from "@tanstack/react-start";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  generateQuestions,
  evaluateAnswer,
  resumeTips,
  generateQuiz,
  generateHR,
  generateCoding,
} from "@/lib/ai.functions";

const CATEGORIES = [
  { name: "Java", icon: Coffee, desc: "OOP, JVM, Collections, Multithreading" },
  { name: "Python", icon: Code2, desc: "Syntax, Libraries, Data & AI" },
  { name: "SQL", icon: Database, desc: "Queries, Joins, Indexing, Optimization" },
  { name: "Data Structures & Algorithms", icon: Binary, desc: "Arrays, Trees, Graphs, DP" },
  { name: "React", icon: Atom, desc: "Hooks, State, Performance, Patterns" },
  { name: "Manual Testing", icon: Bug, desc: "Test cases, SDLC, Bug lifecycle" },
  { name: "Aptitude", icon: Calculator, desc: "Quant, Logical, Verbal reasoning" },
  { name: "HR Interview", icon: Users, desc: "Behavioral & situational answers" },
];

const DIFFICULTIES = ["Easy", "Medium", "Hard"] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

function Section({
  id,
  eyebrow,
  title,
  subtitle,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="relative py-20 px-4 sm:px-6 lg:px-8 scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="text-center mb-12"
        >
          <Badge variant="outline" className="glass mb-4 px-4 py-1.5 text-primary border-primary/20">
            {eyebrow}
          </Badge>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">
            <span className="gradient-text">{title}</span>
          </h2>
          {subtitle && (
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-base sm:text-lg">
              {subtitle}
            </p>
          )}
        </motion.div>
        {children}
      </div>
    </section>
  );
}

function LoadingBlock({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-10 text-muted-foreground">
      <Loader2 className="h-8 w-8 animate-spin text-primary mb-3" />
      <p className="text-sm">{label}</p>
    </div>
  );
}

export default function InterviewApp() {
  const [dark, setDark] = useState(false);

  const toggleTheme = () => {
    setDark((d) => {
      const next = !d;
      document.documentElement.classList.toggle("dark", next);
      return next;
    });
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden">
      {/* Ambient background orbs */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute top-1/2 -left-40 w-[400px] h-[400px] rounded-full bg-primary-glow/20 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] rounded-full bg-accent/40 blur-3xl" />
      </div>

      {/* Nav */}
      <header className="sticky top-0 z-50 glass border-b">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <button onClick={() => scrollTo("hero")} className="flex items-center gap-2 font-bold">
            <div className="h-9 w-9 rounded-lg gradient-primary flex items-center justify-center shadow-glow">
              <Brain className="h-5 w-5 text-white" />
            </div>
            <span className="hidden sm:inline">PrepAI</span>
          </button>
          <nav className="hidden md:flex items-center gap-1 text-sm">
            {[
              ["Categories", "categories"],
              ["Questions", "generator"],
              ["Evaluate", "evaluate"],
              ["Resume", "resume"],
              ["Quiz", "quiz"],
              ["HR", "hr"],
              ["Coding", "coding"],
            ].map(([label, id]) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className="px-3 py-2 rounded-md hover:bg-accent/60 transition-colors text-muted-foreground hover:text-foreground"
              >
                {label}
              </button>
            ))}
          </nav>
          <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Toggle theme">
            {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>
        </div>
      </header>

      {/* Hero */}
      <section id="hero" className="relative pt-24 pb-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="glass mb-6 px-4 py-1.5 border-primary/30 bg-primary/5 text-primary hover:bg-primary/10">
              <Sparkles className="h-3.5 w-3.5 mr-1.5" />
              Powered by Gemini AI
            </Badge>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05]"
          >
            <span className="gradient-text">AI Interview</span>
            <br />
            <span className="text-foreground">Preparation Assistant</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto"
          >
            Practice technical interviews with AI-generated questions and personalized feedback.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-10 flex flex-wrap justify-center gap-3"
          >
            <Button
              size="lg"
              onClick={() => scrollTo("generator")}
              className="gradient-primary text-white shadow-glow hover:opacity-95 px-8 h-12 text-base"
            >
              <Sparkles className="h-4 w-4 mr-2" />
              Start Practice
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollTo("categories")}
              className="glass h-12 px-8 text-base"
            >
              Explore Categories
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-16 grid grid-cols-3 gap-4 max-w-2xl mx-auto"
          >
            {[
              { v: "8+", l: "Categories" },
              { v: "AI", l: "Powered" },
              { v: "100%", l: "Free" },
            ].map((s) => (
              <div key={s.l} className="glass rounded-xl p-4">
                <div className="text-2xl sm:text-3xl font-bold gradient-text">{s.v}</div>
                <div className="text-xs sm:text-sm text-muted-foreground mt-1">{s.l}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <CategoriesSection onPick={(c) => {
        const el = document.getElementById("generator");
        el?.scrollIntoView({ behavior: "smooth" });
        window.dispatchEvent(new CustomEvent("prepai:pick-category", { detail: c }));
      }} />

      <QuestionGenerator />
      <EvaluateSection />
      <ResumeSection />
      <QuizSection />
      <HRSection />
      <CodingSection />

      {/* Footer */}
      <footer className="border-t glass mt-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg gradient-primary flex items-center justify-center">
              <Brain className="h-4 w-4 text-white" />
            </div>
            <span className="font-semibold">PrepAI</span>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" size="sm" className="glass" asChild>
              <a href="https://github.com" target="_blank" rel="noreferrer">
                <Github className="h-4 w-4 mr-2" />
                GitHub
              </a>
            </Button>
            <Button variant="outline" size="sm" className="glass" asChild>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer">
                <Linkedin className="h-4 w-4 mr-2" />
                LinkedIn
              </a>
            </Button>
          </div>
          <p className="text-xs text-muted-foreground text-center">
            © {new Date().getFullYear()} PrepAI. Built with AI for the next generation of engineers.
          </p>
        </div>
      </footer>
    </div>
  );
}

function CategoriesSection({ onPick }: { onPick: (name: string) => void }) {
  return (
    <Section
      id="categories"
      eyebrow="Categories"
      title="Choose your interview track"
      subtitle="Deep-dive into the skills interviewers actually test — from language fundamentals to system reasoning."
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {CATEGORIES.map((c, i) => (
          <motion.div
            key={c.name}
            custom={i}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            whileHover={{ y: -4 }}
          >
            <Card
              onClick={() => onPick(c.name)}
              className="glass p-6 cursor-pointer h-full transition-all hover:shadow-glow hover:border-primary/40 group"
            >
              <div className="h-12 w-12 rounded-xl gradient-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-glow">
                <c.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold text-lg">{c.name}</h3>
              <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">{c.desc}</p>
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* -------------------- Question Generator -------------------- */
function QuestionGenerator() {
  const fn = useServerFn(generateQuestions);
  const [category, setCategory] = useState<string>("React");
  const [difficulty, setDifficulty] = useState<(typeof DIFFICULTIES)[number]>("Medium");
  const [loading, setLoading] = useState(false);
  const [questions, setQuestions] = useState<string[]>([]);

  // listen for category picks from cards
  if (typeof window !== "undefined") {
    window.addEventListener(
      "prepai:pick-category",
      ((e: CustomEvent) => setCategory(String(e.detail))) as EventListener,
      { once: true },
    );
  }

  const run = async () => {
    setLoading(true);
    setQuestions([]);
    try {
      const res = await fn({ data: { category, difficulty } });
      setQuestions(res.questions);
    } catch (e) {
      console.error(e);
      toast.error("Failed to generate questions");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Section
      id="generator"
      eyebrow="AI Generator"
      title="Generate interview questions"
      subtitle="Pick a topic and difficulty. We'll craft ten realistic questions instantly."
    >
      <Card className="glass-strong p-6 sm:p-8">
        <div className="grid gap-4 sm:grid-cols-[1fr_1fr_auto]">
          <div>
            <label className="text-xs font-medium text-muted-foreground mb-1.5 block">CATEGORY</label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="glass h-11">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {CATEGORIES.map((c) => (
                  <SelectItem key={c.name} value={c.name}>
                    {c.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground mb-1.5 block">DIFFICULTY</label>
            <Select value={difficulty} onValueChange={(v) => setDifficulty(v as typeof difficulty)}>
              <SelectTrigger className="glass h-11">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {DIFFICULTIES.map((d) => (
                  <SelectItem key={d} value={d}>
                    {d}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-end">
            <Button
              onClick={run}
              disabled={loading}
              className="gradient-primary text-white h-11 w-full sm:w-auto px-6 shadow-glow"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Zap className="h-4 w-4 mr-2" />}
              Generate Questions
            </Button>
          </div>
        </div>

        {loading && <LoadingBlock label="Crafting your questions..." />}

        <AnimatePresence>
          {questions.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-8 grid gap-3"
            >
              {questions.map((q, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="glass rounded-xl p-4 flex gap-4 hover:border-primary/40 transition-colors"
                >
                  <div className="h-8 w-8 shrink-0 rounded-lg gradient-primary text-white text-sm font-bold flex items-center justify-center">
                    {i + 1}
                  </div>
                  <p className="text-sm sm:text-base leading-relaxed pt-1">{q}</p>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
    </Section>
  );
}

/* -------------------- Evaluate Answer -------------------- */
function EvaluateSection() {
  const fn = useServerFn(evaluateAnswer);
  const [q, setQ] = useState("");
  const [a, setA] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Awaited<ReturnType<typeof evaluateAnswer>> | null>(null);

  const run = async () => {
    if (!q.trim() || !a.trim()) {
      toast.error("Enter a question and your answer");
      return;
    }
    setLoading(true);
    setResult(null);
    try {
      const res = await fn({ data: { question: q, answer: a } });
      setResult(res);
    } catch (e) {
      console.error(e);
      toast.error("Evaluation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Section
      id="evaluate"
      eyebrow="Feedback"
      title="Evaluate your answer"
      subtitle="Paste any question and your response. Get a score, strengths, gaps, and a model answer."
    >
      <Card className="glass-strong p-6 sm:p-8 space-y-4">
        <div>
          <label className="text-xs font-medium text-muted-foreground mb-1.5 block">QUESTION</label>
          <Input
            className="glass h-11"
            placeholder="e.g. Explain the virtual DOM"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
        <div>
          <label className="text-xs font-medium text-muted-foreground mb-1.5 block">YOUR ANSWER</label>
          <Textarea
            className="glass min-h-32"
            placeholder="Type your answer here..."
            value={a}
            onChange={(e) => setA(e.target.value)}
          />
        </div>
        <Button
          onClick={run}
          disabled={loading}
          className="gradient-primary text-white shadow-glow h-11 px-6"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Sparkles className="h-4 w-4 mr-2" />}
          Evaluate Answer
        </Button>

        {loading && <LoadingBlock label="Analyzing your answer..." />}

        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 space-y-4"
            >
              {/* Score */}
              <div className="glass rounded-xl p-6 flex items-center gap-6">
                <div className="relative h-24 w-24 shrink-0">
                  <svg viewBox="0 0 100 100" className="rotate-[-90deg]">
                    <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" strokeOpacity="0.15" strokeWidth="8" />
                    <motion.circle
                      cx="50" cy="50" r="42" fill="none" strokeWidth="8"
                      stroke="url(#grad)" strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: result.score / 10 }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      style={{ pathLength: result.score / 10 }}
                    />
                    <defs>
                      <linearGradient id="grad" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="oklch(0.55 0.19 255)" />
                        <stop offset="100%" stopColor="oklch(0.75 0.15 210)" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-2xl font-bold gradient-text">{result.score}/10</span>
                  </div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Overall Score</div>
                  <div className="text-xl font-semibold">
                    {result.score >= 8 ? "Excellent" : result.score >= 5 ? "Good — room to grow" : "Needs work"}
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <FeedbackCard icon={CheckCircle2} title="Strengths" items={result.strengths} tone="success" />
                <FeedbackCard icon={XCircle} title="Weaknesses" items={result.weaknesses} tone="danger" />
              </div>

              <div className="glass rounded-xl p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Target className="h-5 w-5 text-primary" />
                  <h4 className="font-semibold">Better Answer</h4>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">{result.betterAnswer}</p>
              </div>

              <FeedbackCard icon={Lightbulb} title="Interview Tips" items={result.tips} tone="info" />
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
    </Section>
  );
}

function FeedbackCard({
  icon: Icon,
  title,
  items,
  tone,
}: {
  icon: typeof CheckCircle2;
  title: string;
  items: string[];
  tone: "success" | "danger" | "info";
}) {
  const toneMap = {
    success: "text-emerald-500",
    danger: "text-rose-500",
    info: "text-primary",
  };
  return (
    <div className="glass rounded-xl p-6">
      <div className="flex items-center gap-2 mb-3">
        <Icon className={`h-5 w-5 ${toneMap[tone]}`} />
        <h4 className="font-semibold">{title}</h4>
      </div>
      <ul className="space-y-2">
        {items.map((it, i) => (
          <li key={i} className="text-sm flex gap-2 leading-relaxed">
            <span className={`mt-1.5 h-1.5 w-1.5 rounded-full shrink-0 ${toneMap[tone]} bg-current`} />
            <span className="text-muted-foreground">{it}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* -------------------- Resume -------------------- */
function ResumeSection() {
  const fn = useServerFn(resumeTips);
  const [role, setRole] = useState("");
  const [loading, setLoading] = useState(false);
  const [res, setRes] = useState<Awaited<ReturnType<typeof resumeTips>> | null>(null);

  const run = async () => {
    if (!role.trim()) return toast.error("Enter a job role");
    setLoading(true);
    setRes(null);
    try {
      const r = await fn({ data: { jobRole: role } });
      setRes(r);
    } catch (e) {
      console.error(e);
      toast.error("Failed to generate tips");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Section
      id="resume"
      eyebrow="Resume"
      title="ATS-friendly resume tips"
      subtitle="Enter your target role. Get skills to add, improvements, and ATS optimizations."
    >
      <Card className="glass-strong p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row gap-3">
          <Input
            className="glass h-11 flex-1"
            placeholder="e.g. Frontend Engineer, Data Analyst..."
            value={role}
            onChange={(e) => setRole(e.target.value)}
          />
          <Button onClick={run} disabled={loading} className="gradient-primary text-white h-11 px-6 shadow-glow">
            {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <FileText className="h-4 w-4 mr-2" />}
            Get Tips
          </Button>
        </div>

        {loading && <LoadingBlock label="Analyzing your role..." />}

        <AnimatePresence>
          {res && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 grid md:grid-cols-2 gap-4"
            >
              <FeedbackCard icon={TrendingUp} title="Skills to Add" items={res.skillsToAdd} tone="info" />
              <FeedbackCard icon={CheckCircle2} title="Improvements" items={res.improvements} tone="success" />
              <FeedbackCard icon={AlertTriangle} title="Common Mistakes" items={res.commonMistakes} tone="danger" />
              <FeedbackCard icon={Target} title="ATS Optimization" items={res.atsTips} tone="info" />
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
    </Section>
  );
}

/* -------------------- Quiz -------------------- */
type QuizItem = {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

function QuizSection() {
  const fn = useServerFn(generateQuiz);
  const [category, setCategory] = useState("React");
  const [difficulty, setDifficulty] = useState<(typeof DIFFICULTIES)[number]>("Easy");
  const [loading, setLoading] = useState(false);
  const [quiz, setQuiz] = useState<QuizItem[]>([]);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const run = async () => {
    setLoading(true);
    setQuiz([]);
    setAnswers({});
    setSubmitted(false);
    try {
      const r = await fn({ data: { category, difficulty } });
      setQuiz(r.quiz);
    } catch (e) {
      console.error(e);
      toast.error("Failed to generate quiz");
    } finally {
      setLoading(false);
    }
  };

  const score = quiz.reduce((s, q, i) => (answers[i] === q.correctIndex ? s + 1 : s), 0);

  return (
    <Section
      id="quiz"
      eyebrow="Quiz"
      title="Technical MCQ challenge"
      subtitle="Ten multiple-choice questions. Get an instant score with explanations."
    >
      <Card className="glass-strong p-6 sm:p-8">
        <div className="grid gap-4 sm:grid-cols-[1fr_1fr_auto]">
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger className="glass h-11"><SelectValue /></SelectTrigger>
            <SelectContent>
              {CATEGORIES.map((c) => <SelectItem key={c.name} value={c.name}>{c.name}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={difficulty} onValueChange={(v) => setDifficulty(v as typeof difficulty)}>
            <SelectTrigger className="glass h-11"><SelectValue /></SelectTrigger>
            <SelectContent>
              {DIFFICULTIES.map((d) => <SelectItem key={d} value={d}>{d}</SelectItem>)}
            </SelectContent>
          </Select>
          <Button onClick={run} disabled={loading} className="gradient-primary text-white h-11 px-6 shadow-glow">
            {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <ClipboardList className="h-4 w-4 mr-2" />}
            Generate Quiz
          </Button>
        </div>

        {loading && <LoadingBlock label="Building your quiz..." />}

        {quiz.length > 0 && (
          <div className="mt-8 space-y-4">
            {quiz.map((item, i) => {
              const selected = answers[i];
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className="glass rounded-xl p-5"
                >
                  <div className="flex gap-3 mb-3">
                    <div className="h-7 w-7 shrink-0 rounded-md gradient-primary text-white text-xs font-bold flex items-center justify-center">
                      {i + 1}
                    </div>
                    <p className="font-medium">{item.question}</p>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {item.options.map((opt, oi) => {
                      const isSel = selected === oi;
                      const isCorrect = submitted && oi === item.correctIndex;
                      const isWrong = submitted && isSel && oi !== item.correctIndex;
                      return (
                        <button
                          key={oi}
                          disabled={submitted}
                          onClick={() => setAnswers((a) => ({ ...a, [i]: oi }))}
                          className={`text-left rounded-lg border p-3 text-sm transition-all ${
                            isCorrect
                              ? "border-emerald-500 bg-emerald-500/10"
                              : isWrong
                              ? "border-rose-500 bg-rose-500/10"
                              : isSel
                              ? "border-primary bg-primary/10"
                              : "border-border hover:border-primary/40 hover:bg-accent/40"
                          }`}
                        >
                          <span className="font-mono text-xs text-muted-foreground mr-2">
                            {String.fromCharCode(65 + oi)}.
                          </span>
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {submitted && (
                    <div className="mt-3 text-xs text-muted-foreground bg-accent/40 rounded-md p-3">
                      <span className="font-medium text-foreground">Explanation: </span>
                      {item.explanation}
                    </div>
                  )}
                </motion.div>
              );
            })}

            {!submitted ? (
              <Button
                onClick={() => setSubmitted(true)}
                disabled={Object.keys(answers).length < quiz.length}
                className="gradient-primary text-white h-11 px-6 shadow-glow w-full sm:w-auto"
              >
                Submit Quiz
              </Button>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass rounded-xl p-6 text-center"
              >
                <div className="text-sm text-muted-foreground">Your Score</div>
                <div className="text-5xl font-bold gradient-text mt-2">
                  {score}/{quiz.length}
                </div>
                <Button
                  variant="outline"
                  className="glass mt-4"
                  onClick={() => { setSubmitted(false); setAnswers({}); }}
                >
                  Retry
                </Button>
              </motion.div>
            )}
          </div>
        )}
      </Card>
    </Section>
  );
}

/* -------------------- HR -------------------- */
function HRSection() {
  const fn = useServerFn(generateHR);
  const [loading, setLoading] = useState(false);
  const [items, setItems] = useState<Array<{ question: string; sampleAnswer: string }>>([]);

  const run = async () => {
    setLoading(true);
    setItems([]);
    try {
      const r = await fn();
      setItems(r.items);
    } catch (e) {
      console.error(e);
      toast.error("Failed to load HR questions");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Section
      id="hr"
      eyebrow="HR Round"
      title="Common HR interview questions"
      subtitle="Behavioral and situational questions with strong sample answers."
    >
      <Card className="glass-strong p-6 sm:p-8">
        <Button onClick={run} disabled={loading} className="gradient-primary text-white h-11 px-6 shadow-glow">
          {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Users className="h-4 w-4 mr-2" />}
          Generate HR Questions
        </Button>

        {loading && <LoadingBlock label="Preparing HR set..." />}

        {items.length > 0 && (
          <div className="mt-6 grid gap-3">
            {items.map((it, i) => (
              <motion.details
                key={i}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                className="glass rounded-xl p-5 group"
              >
                <summary className="cursor-pointer font-medium flex items-start gap-3 list-none">
                  <div className="h-7 w-7 shrink-0 rounded-md gradient-primary text-white text-xs font-bold flex items-center justify-center">
                    {i + 1}
                  </div>
                  <span className="flex-1">{it.question}</span>
                </summary>
                <p className="text-sm text-muted-foreground mt-3 leading-relaxed pl-10">
                  {it.sampleAnswer}
                </p>
              </motion.details>
            ))}
          </div>
        )}
      </Card>
    </Section>
  );
}

/* -------------------- Coding -------------------- */
function CodingSection() {
  const fn = useServerFn(generateCoding);
  const [difficulty, setDifficulty] = useState<(typeof DIFFICULTIES)[number]>("Easy");
  const [loading, setLoading] = useState(false);
  const [items, setItems] = useState<
    Array<{ title: string; problem: string; example: string; expectedOutput: string; hints: string[] }>
  >([]);

  const run = async () => {
    setLoading(true);
    setItems([]);
    try {
      const r = await fn({ data: { difficulty } });
      setItems(r.items);
    } catch (e) {
      console.error(e);
      toast.error("Failed to generate coding problems");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Section
      id="coding"
      eyebrow="Coding"
      title="Coding practice problems"
      subtitle="Beginner-friendly problems with examples, expected output, and hints."
    >
      <Card className="glass-strong p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row gap-3">
          <Select value={difficulty} onValueChange={(v) => setDifficulty(v as typeof difficulty)}>
            <SelectTrigger className="glass h-11 sm:w-48"><SelectValue /></SelectTrigger>
            <SelectContent>
              {DIFFICULTIES.map((d) => <SelectItem key={d} value={d}>{d}</SelectItem>)}
            </SelectContent>
          </Select>
          <Button onClick={run} disabled={loading} className="gradient-primary text-white h-11 px-6 shadow-glow">
            {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Code2 className="h-4 w-4 mr-2" />}
            Generate Problems
          </Button>
        </div>

        {loading && <LoadingBlock label="Cooking up problems..." />}

        {items.length > 0 && (
          <div className="mt-6 grid md:grid-cols-2 gap-4">
            {items.map((it, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="glass rounded-xl p-5"
              >
                <div className="flex items-center gap-2 mb-2">
                  <Badge className="gradient-primary text-white border-0">#{i + 1}</Badge>
                  <h4 className="font-semibold">{it.title}</h4>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{it.problem}</p>
                <div className="mt-3 space-y-2 text-xs">
                  <div className="rounded-md bg-accent/40 p-2 font-mono">
                    <span className="text-primary font-semibold">Example: </span>
                    {it.example}
                  </div>
                  <div className="rounded-md bg-accent/40 p-2 font-mono">
                    <span className="text-primary font-semibold">Expected: </span>
                    {it.expectedOutput}
                  </div>
                </div>
                {it.hints?.length > 0 && (
                  <details className="mt-3">
                    <summary className="text-xs cursor-pointer text-primary font-medium">
                      Show hints
                    </summary>
                    <ul className="mt-2 space-y-1">
                      {it.hints.map((h, hi) => (
                        <li key={hi} className="text-xs text-muted-foreground flex gap-2">
                          <Lightbulb className="h-3 w-3 mt-0.5 shrink-0 text-primary" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </details>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </Card>
    </Section>
  );
}
