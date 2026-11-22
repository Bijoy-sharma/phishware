
"use client";

import { useState } from "react";
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  ChevronRight,
  RotateCcw,
  ShieldCheck,
  Target,
  XCircle,
  Lightbulb,
} from "lucide-react";

type Category =
  | "Fundamentals"
  | "Social Engineering"
  | "Detection"
  | "Response";

type Option = {
  text: string;
  correct: boolean;
};

type Question = {
  id: number;
  category: Category;
  question: string;
  scenario?: string;
  options: Option[];
  explanation: string;
  socTip: string;
};

const questions: Question[] = [
  {
    id: 1,
    category: "Fundamentals",
    question: "What is the main objective of a baiting attack?",
    options: [
      {
        text: "To attract victims with something appealing and persuade them to take an unsafe action.",
        correct: true,
      },
      {
        text: "To physically damage a computer.",
        correct: false,
      },
      {
        text: "To improve an organization's security awareness.",
        correct: false,
      },
      {
        text: "To encrypt files for legitimate backup purposes.",
        correct: false,
      },
    ],
    explanation:
      "Baiting uses an attractive offer, reward, file, or physical object to exploit curiosity, greed, or convenience and encourage unsafe behavior.",
    socTip:
      "When investigating baiting, identify the initial lure and determine what action the victim took after encountering it.",
  },
  {
    id: 2,
    category: "Fundamentals",
    question: "What does the term Quid Pro Quo mean in social engineering?",
    options: [
      {
        text: "An attacker threatens a victim without offering anything.",
        correct: false,
      },
      {
        text: "An attacker promises a service or benefit in exchange for information or an action.",
        correct: true,
      },
      {
        text: "An attacker sends random advertisements.",
        correct: false,
      },
      {
        text: "An attacker physically steals a computer.",
        correct: false,
      },
    ],
    explanation:
      "Quid pro quo means something for something. The attacker offers a service or benefit in exchange for an action that may compromise the victim.",
    socTip:
      "Look for suspicious exchanges involving technical support, account information, access, or unexpected services.",
  },
  {
    id: 3,
    category: "Social Engineering",
    question: "An employee finds a USB drive labelled 'Confidential Salary Report' outside the office. What technique does this scenario most likely represent?",
    scenario:
      "The employee becomes curious and considers connecting the USB drive to a company computer.",
    options: [
      {
        text: "Tailgating",
        correct: false,
      },
      {
        text: "Shoulder surfing",
        correct: false,
      },
      {
        text: "Physical baiting",
        correct: true,
      },
      {
        text: "Business Email Compromise",
        correct: false,
      },
    ],
    explanation:
      "Leaving an attractive or interesting storage device where someone may discover it is a form of physical baiting.",
    socTip:
      "Unknown removable media should be reported and handled under organizational security procedures, not connected to ordinary workstations.",
  },
  {
    id: 4,
    category: "Social Engineering",
    question: "Which situation is the clearest example of a Quid Pro Quo attack?",
    options: [
      {
        text: "An attacker leaves a USB drive in a parking lot.",
        correct: false,
      },
      {
        text: "A fake support representative offers to fix an employee's computer in exchange for their password.",
        correct: true,
      },
      {
        text: "An attacker sends an anonymous threatening message.",
        correct: false,
      },
      {
        text: "An employee receives a routine software update from an approved IT portal.",
        correct: false,
      },
    ],
    explanation:
      "The attacker promises technical assistance in exchange for sensitive information. This is a deceptive service-for-information exchange.",
    socTip:
      "Legitimate support personnel should never request a user's password. Verify support requests through approved internal channels.",
  },
  {
    id: 5,
    category: "Detection",
    question: "A user downloads a free premium application from an unfamiliar website. The installer asks them to disable antivirus protection. What is the strongest warning sign?",
    options: [
      {
        text: "The application has a modern interface.",
        correct: false,
      },
      {
        text: "The website contains product images.",
        correct: false,
      },
      {
        text: "The installer requests that endpoint protection be disabled.",
        correct: true,
      },
      {
        text: "The application has a download button.",
        correct: false,
      },
    ],
    explanation:
      "Unexpected requests to disable antivirus or endpoint protection are significant security warning signs, especially when combined with untrusted downloads.",
    socTip:
      "Investigate the download source, file reputation, endpoint alerts, process execution, and any changes to security settings.",
  },
  {
    id: 6,
    category: "Detection",
    question: "Which evidence would be most useful when investigating a suspected USB baiting incident?",
    scenario:
      "An employee reports connecting an unknown USB device to a workstation.",
    options: [
      {
        text: "The employee's favorite software list.",
        correct: false,
      },
      {
        text: "Available device connection records, endpoint alerts, and relevant process activity.",
        correct: true,
      },
      {
        text: "The workstation's wallpaper.",
        correct: false,
      },
      {
        text: "The number of files in the Downloads folder alone.",
        correct: false,
      },
    ],
    explanation:
      "Device connection records, endpoint telemetry, and process activity can help establish when the device was connected and whether suspicious activity followed.",
    socTip:
      "Correlate USB connection timestamps with file events, process execution, endpoint detections, and network activity.",
  },
  {
    id: 7,
    category: "Response",
    question: "An employee accidentally connects an unknown USB drive to a company workstation. What should happen first?",
    options: [
      {
        text: "Continue working and inspect all files.",
        correct: false,
      },
      {
        text: "Copy the USB contents to another computer.",
        correct: false,
      },
      {
        text: "Stop interacting with the device and immediately report the incident through the approved security channel.",
        correct: true,
      },
      {
        text: "Delete all security logs.",
        correct: false,
      },
    ],
    explanation:
      "The employee should stop interacting with the suspicious device and promptly report the incident. Further containment should follow the organization's incident-response procedures.",
    socTip:
      "Preserve evidence and coordinate containment with the incident-response team. Do not independently investigate by opening suspicious files.",
  },
  {
    id: 8,
    category: "Response",
    question: "During a baiting investigation, why should a SOC analyst preserve relevant logs and evidence?",
    options: [
      {
        text: "To make the investigation take longer.",
        correct: false,
      },
      {
        text: "To establish a timeline, determine the scope, and support incident analysis.",
        correct: true,
      },
      {
        text: "To publish confidential employee information.",
        correct: false,
      },
      {
        text: "To avoid reporting the incident.",
        correct: false,
      },
    ],
    explanation:
      "Preserving relevant evidence helps analysts reconstruct events, identify affected systems, assess impact, and support recovery.",
    socTip:
      "Maintain evidence integrity, document timestamps, and follow organizational evidence-handling and retention policies.",
  },
];

