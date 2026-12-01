
"use client";

import { useState } from "react";
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  ShieldCheck,
  Target,
} from "lucide-react";

const questions = [
  {
    question:
      "An employee enters a restricted office using their access card. An unknown person follows closely behind without scanning their own card. What type of security threat is this?",
    options: [
      "Shoulder Surfing",
      "Tailgating",
      "Phishing",
      "Vishing",
    ],
    answer: 1,
    explanation:
      "Tailgating occurs when an unauthorized person follows an authorized person into a restricted area without using their own credentials.",
  },
  {
    question:
      "While entering their workstation password, an employee notices someone standing behind them and watching their keyboard. What should the employee do?",
    options: [
      "Ignore the person",
      "Share the password with them",
      "Shield the keyboard and report suspicious behavior",
      "Leave the workstation unlocked",
    ],
    answer: 2,
    explanation:
      "This is shoulder surfing. Protecting the keyboard and reporting suspicious observation helps prevent credential exposure.",
  },
  {
    question:
      "A visitor claims they have an urgent meeting with the IT department but cannot provide an appointment or visitor badge. What is the best response?",
    options: [
      "Allow them to enter",
      "Escort them into the server room",
      "Verify their identity and appointment through authorized staff",
      "Give them an employee access card",
    ],
    answer: 2,
    explanation:
      "Visitors must follow the organization's verification and access-control procedures. Urgency is not a reason to bypass security.",
  },
  {
    question:
      "An employee discovers that their access card is missing. What should they do first?",
    options: [
      "Wait until the next working day",
      "Report it immediately so the card can be deactivated",
      "Borrow another employee's card",
      "Ignore the incident",
    ],
    answer: 1,
    explanation:
      "A missing access card may be misused. Immediate reporting allows the security team to deactivate it and investigate.",
  },
];

