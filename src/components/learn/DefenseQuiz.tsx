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
      "Which of these links actually belongs to NovaPay, whose real domain is novapay.example?",
    options: [
      "https://novapay.example.account-check.example/login",
      "https://login.novapay.example/account",
      "https://novapay-secure.example/login",
      "https://xn--nvapay-wqf.example/login",
    ],
    answer: 1,
    explanation:
      "Read the registrable domain: the part just before the top-level domain. login.novapay.example is a subdomain of novapay.example. The first link belongs to account-check.example, the third is a combosquat, and the fourth is a punycode homoglyph.",
  },
  {
    question:
      "A login page shows a padlock and a valid HTTPS certificate. What does that prove?",
    options: [
      "The site is owned by a trustworthy company",
      "The site has been checked for phishing by the browser",
      "Only that the connection to that domain is encrypted",
      "The page cannot steal passwords",
    ],
    answer: 2,
    explanation:
      "HTTPS protects data in transit to whichever domain you are on. Attackers can get free certificates for their own lookalike domains, so the padlock says nothing about who runs the site.",
  },
  {
    question:
      "A company publishes DMARC with p=none and spoofed emails using its domain still reach customers. What is the right next step?",
    options: [
      "Review DMARC reports, fix legitimate senders, then move to p=quarantine and p=reject",
      "Delete the SPF record",
      "Switch DMARC off because it is not working",
      "Ask customers to ignore emails from the company",
    ],
    answer: 0,
    explanation:
      "p=none only monitors. Use the aggregate reports to find and authenticate every legitimate sender, then enforce gradually so spoofed messages are quarantined or rejected.",
  },
  {
    question:
      "Which sign-in method resists a fake login page that relays everything to the real site in real time?",
    options: [
      "SMS one-time codes",
      "Authenticator app codes (TOTP)",
      "Push approval without number matching",
      "Passkeys / FIDO2 security keys",
    ],
    answer: 3,
    explanation:
      "Passkeys and FIDO2 keys are bound to the real website's origin. A lookalike domain simply cannot request a valid signature, so there is nothing for the user to type or approve on the fake site.",
  },
  {
    question:
      "Your password manager does not offer to autofill on a page that looks exactly like your bank. What should you conclude?",
    options: [
      "The password manager is broken, so copy the password manually",
      "The bank changed its design",
      "The domain probably does not match the saved one, so stop and check the URL",
      "Autofill is never useful for security",
    ],
    answer: 2,
    explanation:
      "Password managers match credentials to the exact domain. Silence on a familiar-looking page is a strong warning that you are on a lookalike site.",
  },
  {
    question:
      "An employee clicked a link in a simulated phishing email and reported it right away. What response builds the best security culture?",
    options: [
      "Publicly name the employee as a warning to others",
      "Remove their email access for a month",
      "Ignore the report because it was only a simulation",
      "Thank them for reporting quickly and share a short learning tip",
    ],
    answer: 3,
    explanation:
      "Fast reporting is the behaviour you want most. Blame teaches people to hide mistakes, which gives attackers more time.",
  },
  {
    question:
      "Which metric best shows that an awareness program is working over time?",
    options: [
      "Number of training slides produced",
      "Rising report rate and falling time-to-report",
      "Number of employees who were punished",
      "Zero clicks in a single simulation",
    ],
    answer: 1,
    explanation:
      "Clicks will never reach zero. A growing share of people who report suspicious messages, and report them faster, shows the human layer is actively defending the organization.",
  },
  {
    question:
      "Why do security teams describe phishing defense as 'defense in depth'?",
    options: [
      "Because layered controls mean a phish that slips past one layer can still be stopped by another",
      "Because one strong control is enough if it is expensive",
      "Because users should be the only line of defense",
      "Because deeper inboxes hold fewer emails",
    ],
    answer: 0,
    explanation:
      "No single layer is perfect. Filtering, authentication, MFA, browser protections, trained users and fast response each catch what the others miss.",
  },
];

const total = questions.length;

export default function DefenseQuiz() {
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
    <section className="w-full rounded-2xl border border-emerald-500/25 bg-[#171b22] p-5 md:p-8">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-3 flex items-center gap-2">
            <ShieldCheck size={18} className="text-emerald-300" />
            <span className="text-[12px] font-bold uppercase tracking-[0.2em] text-emerald-300">
              Module 10 Assessment
            </span>
          </div>

          <h2 className="text-[24px] font-bold leading-tight text-white md:text-[30px]">
            Phishing Defense Challenge
          </h2>

          <p className="mt-2 text-[14px] leading-6 text-gray-400">
            Eight questions covering lookalike URLs, HTTPS myths, DMARC,
            phishing-resistant MFA and security culture.
          </p>
        </div>

        <div className="flex h-16 min-w-20 items-center justify-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/5 px-4">
          <Target size={19} className="text-emerald-300" />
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
          <span className="text-[14px] font-bold text-emerald-300">
            {answeredCount} / {total}
          </span>
        </div>

        <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-emerald-400 transition-all duration-300"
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
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-[13px] font-bold text-emerald-300">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="min-w-0">
                <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.15em] text-emerald-300">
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
                  "border-white/10 bg-[#20252e] text-gray-300 hover:border-emerald-500/50 hover:bg-emerald-500/5";

                if (!submitted && selected) {
                  style = "border-emerald-400 bg-emerald-400/10 text-emerald-200";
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
            className="flex min-h-[54px] w-full items-center justify-center rounded-xl bg-emerald-400 px-6 py-4 text-[15px] font-bold text-black transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-40"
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
        <div className="mt-8 rounded-2xl border border-emerald-500/25 bg-emerald-500/5 p-6 text-center md:p-8">
          <ShieldCheck size={34} className="mx-auto text-emerald-300" />

          <p className="mt-4 text-[12px] font-bold uppercase tracking-[0.2em] text-emerald-300">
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
              ? "Excellent. RAV would put you in charge of the awareness program."
              : score >= total - 2
              ? "Solid work. Review the explanations above to close the gaps."
              : "Keep practising. Revisit the URL inspection and technical controls sections."}
          </p>

          <button
            type="button"
            onClick={handleRetake}
            className="mt-6 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-emerald-400/40 px-6 py-3 text-[14px] font-bold text-emerald-300 transition hover:bg-emerald-400/10"
          >
            <RotateCcw size={16} />
            Retake Assessment
          </button>
        </div>
      )}
    </section>
  );
}
