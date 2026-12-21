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
      "An email shows spf=pass for the envelope domain n0vapay-support.example, dkim=none and dmarc=fail for the visible From domain novapay.example. What does this most likely mean?",
    options: [
      "The email is safe because SPF passed",
      "The sender's own lookalike domain passed SPF, but it is not aligned with the visible From domain, so the From address is likely spoofed",
      "DKIM is optional, so DMARC results can be ignored",
      "The recipient's mail server is broken",
    ],
    answer: 1,
    explanation:
      "SPF only checks the envelope (Return-Path) domain. DMARC requires that a passing SPF or DKIM result is aligned with the visible From domain. A pass for a different domain plus a DMARC fail is a classic spoofing signal.",
  },
  {
    question:
      "When reading the Received headers of an email, which hop is usually closest to the real origin of the message?",
    options: [
      "The top Received header",
      "The bottom (oldest) Received header",
      "The Subject line",
      "The Reply-To header",
    ],
    answer: 1,
    explanation:
      "Each mail server adds its Received header to the top. Reading from the bottom up follows the message from its origin to your mail gateway. Remember that hops added before your own trusted servers can be forged.",
  },
  {
    question:
      "A user entered their password on a fake login page. You reset the password, but suspicious sign-ins continue. What was most likely missed?",
    options: [
      "Revoking active sessions and refresh tokens",
      "Changing the user's desktop wallpaper",
      "Deleting the user's account permanently",
      "Blocking all external email",
    ],
    answer: 0,
    explanation:
      "Stolen session tokens can remain valid after a password change. Revoke sessions, review MFA methods and check for mailbox rules or app consents the attacker may have added.",
  },
  {
    question:
      "A phishing email was reported by one employee. What is the best next step to establish scope?",
    options: [
      "Close the ticket because only one person reported it",
      "Search all mailboxes for the same sender, subject, URL or attachment hash",
      "Forward the email to everyone as a warning, including the link",
      "Reply to the sender to ask who they are",
    ],
    answer: 1,
    explanation:
      "One report often means many recipients. A message trace or mailbox search using the extracted IOCs shows who else received it, so it can be quarantined everywhere.",
  },
  {
    question:
      "An endpoint alert shows an opened attachment launching a script that contacts an unknown external IP. What containment action fits best?",
    options: [
      "Wait a week to see what happens",
      "Isolate the endpoint from the network while preserving evidence",
      "Ask the user to restart the computer and keep working",
      "Immediately wipe the device before anyone looks at it",
    ],
    answer: 1,
    explanation:
      "Network isolation stops further spread and communication while keeping volatile evidence available. Wiping first destroys the evidence needed to understand scope.",
  },
  {
    question:
      "Which activity belongs to the post-incident (lessons learned) phase?",
    options: [
      "Purging the phishing email from mailboxes",
      "Isolating the infected laptop",
      "Updating detection rules and awareness training based on what was learned",
      "Resetting the compromised password",
    ],
    answer: 2,
    explanation:
      "Post-incident activity improves the organization: tune detections, update playbooks, close control gaps and share lessons through awareness training.",
  },
];

const total = questions.length;