export default function WorkplaceQuiz() {
  const [answers, setAnswers] = useState<number[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const answeredCount = answers.filter(
    (answer) => answer !== undefined
  ).length;

  const score = questions.reduce(
    (total, question, index) =>
      total + (answers[index] === question.answer ? 1 : 0),
    0
  );

  const handleSubmit = () => {
    if (answeredCount !== questions.length) return;
    setSubmitted(true);
  };

  const handleRetake = () => {
    setAnswers([]);
    setSubmitted(false);
  };

  return (
    <section className="w-full rounded-2xl border border-amber-500/25 bg-[#171717] p-5 md:p-8">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-3 flex items-center gap-2">
            <ShieldCheck size={18} className="text-amber-400" />
            <span className="text-[12px] font-bold uppercase tracking-[0.2em] text-amber-400">
              Module 07 Assessment
            </span>
          </div>

          <h2 className="text-[24px] font-bold leading-tight text-white md:text-[30px]">
            Workplace Security Challenge
          </h2>

          <p className="mt-2 text-[14px] leading-6 text-gray-400">
            Evaluate your knowledge through four real-world workplace
            security scenarios.
          </p>
        </div>

        <div className="flex h-16 min-w-20 items-center justify-center gap-2 rounded-xl border border-amber-500/20 bg-amber-500/5 px-4">
          <Target size={19} className="text-amber-400" />
          <span className="text-[20px] font-bold text-white">
            04
          </span>
          <span className="text-[12px] text-gray-400">
            Questions
          </span>
        </div>
      </div>

      {/* Progress */}
      <div className="mb-8 rounded-xl border border-white/10 bg-[#202020] p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-[13px] font-medium text-gray-300">
            Assessment Progress
          </span>

          <span className="text-[14px] font-bold text-amber-400">
            {answeredCount} / 4
          </span>
        </div>

        <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-amber-400 transition-all duration-300"
            style={{ width: `${(answeredCount / 4) * 100}%` }}
          />
        </div>
      </div>

      {/* Questions */}
      <div className="space-y-6">
        {questions.map((question, index) => (
          <div
            key={index}
            className="rounded-xl border border-white/10 bg-[#1d1d1d] p-5 md:p-6"
          >
            <div className="mb-5 flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-amber-500/30 bg-amber-500/10 text-[13px] font-bold text-amber-400">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="min-w-0">
                <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.15em] text-amber-400">
                  Question {index + 1}
                </p>

                <h3 className="text-[16px] font-semibold leading-7 text-white md:text-[18px]">
                  {question.question}
                </h3>
              </div>
            </div>

            <div className="space-y-3">
              {question.options.map((option, optionIndex) => {
                const selected = answers[index] === optionIndex;
                const correct = question.answer === optionIndex;

                let style =
                  "border-white/10 bg-[#242424] text-gray-300 hover:border-amber-500/50 hover:bg-amber-500/5";

                if (!submitted && selected) {
                  style =
                    "border-amber-400 bg-amber-400/10 text-amber-300";
                }

                if (submitted && correct) {
                  style =
                    "border-green-500/50 bg-green-500/10 text-green-300";
                } else if (submitted && selected && !correct) {
                  style =
                    "border-red-500/50 bg-red-500/10 text-red-300";
                }

                return (
                  <button
                    key={optionIndex}
                    type="button"
                    disabled={submitted}
                    onClick={() => {
                      setAnswers((previous) => {
                        const updated = [...previous];
                        updated[index] = optionIndex;
                        return updated;
                      });
                    }}
                    className={`flex min-h-[58px] w-full items-center gap-4 rounded-xl border px-4 py-4 text-left transition-all duration-200 md:px-5 ${style}`}
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-current/30 text-[13px] font-bold">
                      {String.fromCharCode(65 + optionIndex)}
                    </span>

                    <span className="flex-1 text-[14px] font-medium leading-6 md:text-[15px]">
                      {option}
                    </span>

                    {submitted && correct && (
                      <CheckCircle2
                        size={20}
                        className="shrink-0 text-green-400"
                      />
                    )}

                    {submitted && selected && !correct && (
                      <XCircle
                        size={20}
                        className="shrink-0 text-red-400"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Explanation */}
            {submitted && (
              <div className="mt-5 rounded-xl border border-white/10 bg-[#252525] p-4">
                <div className="mb-2 flex items-center gap-2">
                  {answers[index] === question.answer ? (
                    <CheckCircle2 size={17} className="text-green-400" />
                  ) : (
                    <XCircle size={17} className="text-red-400" />
                  )}

                  <span
                    className={`text-[13px] font-bold ${
                      answers[index] === question.answer
                        ? "text-green-400"
                        : "text-red-400"
                    }`}
                  >
                    {answers[index] === question.answer
                      ? "Correct Answer"
                      : "Incorrect Answer"}
                  </span>
                </div>

                <p className="text-[14px] leading-7 text-gray-300">
                  {question.explanation}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Submit / Result */}
      {!submitted ? (
        <div className="mt-8">
          <button
            type="button"
            onClick={handleSubmit}
            disabled={answeredCount !== questions.length}
            className="flex min-h-[54px] w-full items-center justify-center rounded-xl bg-amber-400 px-6 py-4 text-[15px] font-bold text-black transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Submit Assessment
          </button>

          {answeredCount !== questions.length && (
            <p className="mt-3 text-center text-[12px] text-gray-500">
              Answer all four questions to submit your assessment.
            </p>
          )}
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-amber-500/25 bg-amber-500/5 p-6 text-center md:p-8">
          <ShieldCheck
            size={34}
            className="mx-auto text-amber-400"
          />

          <p className="mt-4 text-[12px] font-bold uppercase tracking-[0.2em] text-amber-400">
            Assessment Completed
          </p>

          <p className="mt-3 text-[42px] font-bold text-white">
            {score} / 4
          </p>

          <p className="mt-2 text-[15px] text-gray-400">
            Your final score: {Math.round((score / 4) * 100)}%
          </p>

          <button
            type="button"
            onClick={handleRetake}
            className="mt-6 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-amber-400/40 px-6 py-3 text-[14px] font-bold text-amber-400 transition hover:bg-amber-400/10"
          >
            <RotateCcw size={16} />
            Retake Assessment
          </button>
        </div>
      )}
    </section>
  );
}