const categories: Category[] = [
  "Fundamentals",
  "Social Engineering",
  "Detection",
  "Response",
];

function shuffleOptions(source: Question[]): Question[] {
  return source.map((question) => {
    const options = [...question.options];

    for (let i = options.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [options[i], options[j]] = [options[j], options[i]];
    }

    return {
      ...question,
      options,
    };
  });
}

export default function BaitingQuiz() {
  // Keep the initial render deterministic for Next.js prerendering.
  const [attemptQuestions, setAttemptQuestions] =
    useState<Question[]>(questions);

  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === attemptQuestions.length;
  const progressPercentage =
    (answeredCount / attemptQuestions.length) * 100;

  const score = attemptQuestions.reduce((total, question) => {
    const selectedIndex = answers[question.id];

    if (
      selectedIndex !== undefined &&
      question.options[selectedIndex]?.correct
    ) {
      return total + 1;
    }

    return total;
  }, 0);

  const scorePercentage = Math.round(
    (score / attemptQuestions.length) * 100
  );

  const getCategoryScore = (category: Category) => {
    const categoryQuestions = attemptQuestions.filter(
      (question) => question.category === category
    );

    const correct = categoryQuestions.filter((question) => {
      const selectedIndex = answers[question.id];

      return (
        selectedIndex !== undefined &&
        question.options[selectedIndex]?.correct
      );
    }).length;

    return {
      correct,
      total: categoryQuestions.length,
      percentage: Math.round(
        (correct / categoryQuestions.length) * 100
      ),
    };
  };

  const getPerformance = () => {
    if (scorePercentage >= 90) {
      return {
        level: "Excellent",
        message:
          "Outstanding work! You demonstrate strong knowledge of baiting attacks and incident response.",
        color: "text-emerald-400",
      };
    }

    if (scorePercentage >= 75) {
      return {
        level: "Good",
        message:
          "Good understanding. Continue strengthening your detection and investigation skills.",
        color: "text-cyan-400",
      };
    }

    if (scorePercentage >= 50) {
      return {
        level: "Fair",
        message:
          "You have a basic understanding, but important detection and response concepts need more attention.",
        color: "text-amber-400",
      };
    }

    return {
      level: "Needs Improvement",
      message:
        "Review the learning material carefully and practice identifying suspicious offers and unsafe actions.",
      color: "text-red-400",
    };
  };

  const handleAnswer = (questionId: number, optionIndex: number) => {
    if (submitted) return;

    setAnswers((previous) => ({
      ...previous,
      [questionId]: optionIndex,
    }));
  };

  const handleSubmit = () => {
    if (!allAnswered) return;
    setSubmitted(true);
  };

  const handleRetake = () => {
    setAttemptQuestions(shuffleOptions(questions));
    setAnswers({});
    setSubmitted(false);
  };

  const performance = getPerformance();

  return (
    <section
      id="module-assessment"
      className="mt-10 rounded-2xl border border-slate-700/80 bg-[#101a2b] p-5 md:p-8"
    >
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-bold tracking-wider text-cyan-400">
            <Target size={15} />
            MODULE 06 ASSESSMENT
          </div>

          <h2 className="text-2xl font-bold text-white">
            Test Your Knowledge
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-400">
            Answer all 8 questions to evaluate your understanding of
            baiting and quid pro quo attacks.
          </p>
        </div>

        <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/10 px-4 py-3 text-center">
          <p className="text-2xl font-bold text-cyan-300">
            {answeredCount}/8
          </p>
          <p className="text-[10px] font-bold tracking-wider text-slate-400">
            ANSWERED
          </p>
        </div>
      </div>

      <div className="mb-8">
        <div className="mb-2 flex justify-between text-xs text-slate-400">
          <span>Assessment Progress</span>
          <span>{Math.round(progressPercentage)}%</span>
        </div>

        <div className="h-2 overflow-hidden rounded-full bg-slate-700">
          <div
            className="h-full rounded-full bg-cyan-400 transition-all duration-300"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      {!submitted ? (
        <>
          <div className="space-y-6">
            {attemptQuestions.map((question, index) => {
              const selectedIndex = answers[question.id];

              return (
                <article
                  key={question.id}
                  className="rounded-xl border border-slate-700/80 bg-[#0b1423] p-5 md:p-6"
                >
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs font-bold tracking-wider text-cyan-400">
                      QUESTION {String(index + 1).padStart(2, "0")} / 08
                    </span>

                    <span className="rounded-full border border-slate-700 bg-slate-800/70 px-3 py-1 text-xs text-slate-300">
                      {question.category}
                    </span>
                  </div>

                  <h3 className="text-base font-semibold leading-7 text-white md:text-lg">
                    {question.question}
                  </h3>

                  {question.scenario && (
                    <div className="mt-4 rounded-lg border border-amber-500/20 bg-amber-500/5 p-4">
                      <p className="text-sm leading-7 text-slate-300">
                        {question.scenario}
                      </p>
                    </div>
                  )}

                  <div className="mt-5 space-y-3">
                    {question.options.map((option, optionIndex) => {
                      const isSelected = selectedIndex === optionIndex;

                      return (
                        <button
                          key={`${question.id}-${optionIndex}`}
                          type="button"
                          onClick={() =>
                            handleAnswer(question.id, optionIndex)
                          }
                          className={`flex w-full items-start gap-3 rounded-xl border p-4 text-left transition ${
                            isSelected
                              ? "border-cyan-400 bg-cyan-500/10"
                              : "border-slate-700 bg-[#101a2b] hover:border-slate-500"
                          }`}
                        >
                          <span
                            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${
                              isSelected
                                ? "border-cyan-400 bg-cyan-400 text-[#07111f]"
                                : "border-slate-600 text-slate-400"
                            }`}
                          >
                            {String.fromCharCode(65 + optionIndex)}
                          </span>

                          <span className="pt-0.5 text-sm leading-6 text-slate-300">
                            {option.text}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-slate-400">
              {allAnswered
                ? "All questions answered. You can submit your assessment."
                : `Please answer ${8 - answeredCount} remaining question(s).`}
            </p>

            <button
              type="button"
              disabled={!allAnswered}
              onClick={handleSubmit}
              className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-[#07111f] transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Submit Assessment
              <ChevronRight size={18} />
            </button>
          </div>
        </>
      ) : (
        <div className="space-y-7">
          <div className="rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-[#102c3c] to-[#101a2b] p-6 md:p-8">
            <div className="flex flex-wrap items-center gap-6">
              <div className="flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-500/10">
                <span className="text-3xl font-bold text-cyan-300">
                  {score}/8
                </span>
                <span className="mt-1 text-[10px] font-bold tracking-wider text-slate-400">
                  YOUR SCORE
                </span>
              </div>

              <div className="min-w-0 flex-1">
                <div className="mb-2 flex items-center gap-2 text-xs font-bold tracking-wider text-cyan-400">
                  <Award size={17} />
                  ASSESSMENT COMPLETED
                </div>

                <h3 className={`text-2xl font-bold ${performance.color}`}>
                  {performance.level}
                </h3>

                <p className="mt-2 text-sm leading-7 text-slate-300">
                  {performance.message}
                </p>

                <p className="mt-3 font-bold text-cyan-300">
                  {scorePercentage}% Accuracy
                </p>
              </div>
            </div>

            <div className="mt-7">
              <div className="mb-2 flex justify-between text-xs text-slate-400">
                <span>Overall Assessment Score</span>
                <span>{scorePercentage}%</span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-slate-700">
                <div
                  className="h-full rounded-full bg-cyan-400 transition-all"
                  style={{ width: `${scorePercentage}%` }}
                />
              </div>
            </div>

            <div className="mt-7">
              <h4 className="mb-4 font-bold text-white">
                Performance by Category
              </h4>

              <div className="grid gap-3 sm:grid-cols-2">
                {categories.map((category) => {
                  const result = getCategoryScore(category);

                  const barColor =
                    result.percentage >= 75
                      ? "bg-emerald-400"
                      : result.percentage >= 50
                        ? "bg-amber-400"
                        : "bg-red-400";

                  return (
                    <div
                      key={category}
                      className="rounded-xl border border-slate-700 bg-[#0b1423]/60 p-4"
                    >
                      <div className="mb-3 flex justify-between gap-2 text-xs">
                        <span className="font-semibold text-slate-200">
                          {category}
                        </span>
                        <span className="text-slate-400">
                          {result.correct}/{result.total}
                        </span>
                      </div>

                      <div className="h-1.5 overflow-hidden rounded-full bg-slate-700">
                        <div
                          className={`h-full rounded-full ${barColor}`}
                          style={{ width: `${result.percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
              <div className="mb-2 flex items-center gap-2 text-sm font-bold text-amber-300">
                <AlertTriangle size={17} />
                INVESTIGATION REVIEW
              </div>

              <p className="text-sm leading-7 text-slate-300">
                Review the explanations and SOC Analyst Tips below.
                Pay particular attention to categories where you scored
                below 75%.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <p className="max-w-md text-xs leading-6 text-slate-400">
                Answer order is shuffled on every retake to encourage
                understanding rather than memorization.
              </p>

              <button
                type="button"
                onClick={handleRetake}
                className="inline-flex items-center gap-2 rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-5 py-3 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-500/20"
              >
                <RotateCcw size={16} />
                Retake Assessment
              </button>
            </div>
          </div>

          <div>
            <h3 className="mb-5 text-xl font-bold text-white">
              Answer Review & SOC Analyst Insights
            </h3>

            <div className="space-y-4">
              {attemptQuestions.map((question, index) => {
                const selectedIndex = answers[question.id];
                const selectedOption = question.options[selectedIndex];
                const isCorrect = selectedOption?.correct;

                return (
                  <article
                    key={question.id}
                    className="rounded-xl border border-slate-700 bg-[#0b1423] p-5"
                  >
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs font-bold text-slate-400">
                        QUESTION {String(index + 1).padStart(2, "0")}
                      </span>

                      <span
                        className={`inline-flex items-center gap-1.5 text-xs font-bold ${
                          isCorrect ? "text-emerald-400" : "text-red-400"
                        }`}
                      >
                        {isCorrect ? (
                          <CheckCircle2 size={15} />
                        ) : (
                          <XCircle size={15} />
                        )}
                        {isCorrect ? "CORRECT" : "INCORRECT"}
                      </span>
                    </div>

                    <h4 className="font-semibold leading-7 text-white">
                      {question.question}
                    </h4>

                    <div className="mt-4 space-y-2 text-sm">
                      <p className="text-slate-400">
                        Your answer:{" "}
                        <span
                          className={
                            isCorrect ? "text-emerald-400" : "text-red-400"
                          }
                        >
                          {selectedOption?.text}
                        </span>
                      </p>

                      {!isCorrect && (
                        <p className="text-slate-400">
                          Correct answer:{" "}
                          <span className="text-emerald-400">
                            {question.options.find((option) => option.correct)?.text}
                          </span>
                        </p>
                      )}
                    </div>

                    <div className="mt-4 rounded-lg bg-slate-800/60 p-4">
                      <p className="mb-2 flex items-center gap-2 text-xs font-bold text-cyan-300">
                        <Lightbulb size={15} />
                        EXPLANATION
                      </p>
                      <p className="text-sm leading-7 text-slate-300">
                        {question.explanation}
                      </p>
                    </div>

                    <div className="mt-3 rounded-lg border border-emerald-500/15 bg-emerald-500/5 p-4">
                      <p className="mb-2 flex items-center gap-2 text-xs font-bold text-emerald-300">
                        <ShieldCheck size={15} />
                        SOC ANALYST TIP
                      </p>
                      <p className="text-sm leading-7 text-slate-300">
                        {question.socTip}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