export default function IncidentResponseQuiz() {
  const [answers, setAnswers] = useState<number[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const answeredCount = answers.filter(
    (answer) => answer !== undefined
  ).length;

  const score = questions.reduce(
    (sum, question, index) =>
      sum + (answers[index] === question.answer ? 1 : 0),
    0
  );

  const handleSubmit = () => {
    if (answeredCount !== total) return;
    setSubmitted(true);
  };

  const handleRetake = () => {
    setAnswers([]);
    setSubmitted(false);
  };

  return (
    <section className="w-full rounded-2xl border border-cyan-500/25 bg-[#171b22] p-5 md:p-8">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-3 flex items-center gap-2">
            <ShieldCheck size={18} className="text-cyan-300" />
            <span className="text-[12px] font-bold uppercase tracking-[0.2em] text-cyan-300">
              Module 09 Assessment
            </span>
          </div>

          <h2 className="text-[24px] font-bold leading-tight text-white md:text-[30px]">
            Incident Response Challenge
          </h2>

          <p className="mt-2 text-[14px] leading-6 text-gray-400">
            Six questions covering header analysis, scoping, containment
            and lessons learned.
          </p>
        </div>

        <div className="flex h-16 min-w-20 items-center justify-center gap-2 rounded-xl border border-cyan-500/20 bg-cyan-500/5 px-4">
          <Target size={19} className="text-cyan-300" />
          <span className="text-[20px] font-bold text-white">
            {String(total).padStart(2, "0")}
          </span>
          <span className="text-[12px] text-gray-400">Questions</span>
        </div>
      </div>

      {/* Progress */}
      <div className="mb-8 rounded-xl border border-white/10 bg-[#1d222b] p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-[13px] font-medium text-gray-300">
            Assessment Progress
          </span>
          <span className="text-[14px] font-bold text-cyan-300">
            {answeredCount} / {total}
          </span>
        </div>

        <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-cyan-400 transition-all duration-300"
            style={{ width: `${(answeredCount / total) * 100}%` }}
          />
        </div>
      </div>

      {/* Questions */}
      <div className="space-y-6">
        {questions.map((question, index) => (
          <div
            key={index}
            className="rounded-xl border border-white/10 bg-[#1a1f27] p-5 md:p-6"
          >
            <div className="mb-5 flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/10 text-[13px] font-bold text-cyan-300">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="min-w-0">
                <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.15em] text-cyan-300">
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
                  "border-white/10 bg-[#20252e] text-gray-300 hover:border-cyan-500/50 hover:bg-cyan-500/5";

                if (!submitted && selected) {
                  style = "border-cyan-400 bg-cyan-400/10 text-cyan-200";
                }

                if (submitted && correct) {
                  style = "border-green-500/50 bg-green-500/10 text-green-300";
                } else if (submitted && selected && !correct) {
                  style = "border-red-500/50 bg-red-500/10 text-red-300";
                }

                return (
                  <button
                    key={optionIndex}
                    type="button"
                    disabled={submitted}
                    aria-pressed={selected}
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
                      <CheckCircle2 size={20} className="shrink-0 text-green-400" />
                    )}
                    {submitted && selected && !correct && (
                      <XCircle size={20} className="shrink-0 text-red-400" />
                    )}
                  </button>
                );
              })}
            </div>

            {submitted && (
              <div className="mt-5 rounded-xl border border-white/10 bg-[#222833] p-4">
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
            disabled={answeredCount !== total}
            className="flex min-h-[54px] w-full items-center justify-center rounded-xl bg-cyan-400 px-6 py-4 text-[15px] font-bold text-black transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Submit Assessment
          </button>

          {answeredCount !== total && (
            <p className="mt-3 text-center text-[12px] text-gray-500">
              Answer all {total} questions to submit your assessment.
            </p>
          )}
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-cyan-500/25 bg-cyan-500/5 p-6 text-center md:p-8">
          <ShieldCheck size={34} className="mx-auto text-cyan-300" />

          <p className="mt-4 text-[12px] font-bold uppercase tracking-[0.2em] text-cyan-300">
            Assessment Completed
          </p>

          <p className="mt-3 text-[42px] font-bold text-white">
            {score} / {total}
          </p>

          <p className="mt-2 text-[15px] text-gray-400">
            Your final score: {Math.round((score / total) * 100)}%
          </p>

          <p className="mt-2 text-[13px] text-gray-500">
            {score === total
              ? "Excellent. RAV would trust you on the next on-call shift."
              : score >= total - 2
              ? "Solid work. Review the explanations above to close the gaps."
              : "Keep practising. Revisit the header analysis and containment sections."}
          </p>

          <button
            type="button"
            onClick={handleRetake}
            className="mt-6 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-cyan-400/40 px-6 py-3 text-[14px] font-bold text-cyan-300 transition hover:bg-cyan-400/10"
          >
            <RotateCcw size={16} />
            Retake Assessment
          </button>
        </div>
      )}
    </section>
  );
}
