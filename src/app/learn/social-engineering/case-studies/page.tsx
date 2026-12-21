"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Crosshair,
  Activity,
  Search,
  FileSearch,
  Eye,
  Building2,
  Landmark,
  Globe,
  Target,
  BookOpen,
  ExternalLink,
  CheckCircle2,
  Radar,
  Users,
  ChevronDown,
  Trophy,
  Sparkles,
  Zap,
  Lightbulb,
  RotateCcw,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* DATA                                                                */
/* ------------------------------------------------------------------ */

type Mood = "curious" | "shocked" | "serious" | "proud";

const cases = [
  {
    id: "target",
    number: "MISSION 01",
    year: "2013",
    title: "The Vendor Backdoor",
    name: "Target Corporation",
    subtitle: "Third-Party Compromise & POS Malware",
    category: "Retail Data Breach",
    icon: Building2,
    threat: 4,
    mood: "curious" as Mood,
    hook: "It's the holiday season. Millions of shoppers are swiping their cards. And somewhere in the network, someone who shouldn't be there is quietly watching.",
    tldr: "A trusted vendor's login became the door into a retailer's payment systems.",
    bangla:
      "একটি ভেন্ডরের অ্যাকাউন্ট ব্যবহার করে হ্যাকাররা নেটওয়ার্কে ঢুকে POS সিস্টেম থেকে কার্ডের তথ্য চুরি করে।",
    mentor:
      "Hmm... the attacker didn't break the front door. They borrowed a vendor's key. Let's follow the trail!",
    facts: [
      { value: "40 Million", label: "Payment card accounts" },
      { value: "70 Million", label: "Individuals' personal information" },
      { value: "2013", label: "Incident year" },
    ],
    overview:
      "Target Corporation, a major US retail company, suffered a major data breach during the 2013 holiday shopping season. Attackers accessed Target's network and installed malware on point-of-sale systems to capture payment card information.",
    attack: [
      "Attackers obtained access using credentials associated with a third-party HVAC vendor.",
      "The compromised vendor credentials provided a route into Target's environment.",
      "Attackers moved further into the network.",
      "Malware was installed on point-of-sale systems.",
      "Payment card information and other customer data were collected.",
      "Stolen information was transferred outside the organization.",
    ],
    detectAt: 2,
    detectNote:
      "Vendor accounts reaching unusual internal systems is a strong signal. Network segmentation and lateral-movement monitoring could expose it here.",
    lesson:
      "Third-party access must be treated as a potential security risk. A trusted vendor account should never automatically receive broad access to internal systems.",
    investigation: [
      "Review VPN and remote-access logs associated with vendor accounts.",
      "Identify unusual authentication times and source IP addresses.",
      "Inspect endpoint alerts on point-of-sale systems.",
      "Search for unexpected executable files and suspicious processes.",
      "Review outbound network connections and data transfer patterns.",
      "Correlate endpoint, firewall and authentication events.",
    ],
    controls: [
      "Network segmentation",
      "Vendor access restrictions",
      "Multi-factor authentication",
      "Endpoint detection and response",
      "Continuous network monitoring",
    ],
    quiz: {
      q: "Which control would BEST limit the damage of a compromised vendor account?",
      options: [
        "A longer password policy for customers",
        "Network segmentation and restricted vendor access",
        "Printing receipts in color",
      ],
      answer: 1,
      why: "Segmentation and least-privilege vendor access stop a single stolen account from reaching payment systems.",
    },
    source:
      "https://www.sec.gov/Archives/edgar/data/27419/000002741915000036/tgt-20151031x10xq.htm",
    sourceLabel: "Target SEC filing",
  },
  {
    id: "dnc",
    number: "MISSION 02",
    year: "2016",
    title: "The Fake Security Alert",
    name: "DNC Cyberattack",
    subtitle: "Spear-Phishing & Credential Theft",
    category: "Targeted Phishing",
    icon: Users,
    threat: 5,
    mood: "shocked" as Mood,
    hook: "An email arrives: 'Someone has your password. Change it now.' It looks real. It feels urgent. One click later, the attackers have what they came for.",
    tldr: "A convincing fake account alert tricked people into handing over their credentials.",
    bangla:
      "ভুয়া সিকিউরিটি ইমেইলের মাধ্যমে পাসওয়ার্ড চুরি করে সংগঠনের অ্যাকাউন্টে প্রবেশ করা হয়েছিল।",
    mentor:
      "Whoa, that email looked completely legitimate! This is why we check the sender, the link, and the context.",
    facts: [
      {
        value: "300+",
        label: "Targeted individuals described in the indictment",
      },
      { value: "2016", label: "Incident year" },
      { value: "Credentials", label: "Key initial-access element" },
    ],
    overview:
      "During 2016, attackers targeted individuals associated with the Clinton campaign, the Democratic Congressional Campaign Committee and the Democratic National Committee. Spear-phishing messages were used to steal credentials and gain access to organizational accounts and networks.",
    attack: [
      "Attackers researched their targets and organizational environments.",
      "Targeted phishing messages were crafted to resemble legitimate account-security notifications.",
      "Victims were directed to fraudulent websites.",
      "Some recipients entered their account credentials.",
      "Stolen credentials were used to access organizational systems.",
      "Malware was deployed to monitor activity and maintain access.",
      "Emails and documents were stolen.",
    ],
    detectAt: 2,
    detectNote:
      "Email filtering, link inspection and user reporting can catch the lure before credentials are entered. Unusual sign-ins afterward are the second chance.",
    lesson:
      "A convincing email can bypass human judgment even when an organization has technical security controls. Authentication security and phishing awareness must work together.",
    investigation: [
      "Inspect suspicious email headers and sender domains.",
      "Review identity-provider sign-in history.",
      "Look for unusual login locations and authentication patterns.",
      "Investigate suspicious password-reset events.",
      "Review endpoint telemetry for unauthorized persistence.",
      "Check email access and unusual mailbox activity.",
    ],
    controls: [
      "Phishing-resistant MFA",
      "Email authentication and filtering",
      "Credential protection",
      "Conditional access policies",
      "Security awareness training",
    ],
    quiz: {
      q: "You see a sign-in from a new country right after a user clicked a suspicious link. What's your first move?",
      options: [
        "Ignore it, it's probably a VPN",
        "Correlate the sign-in with the email event and investigate the account",
        "Delete the user's mailbox",
      ],
      answer: 1,
      why: "Correlating the email click with the identity-provider logs establishes scope before any conclusion is drawn.",
    },
    source:
      "https://www.justice.gov/archives/opa/pr/grand-jury-indicts-12-russian-intelligence-officers-hacking-offenses-related-2016-election",
    sourceLabel: "US Department of Justice indictment announcement",
  },
  {
    id: "bangladesh-bank",
    number: "MISSION 03",
    year: "2016",
    title: "The Midnight Transfer",
    name: "Bangladesh Bank Heist",
    subtitle: "SWIFT-Related Financial Cyberattack",
    category: "Financial Cybercrime",
    icon: Landmark,
    threat: 5,
    mood: "serious" as Mood,
    hook: "February 2016. A central bank. Payment instructions flow to the Federal Reserve Bank of New York. Some of them were never meant to be sent.",
    tldr: "Fraudulent payment instructions were sent through the bank's SWIFT-related environment.",
    bangla:
      "ব্যাংকের SWIFT-সংক্রান্ত পরিবেশে ঢুকে ভুয়া পেমেন্ট নির্দেশ পাঠানো হয়; প্রায় ৮১ মিলিয়ন ডলার ফিলিপাইনে চলে যায়।",
    mentor:
      "This one is close to home. A trusted payment network doesn't mean every instruction is trustworthy. Verify everything.",
    facts: [
      { value: "$81 Million", label: "Transferred to accounts in the Philippines" },
      { value: "$101 Million", label: "Approximate amount targeted" },
      { value: "2016", label: "Incident year" },
    ],
    overview:
      "In February 2016, attackers compromised systems at Bangladesh Bank and used access to its SWIFT-related environment to send fraudulent payment instructions to the Federal Reserve Bank of New York. Approximately $81 million was successfully transferred to accounts in the Philippines.",
    attack: [
      "Attackers gained access to Bangladesh Bank's internal IT environment.",
      "They compromised systems associated with the bank's SWIFT operations.",
      "Malicious activity included monitoring and manipulation of the bank's environment.",
      "Fraudulent payment instructions were prepared and transmitted.",
      "Some transactions were rejected, while five payment requests totaling approximately $81 million were executed.",
      "The funds were routed through accounts in the Philippines.",
    ],
    detectAt: 3,
    detectNote:
      "Independent transaction verification and reconciliation against approved instructions can flag payments no authorized employee initiated.",
    lesson:
      "Financial security requires strong endpoint protection, strict separation of critical systems, transaction verification and continuous monitoring. A legitimate financial messaging network does not guarantee that every instruction originated from an authorized employee.",
    investigation: [
      "Review SWIFT workstation authentication and activity logs.",
      "Inspect endpoint systems for malware and unauthorized software.",
      "Correlate transaction records with approved payment instructions.",
      "Investigate unusual payment amounts and destinations.",
      "Review privileged access and administrator activity.",
      "Preserve forensic evidence and coordinate with financial institutions.",
    ],
    controls: [
      "Isolated payment environments",
      "Strict privileged access management",
      "Transaction verification",
      "Endpoint detection and monitoring",
      "Independent approval controls",
    ],
    quiz: {
      q: "Which check helps catch payment instructions that no authorized employee approved?",
      options: [
        "Reconciling transactions against approved instructions",
        "Increasing screen brightness",
        "Trusting the messaging network by default",
      ],
      answer: 0,
      why: "Reconciliation and independent approval controls expose instructions that did not come from an authorized person.",
    },
    source:
      "https://www.financialresearch.gov/financial-stability-reports/files/OFR_2016_Financial-Stability-Report.pdf",
    sourceLabel: "Office of Financial Research, 2016 Financial Stability Report",
  },
  {
    id: "mgm",
    number: "MISSION 04",
    year: "2023",
    title: "The Convincing Caller",
    name: "MGM Resorts",
    subtitle: "Identity Compromise & Operational Disruption",
    category: "Social Engineering",
    icon: Globe,
    threat: 4,
    mood: "proud" as Mood,
    hook: "A phone rings at the help desk. The caller sounds confident, urgent, and knows just enough. Will the verification process hold?",
    tldr: "Public reporting points to help-desk identity verification as the weak link.",
    bangla:
      "হেল্প-ডেস্কে ফোন করে পরিচয় যাচাইয়ের দুর্বলতা কাজে লাগানো হয়েছিল বলে প্রকাশিত প্রতিবেদনে বলা হয়।",
    mentor:
      "Great final mission! The lesson: help-desk staff are part of the security boundary. Strong verification wins.",
    facts: [
      { value: "2023", label: "Incident year" },
      { value: "Multiple", label: "Business systems affected" },
      { value: "Personal Data", label: "Customer information affected" },
    ],
    overview:
      "In September 2023, MGM Resorts International disclosed a cybersecurity incident involving unauthorized access to certain systems. The company shut down some systems to reduce risk, causing operational disruption across its properties.",
    attack: [
      "The company identified unauthorized activity affecting certain systems.",
      "Public reporting attributed the initial access to social engineering involving help-desk processes.",
      "The attackers reportedly exploited identity verification weaknesses.",
      "The incident affected business operations and customer-facing systems.",
      "MGM shut down certain systems as part of its response.",
      "The company later disclosed that some customer personal information had been obtained.",
    ],
    detectAt: 1,
    detectNote:
      "Monitoring password resets and MFA changes requested through the help desk can reveal account-recovery abuse early. (Based on public reporting, not official confirmation.)",
    lesson:
      "Help-desk teams are part of the organization's security boundary. Identity verification must remain strong even when a caller sounds confident, urgent or familiar.",
    investigation: [
      "Review help-desk identity verification and account recovery records.",
      "Investigate password resets and MFA changes.",
      "Correlate identity-provider events with endpoint activity.",
      "Review privileged account activity.",
      "Identify systems affected by unauthorized access.",
      "Preserve evidence before rebuilding affected systems.",
    ],
    controls: [
      "Strong help-desk verification",
      "Phishing-resistant MFA",
      "Privileged identity management",
      "Account recovery monitoring",
      "Incident response procedures",
    ],
    quiz: {
      q: "A confident caller urgently asks the help desk to reset an MFA device. What should happen?",
      options: [
        "Reset it quickly, they sound sure",
        "Follow strict identity verification before any reset",
        "Ask them to email their password",
      ],
      answer: 1,
      why: "Verification must stay strong regardless of how confident, urgent or familiar the caller sounds.",
    },
    source:
      "https://investors.mgmresorts.com/2023-10-05-MGM-RESORTS-UPDATE-ON-RECENT-CYBERSECURITY-ISSUE",
    sourceLabel: "MGM Resorts official incident update",
  },
];

const terms = [
  {
    term: "Initial Access",
    bangla: "প্রাথমিকভাবে সিস্টেমে প্রবেশ",
    description:
      "The method an attacker uses to gain their first access to an environment.",
  },
  {
    term: "Lateral Movement",
    bangla: "এক সিস্টেম থেকে অন্য সিস্টেমে ছড়িয়ে পড়া",
    description:
      "Movement from one compromised system to other systems inside a network.",
  },
  {
    term: "Data Exfiltration",
    bangla: "গোপনে তথ্য বাইরে নিয়ে যাওয়া",
    description:
      "Unauthorized transfer of sensitive information outside an organization.",
  },
  {
    term: "Incident Containment",
    bangla: "আক্রমণ ছড়িয়ে পড়া বন্ধ করা",
    description:
      "Actions taken to limit the impact and prevent further damage.",
  },
  {
    term: "Indicator of Compromise",
    bangla: "আক্রমণের উপস্থিতির প্রমাণ",
    description:
      "Evidence that may indicate a system or account has been compromised.",
  },
  {
    term: "Threat Intelligence",
    bangla: "সাইবার হুমকি সম্পর্কিত তথ্য",
    description:
      "Collected and analyzed information that helps understand and respond to cyber threats.",
  },
];

const checklist = [
  "Review authentication and sign-in logs.",
  "Inspect suspicious email messages and headers.",
  "Check endpoint detection alerts.",
  "Investigate unusual network connections.",
  "Review privileged account activity.",
  "Preserve relevant forensic evidence.",
  "Determine affected users and systems.",
  "Document containment and recovery actions.",
];

const method = [
  ["01", "Identify", "Determine what happened and when."],
  ["02", "Investigate", "Collect logs, alerts and forensic evidence."],
  ["03", "Correlate", "Connect events across users, endpoints and networks."],
  ["04", "Contain", "Limit the attack and prevent further compromise."],
  ["05", "Recover", "Restore services securely and validate systems."],
  ["06", "Improve", "Document lessons and strengthen security controls."],
];

const ranks = [
  { min: 0, name: "Rookie" },
  { min: 1, name: "Junior Analyst" },
  { min: 2, name: "Analyst" },
  { min: 4, name: "Threat Hunter" },
];

function getRank(done: number) {
  let r = ranks[0];
  for (const x of ranks) if (done >= x.min) r = x;
  return r;
}

const STORE_KEY = "soc-module08-progress-v1";

/* ------------------------------------------------------------------ */
/* SMALL UI PIECES                                                     */
/* ------------------------------------------------------------------ */

function Reveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={seen ? "m8-reveal m8-in" : "m8-reveal"}>
      {children}
    </div>
  );
}

/** Original illustrated SOC mentor mascot ("RAV"), drawn as inline SVG. */
function Mentor({ mood, size = 96 }: { mood: Mood; size?: number }) {
  const eyeH = mood === "shocked" ? 15 : mood === "serious" ? 8 : 12;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      role="img"
      aria-label={`RAV the SOC mentor looking ${mood}`}
      className="m8-float shrink-0"
    >
      {/* hair back */}
      <path
        d="M18 62C14 28 38 10 62 10s48 18 42 52c-2 14-6 24-10 30H28c-6-8-9-18-10-30z"
        fill="#6d28d9"
      />
      {/* face */}
      <ellipse cx="60" cy="66" rx="36" ry="38" fill="#ffe3cf" />
      {/* hair bangs */}
      <path
        d="M22 58C26 30 46 20 62 22c20 2 36 16 36 38-10-6-20-16-26-26-6 12-26 24-50 24z"
        fill="#7c3aed"
      />
      <path d="M62 22c-6 10-6 22-2 32" stroke="#5b21b6" strokeWidth="3" fill="none" />
      {/* headset */}
      <path d="M24 62c-2-24 14-40 36-40s38 16 36 40" stroke="#fbbf24" strokeWidth="5" fill="none" />
      <rect x="16" y="60" width="11" height="20" rx="5" fill="#fbbf24" />
      <rect x="93" y="60" width="11" height="20" rx="5" fill="#fbbf24" />
      <path d="M99 78c0 10-10 14-26 15" stroke="#fbbf24" strokeWidth="3" fill="none" />
      <circle cx="71" cy="93" r="3.5" fill="#f59e0b" />
      {/* brows */}
      {mood === "serious" ? (
        <>
          <path d="M34 58l16 4" stroke="#4c1d95" strokeWidth="3" strokeLinecap="round" />
          <path d="M86 58l-16 4" stroke="#4c1d95" strokeWidth="3" strokeLinecap="round" />
        </>
      ) : mood === "shocked" ? (
        <>
          <path d="M34 54q8-6 16-1" stroke="#4c1d95" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M86 54q-8-6-16-1" stroke="#4c1d95" strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M34 58q8-4 16 0" stroke="#4c1d95" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M86 58q-8-4-16 0" stroke="#4c1d95" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </>
      )}
      {/* eyes */}
      <ellipse cx="42" cy="70" rx="8" ry={eyeH} fill="#1e1b4b" />
      <ellipse cx="78" cy="70" rx="8" ry={eyeH} fill="#1e1b4b" />
      <ellipse cx="42" cy="70" rx="5" ry={eyeH - 3} fill="#38bdf8" />
      <ellipse cx="78" cy="70" rx="5" ry={eyeH - 3} fill="#38bdf8" />
      <circle cx="45" cy={70 - eyeH / 2.4} r="2.6" fill="#fff" />
      <circle cx="81" cy={70 - eyeH / 2.4} r="2.6" fill="#fff" />
      {/* blush */}
      <ellipse cx="30" cy="84" rx="6" ry="3.5" fill="#fda4af" opacity="0.7" />
      <ellipse cx="90" cy="84" rx="6" ry="3.5" fill="#fda4af" opacity="0.7" />
      {/* mouth */}
      {mood === "proud" ? (
        <path d="M50 90q10 10 20 0" stroke="#9f1239" strokeWidth="3" fill="#fecdd3" strokeLinecap="round" />
      ) : mood === "shocked" ? (
        <ellipse cx="60" cy="94" rx="5" ry="7" fill="#9f1239" />
      ) : mood === "serious" ? (
        <path d="M52 94h16" stroke="#9f1239" strokeWidth="3" strokeLinecap="round" />
      ) : (
        <path d="M54 92q6 5 12 0" stroke="#9f1239" strokeWidth="3" fill="none" strokeLinecap="round" />
      )}
      {mood === "shocked" && (
        <path d="M104 30l4 8m-2-14l8 2" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
      )}
    </svg>
  );
}

function MentorBubble({ mood, text }: { mood: Mood; text: string }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-violet-400/25 bg-gradient-to-r from-violet-500/10 to-transparent p-4">
      <Mentor mood={mood} size={84} />
      <div className="relative rounded-2xl rounded-tl-sm border border-white/10 bg-[#1d222b] px-4 py-3">
        <p className="mb-1 text-[11px] font-bold uppercase tracking-widest text-violet-300">
          RAV, your SOC mentor
        </p>
        <p className="text-sm leading-7 text-gray-200 md:text-base">{text}</p>
      </div>
    </div>
  );
}

function ThreatMeter({ level }: { level: number }) {
  return (
    <div className="flex items-center gap-2" aria-label={`Threat level ${level} of 5`}>
      <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
        Threat level
      </span>
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((n) => (
          <span
            key={n}
            className={`h-2.5 w-6 rounded-sm ${
              n <= level
                ? level === 5
                  ? "bg-gradient-to-r from-red-500 to-pink-500 shadow-[0_0_8px_rgba(244,63,94,0.7)]"
                  : "bg-gradient-to-r from-orange-500 to-amber-400 shadow-[0_0_8px_rgba(251,146,60,0.6)]"
                : "bg-white/10"
            }`}
          />
        ))}
      </div>
      <span className={`text-[10px] font-semibold uppercase tracking-wider ${level === 5 ? "text-red-300" : level >= 4 ? "text-amber-300" : "text-gray-300"}`}>
        {level === 5 ? "Critical" : level === 4 ? "High" : level === 3 ? "Moderate" : "Low"}
      </span>
    </div>
  );
}

function Collapse({
  title,
  icon,
  tone,
  defaultOpen = false,
  children,
}: {
  title: string;
  icon: ReactNode;
  tone: "amber" | "green" | "red";
  defaultOpen?: boolean;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const tones = {
    amber: "border-amber-500/25 bg-amber-500/[0.04]",
    green: "border-green-500/25 bg-green-500/[0.04]",
    red: "border-red-500/25 bg-red-500/[0.04]",
  };
  return (
    <div className={`rounded-xl border ${tones[tone]}`}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-3 p-4 text-left"
      >
        <span className="flex items-center gap-2 text-base font-bold text-white">
          {icon}
          {title}
        </span>
        <ChevronDown
          size={18}
          className={`text-gray-400 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && <div className="px-4 pb-5">{children}</div>}
    </div>
  );
}

function Quiz({
  quiz,
  done,
  onPass,
}: {
  quiz: (typeof cases)[number]["quiz"];
  done: boolean;
  onPass: () => void;
}) {
  const [picked, setPicked] = useState<number | null>(null);
  const correct = picked === quiz.answer;

  return (
    <div className="rounded-xl border border-fuchsia-500/25 bg-fuchsia-500/[0.05] p-5">
      <div className="mb-3 flex items-center gap-2">
        <Zap size={18} className="text-fuchsia-300" />
        <h4 className="text-base font-bold text-white">Quick Quiz: complete the mission</h4>
      </div>
      <p className="mb-4 text-sm leading-7 text-gray-200 md:text-base">{quiz.q}</p>
      <div className="space-y-2">
        {quiz.options.map((opt, i) => {
          const isPicked = picked === i;
          const style =
            picked === null
              ? "border-white/10 hover:border-fuchsia-400/50 hover:bg-white/5"
              : i === quiz.answer
              ? "border-green-400/60 bg-green-500/10"
              : isPicked
              ? "border-red-400/60 bg-red-500/10"
              : "border-white/10 opacity-60";
          return (
            <button
              key={opt}
              type="button"
              disabled={picked !== null && correct}
              onClick={() => {
                setPicked(i);
                if (i === quiz.answer) onPass();
              }}
              className={`w-full rounded-lg border px-4 py-3 text-left text-sm text-gray-200 transition md:text-base ${style}`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {picked !== null && (
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <p
            className={`text-sm leading-7 ${
              correct ? "text-green-300" : "text-red-300"
            }`}
          >
            {correct ? "Correct. " : "Not quite. "}
            <span className="text-gray-300">{quiz.why}</span>
          </p>
          {!correct && (
            <button
              type="button"
              onClick={() => setPicked(null)}
              className="inline-flex items-center gap-1 rounded-lg border border-white/15 px-3 py-1.5 text-xs font-semibold text-gray-200 hover:bg-white/5"
            >
              <RotateCcw size={13} /> Try again
            </button>
          )}
        </div>
      )}
      {done && picked === null && (
        <p className="mt-3 text-sm text-green-300">This mission has already been completed.</p>
      )}
    </div>
  );
}

function CaseCard({
  incident,
  done,
  onPass,
}: {
  incident: (typeof cases)[number];
  done: boolean;
  onPass: () => void;
}) {
  const Icon = incident.icon;

  return (
    <article
      id={incident.id}
      className="m8-card scroll-mt-24 overflow-hidden rounded-2xl border border-white/10 bg-[#171b22]"
    >
      <div className="relative border-b border-white/10 bg-gradient-to-br from-[#241d3a] via-[#1d222b] to-[#1d222b] p-5 md:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-amber-400/30 bg-amber-400/10 shadow-[0_0_20px_rgba(251,191,36,0.15)]">
              <Icon size={26} className="text-amber-300" />
            </div>
            <div>
              <p className="font-mono text-xs font-bold tracking-[0.2em] text-amber-300">
                {incident.number} · {incident.year}
              </p>
              <h3 className="mt-1.5 text-2xl font-extrabold text-white md:text-3xl">
                {incident.title}
              </h3>
              <p className="mt-1 text-sm text-gray-300 md:text-base">
                {incident.name} · {incident.subtitle}
              </p>
            </div>
          </div>

          <div className="flex flex-col items-end gap-2">
            {done && (
              <span className="rounded-full border border-green-400/40 bg-green-500/10 px-3 py-1 text-xs font-bold text-green-300">
                COMPLETED
              </span>
            )}
            <ThreatMeter level={incident.threat} />
            <span className="rounded-md border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-semibold text-gray-300">
              {incident.category}
            </span>
          </div>
        </div>

        <p className="mt-6 border-l-2 border-amber-400/60 pl-4 text-base italic leading-8 text-gray-200">
          {incident.hook}
        </p>

        <div className="mt-5 rounded-xl border border-amber-400/25 bg-amber-400/[0.06] p-4">
          <p className="text-xs font-bold uppercase tracking-widest text-amber-300">
            TL;DR
          </p>
          <p className="mt-1 text-base font-semibold text-white">{incident.tldr}</p>
          <p className="mt-2 text-sm leading-7 text-gray-300">
            বাংলা সারসংক্ষেপ: {incident.bangla}
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {incident.facts.map((fact) => (
            <div
              key={fact.label}
              className="rounded-xl border border-white/10 bg-[#15191f]/80 p-4 transition hover:border-amber-400/40"
            >
              <p className="text-xl font-extrabold text-white">{fact.value}</p>
              <p className="mt-1 text-sm leading-6 text-gray-400">{fact.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-6 p-5 md:p-7">
        <MentorBubble mood={incident.mood} text={incident.mentor} />

        <div>
          <div className="mb-3 flex items-center gap-2">
            <BookOpen size={18} className="text-amber-300" />
            <h4 className="text-base font-bold text-white">Incident Overview</h4>
          </div>
          <p className="text-sm leading-8 text-gray-300 md:text-base">
            {incident.overview}
          </p>
        </div>

        <Collapse
          title="Attack Progression (follow the trail)"
          icon={<Activity size={18} className="text-red-300" />}
          tone="red"
          defaultOpen
        >
          <div className="space-y-1">
            {incident.attack.map((step, index) => (
              <div key={index}>
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-red-400/40 bg-red-500/10 font-mono text-xs font-bold text-red-300 shadow-[0_0_12px_rgba(244,63,94,0.25)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {index !== incident.attack.length - 1 && (
                      <div className="my-1 h-full min-h-4 w-px bg-gradient-to-b from-red-400/50 to-white/5" />
                    )}
                  </div>
                  <p className="pb-3 text-sm leading-7 text-gray-300 md:text-base">
                    {step}
                  </p>
                </div>
                {index === incident.detectAt && (
                  <div className="ml-11 mb-3 rounded-lg border border-cyan-400/40 bg-cyan-400/10 p-3">
                    <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-300">
                      <Search size={14} /> Where would you have caught it?
                    </p>
                    <p className="mt-1 text-sm leading-7 text-gray-200">
                      {incident.detectNote}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </Collapse>

        <div className="grid gap-4 md:grid-cols-2">
          <Collapse
            title="SOC Investigation"
            icon={<Eye size={18} className="text-amber-300" />}
            tone="amber"
          >
            <ul className="space-y-3">
              {incident.investigation.map((item) => (
                <li key={item} className="flex gap-2 text-sm leading-7 text-gray-300">
                  <Search size={14} className="mt-1.5 shrink-0 text-amber-300" />
                  {item}
                </li>
              ))}
            </ul>
          </Collapse>

          <Collapse
            title="Recommended Security Controls"
            icon={<ShieldCheck size={18} className="text-green-300" />}
            tone="green"
          >
            <ul className="space-y-3">
              {incident.controls.map((control) => (
                <li key={control} className="flex gap-2 text-sm leading-7 text-gray-300">
                  <CheckCircle2 size={14} className="mt-1.5 shrink-0 text-green-300" />
                  {control}
                </li>
              ))}
            </ul>
          </Collapse>
        </div>

        <div className="rounded-xl border border-blue-400/25 bg-blue-500/[0.05] p-5">
          <div className="mb-2 flex items-center gap-2">
            <Target size={18} className="text-blue-300" />
            <h4 className="text-base font-bold text-white">SOC Analyst Takeaway</h4>
          </div>
          <p className="text-sm leading-8 text-gray-200 md:text-base">
            {incident.lesson}
          </p>
        </div>

        <Quiz quiz={incident.quiz} done={done} onPass={onPass} />

        <a
          href={incident.source}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-semibold text-amber-300 transition hover:text-amber-200"
        >
          <ExternalLink size={14} />
          {incident.sourceLabel}
        </a>
      </div>
    </article>
  );
}

function SectionHeading({
  number,
  eyebrow,
  title,
  description,
}: {
  number: string;
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-7">
      <div className="mb-3 flex items-center gap-3">
        <span className="font-mono text-xs font-bold tracking-widest text-amber-300">
          {number}
        </span>
        <span className="h-px w-10 bg-amber-400/40" />
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-gray-400">
          {eyebrow}
        </span>
      </div>
      <h2 className="text-2xl font-extrabold tracking-tight text-white md:text-3xl">
        {title}
      </h2>
      <p className="mt-3 max-w-3xl text-sm leading-7 text-gray-300 md:text-base">
        {description}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* PAGE                                                                */
/* ------------------------------------------------------------------ */

export default function CaseStudiesPage() {
  const [completed, setCompleted] = useState<string[]>([]);
  const [checked, setChecked] = useState<number[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        if (Array.isArray(p.completed)) {
          setCompleted(p.completed.filter((id: unknown): id is string =>
            typeof id === "string" && cases.some((incident) => incident.id === id)
          ));
        }
        if (Array.isArray(p.checked)) {
          setChecked(p.checked.filter((index: unknown): index is number =>
            typeof index === "number" && Number.isInteger(index) && index >= 0 && index < checklist.length
          ));
        }
      }
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({ completed, checked }));
    } catch {}
  }, [completed, checked, ready]);

  const markDone = (id: string) =>
    setCompleted((c) => (c.includes(id) ? c : [...c, id]));
  const toggleCheck = (i: number) =>
    setChecked((c) => (c.includes(i) ? c.filter((x) => x !== i) : [...c, i]));
  const resetProgress = () => {
    setCompleted([]);
    setChecked([]);
  };

  const done = completed.length;
  const rank = getRank(done);
  const pct = Math.round((done / cases.length) * 100);

  return (
    <div className="m8-root min-h-screen bg-[#0f1218] text-white">
      {/* Top Navigation — consistent with Module 07 */}
<header className="relative z-20 border-b border-white/[0.06] bg-[#0B101A]">
  <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 py-4 lg:px-8">
    <Link
      href="/learn"
      className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-amber-400"
    >
      <ArrowLeft size={16} />
      Learning Center
    </Link>

    <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-amber-400">
      <Shield size={15} />
      SECURITY AWARENESS SERIES
    </div>
  </div>
</header>
      <style>{`
        .m8-root{background-image:radial-gradient(rgba(255,255,255,.045) 1px,transparent 1px);background-size:22px 22px}
        .m8-reveal{opacity:0;transform:translateY(22px);transition:opacity .6s ease,transform .6s ease}
        .m8-in{opacity:1;transform:none}
        .m8-card{transition:box-shadow .3s ease,border-color .3s ease}
        .m8-card:hover{border-color:rgba(245,158,11,.32);box-shadow:0 12px 32px rgba(0,0,0,.18)}
        .m8-root button:focus-visible,.m8-root a:focus-visible{outline:2px solid #fbbf24;outline-offset:3px}
        .m8-root p{ text-wrap:pretty }
        @keyframes m8float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
        .m8-float{animation:m8float 3.2s ease-in-out infinite}
        @keyframes m8glow{0%,100%{opacity:.5}50%{opacity:1}}
        .m8-glow{animation:m8glow 3s ease-in-out infinite}
        @media (prefers-reduced-motion:reduce){
          .m8-reveal{opacity:1;transform:none;transition:none}
          .m8-float,.m8-glow{animation:none}
        }
      `}</style>

      <div className="mx-auto max-w-[1440px] px-5 py-8 lg:px-8 lg:py-12">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[270px_minmax(0,1fr)]">
          {/* SIDEBAR */}
          <aside className="lg:sticky lg:top-8">
            <div className="rounded-2xl border border-white/10 bg-[#171b22]/95 p-5 backdrop-blur">
              <div className="mb-5 flex items-center gap-2">
                <Radar size={18} className="text-amber-300" />
                <span className="text-xs font-bold uppercase tracking-widest text-gray-200">
                  Mission Navigation
                </span>
              </div>

              {/* progress */}
              <div className="mb-5 rounded-xl border border-violet-400/25 bg-violet-500/[0.07] p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-widest text-violet-200">
                    SOC Rank
                  </span>
                  <Trophy size={15} className="text-amber-300" />
                </div>
                <p className="mt-1 text-lg font-extrabold text-white">
                  {rank.name}
                </p>
                <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-amber-400 via-pink-400 to-violet-400 transition-all duration-700"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <p className="mt-2 text-xs text-gray-300">
                  {done} of {cases.length} missions completed
                </p>
                {done > 0 && (
                  <button
                    type="button"
                    onClick={resetProgress}
                    className="mt-2 text-[11px] text-gray-400 underline hover:text-white"
                  >
                    Reset progress
                  </button>
                )}
              </div>

              <nav className="space-y-1">
                <a href="#overview" className="block rounded-lg px-3 py-2.5 text-sm text-gray-300 transition hover:bg-white/5 hover:text-white">
                  01. Overview
                </a>
                <a href="#methodology" className="block rounded-lg px-3 py-2.5 text-sm text-gray-300 transition hover:bg-white/5 hover:text-white">
                  02. Attack Analysis
                </a>
                {cases.map((incident, index) => (
                  <a
                    key={incident.id}
                    href={`#${incident.id}`}
                    className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm text-gray-300 transition hover:bg-white/5 hover:text-amber-300"
                  >
                    <span>
                      Mission {String(index + 1).padStart(2, "0")}: {incident.name}
                    </span>
                    {completed.includes(incident.id) && (
                      <CheckCircle2 size={14} className="text-green-400" />
                    )}
                  </a>
                ))}
                <a href="#glossary" className="block rounded-lg px-3 py-2.5 text-sm text-gray-300 transition hover:bg-white/5 hover:text-white">
                  04. SOC Glossary
                </a>
                <a href="#analyst-checklist" className="block rounded-lg px-3 py-2.5 text-sm text-gray-300 transition hover:bg-white/5 hover:text-white">
                  05. Analyst Checklist
                </a>
              </nav>

              <div className="mt-6 rounded-xl border border-amber-400/25 bg-amber-400/[0.06] p-4">
                <div className="mb-2 flex items-center gap-2">
                  <Lightbulb size={15} className="text-amber-300" />
                  <span className="text-xs font-bold text-white">Learning Objective</span>
                </div>
                <p className="text-sm leading-6 text-gray-300">
                  Learn to analyze real incidents from a SOC analyst's perspective.
                </p>
              </div>
            </div>
          </aside>

          {/* MAIN */}
          <main className="min-w-0 space-y-12">
            {/* HERO */}
            <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#241d3a] via-[#171d27] to-[#171d27] p-6 md:p-10">
              <div className="m8-glow pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-fuchsia-500/20 blur-3xl" />
              <div className="m8-glow pointer-events-none absolute -bottom-24 -left-10 h-64 w-64 rounded-full bg-amber-400/10 blur-3xl" />

              <div className="relative grid items-center gap-8 md:grid-cols-[1fr_auto]">
                <div>
                  <div className="mb-5 flex flex-wrap items-center gap-2">
                    <span className="rounded-md border border-red-400/30 bg-red-500/10 px-3 py-1.5 font-mono text-[11px] font-bold tracking-widest text-red-300">
                      MODULE 08
                    </span>
                    <span className="rounded-md border border-amber-400/25 bg-amber-400/5 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-amber-300">
                      SOC Investigation Series
                    </span>
                  </div>

                  <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-gray-400">
                    Threat Intelligence / Incident Analysis
                  </p>

                  <h1 className="max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-white md:text-6xl">
                    Real-World
                    <span className="block bg-gradient-to-r from-amber-300 via-pink-400 to-violet-400 bg-clip-text text-transparent">
                      Cybersecurity Case Files
                    </span>
                  </h1>

                  <p className="mt-5 max-w-2xl text-base leading-8 text-gray-300 md:text-lg">
                    Examine four documented cyber incidents through a SOC analyst's lens.
                    Trace attack activity, identify detection opportunities, and
                    practise evidence-led investigation — including a Bangladesh case study.
                  </p>

                  <div className="mt-6 max-w-xl rounded-xl border border-cyan-400/20 bg-cyan-400/[0.05] p-4">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-cyan-300" />
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-200">RAV · SOC Mentor</p>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-gray-200">
                      Your guide through each case. Follow the evidence, question assumptions, and make decisions based on what the investigation supports.
                    </p>
                  </div>

                  <div className="mt-5 max-w-xl rounded-xl border border-white/10 bg-black/20 p-4">
                    <div className="mb-2 flex items-center justify-between gap-3 text-xs">
                      <span className="font-semibold text-gray-300">Mission progress</span>
                      <span className="font-bold tabular-nums text-white">{done}/{cases.length} completed · {pct}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-white/10">
                      <div className="h-full rounded-full bg-gradient-to-r from-amber-400 to-cyan-400 transition-all duration-500" style={{ width: `${pct}%` }} />
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <a
                      href="#overview"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-pink-400 px-6 py-3.5 text-sm font-bold text-black shadow-[0_0_24px_rgba(251,191,36,0.3)] transition hover:brightness-110"
                    >
                      Start Investigation
                      <ArrowRight size={16} />
                    </a>
                    <a
                      href="#bangladesh-bank"
                      className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-6 py-3.5 text-sm font-semibold text-gray-200 transition hover:bg-white/5"
                    >
                      Bangladesh Mission
                      <Landmark size={16} />
                    </a>
                  </div>
                </div>

                <div className="mx-auto flex max-w-[260px] flex-col items-center gap-3">
                  <Mentor mood="proud" size={170} />
                  <div className="rounded-2xl rounded-tr-sm border border-white/10 bg-[#1d222b] px-4 py-3 text-center">
                    <p className="text-sm leading-6 text-gray-200">
                      Hi, I'm <b className="text-cyan-300">RAV</b> — your SOC mentor. I'll guide you
                      through every mission. Ready, analyst?
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* OVERVIEW */}
            <Reveal>
              <section id="overview" className="scroll-mt-24">
                <SectionHeading
                  number="01"
                  eyebrow="Foundation"
                  title="Why Study Real-World Attacks?"
                  description="A cybersecurity analyst must understand how real attacks develop, what evidence they leave behind and which controls can prevent similar incidents."
                />

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {[
                    { icon: Crosshair, title: "Attack Analysis", text: "Understand attacker objectives and methods." },
                    { icon: Search, title: "Evidence Collection", text: "Identify logs, alerts and suspicious activities." },
                    { icon: ShieldAlert, title: "Security Failures", text: "Understand weaknesses that enabled incidents." },
                    { icon: ShieldCheck, title: "Defense Strategy", text: "Learn practical prevention and response." },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="rounded-xl border border-white/10 bg-[#171b22] p-5 transition hover:-translate-y-1 hover:border-amber-400/40 hover:shadow-[0_0_24px_rgba(251,191,36,0.1)]"
                    >
                      <item.icon size={24} className="text-amber-300" />
                      <h3 className="mt-4 text-base font-bold text-white">{item.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-gray-400">{item.text}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 rounded-xl border border-amber-400/25 bg-amber-400/[0.05] p-5">
                  <p className="flex items-center gap-2 text-base font-bold text-amber-300">
                    <Sparkles size={16} /> SOC Analyst Mindset
                  </p>
                  <p className="mt-2 text-sm leading-8 text-gray-300 md:text-base">
                    An alert is not the conclusion of an investigation. Analysts
                    correlate evidence, validate suspicious activity, establish
                    scope and document findings before reaching a conclusion.
                  </p>
                  <p className="mt-2 text-sm leading-7 text-gray-400">
                    বাংলা: শুধু একটি alert দেখেই attack নিশ্চিত বলা যায় না। বিভিন্ন
                    source থেকে evidence মিলিয়ে সিদ্ধান্ত নিতে হয়।
                  </p>
                </div>
              </section>
            </Reveal>

            {/* METHODOLOGY */}
            <Reveal>
              <section id="methodology" className="scroll-mt-24">
                <SectionHeading
                  number="02"
                  eyebrow="Investigation Framework"
                  title="How to Analyze a Cyberattack"
                  description="Use a repeatable investigation process instead of relying on assumptions or headlines."
                />

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {method.map((step) => (
                    <div
                      key={step[0]}
                      className="rounded-xl border border-white/10 bg-[#171b22] p-5 transition hover:border-violet-400/40"
                    >
                      <span className="font-mono text-2xl font-extrabold text-amber-300/80">
                        {step[0]}
                      </span>
                      <h3 className="mt-2 text-base font-bold text-white">{step[1]}</h3>
                      <p className="mt-1 text-sm leading-6 text-gray-400">{step[2]}</p>
                    </div>
                  ))}
                </div>
              </section>
            </Reveal>

            {/* CASES */}
            <section className="space-y-8">
              <Reveal>
                <SectionHeading
                  number="03"
                  eyebrow="Documented Incidents"
                  title="Global & Bangladesh Mission Files"
                  description="The following cases are based on public company disclosures, government documents and financial-sector research. Where a technical detail is based on public reporting rather than an official confirmation, it is identified accordingly."
                />
              </Reveal>

              {cases.map((incident) => (
                <Reveal key={incident.id}>
                  <CaseCard
                    incident={incident}
                    done={completed.includes(incident.id)}
                    onPass={() => markDone(incident.id)}
                  />
                </Reveal>
              ))}

              {done === cases.length && (
                <div className="rounded-2xl border border-amber-400/40 bg-gradient-to-r from-amber-400/10 to-violet-500/10 p-6 text-center">
                  <Trophy size={30} className="mx-auto text-amber-300" />
                  <p className="mt-2 text-xl font-extrabold text-white">
                    All missions complete. You're a Threat Hunter!
                  </p>
                  <p className="mt-1 text-sm text-gray-300">
                    Finish with the glossary and the analyst checklist below.
                  </p>
                </div>
              )}
            </section>

            {/* GLOSSARY */}
            <Reveal>
              <section id="glossary" className="scroll-mt-24">
                <SectionHeading
                  number="04"
                  eyebrow="Technical Vocabulary"
                  title="SOC Analyst Glossary"
                  description="Understand the terminology used during incident investigation and threat analysis."
                />

                <div className="grid gap-3 md:grid-cols-2">
                  {terms.map((item) => (
                    <div
                      key={item.term}
                      className="rounded-xl border border-white/10 bg-[#171b22] p-5 transition hover:-translate-y-0.5 hover:border-amber-400/40"
                    >
                      <h3 className="text-base font-bold text-white">{item.term}</h3>
                      <p className="mt-1 text-sm font-semibold text-amber-300">{item.bangla}</p>
                      <p className="mt-3 text-sm leading-7 text-gray-400">{item.description}</p>
                    </div>
                  ))}
                </div>
              </section>
            </Reveal>

            {/* CHECKLIST */}
            <Reveal>
              <section id="analyst-checklist" className="scroll-mt-24">
                <SectionHeading
                  number="05"
                  eyebrow="Practical Application"
                  title="SOC Analyst Investigation Checklist"
                  description="When investigating a suspected incident, consider these evidence sources and response activities. Tick items as you go; your progress is saved in this browser."
                />

                <div className="rounded-2xl border border-white/10 bg-[#171b22] p-5 md:p-7">
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <FileSearch size={22} className="text-amber-300" />
                      <h3 className="text-lg font-bold text-white">
                        Incident Investigation Checklist
                      </h3>
                    </div>
                    <span className="rounded-full border border-green-400/25 bg-green-500/[0.07] px-3 py-1 text-xs font-semibold text-green-200">
                      {checked.length} of {checklist.length} completed
                    </span>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    {checklist.map((item, i) => {
                      const on = checked.includes(i);
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => toggleCheck(i)}
                          aria-pressed={on}
                          className={`flex items-start gap-3 rounded-lg border p-3 text-left transition ${
                            on
                              ? "border-green-400/40 bg-green-500/10"
                              : "border-white/10 hover:border-amber-400/40"
                          }`}
                        >
                          <CheckCircle2
                            size={18}
                            className={`mt-0.5 shrink-0 ${on ? "text-green-400" : "text-gray-600"}`}
                          />
                          <span className="min-w-0 flex-1">
                            <span className={`block text-sm leading-6 md:text-base ${on ? "font-medium text-green-100" : "text-gray-200"}`}>
                              {item}
                            </span>
                            {on && (
                              <span className="mt-1 block text-[11px] font-semibold uppercase tracking-wider text-green-400">Completed</span>
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </section>
            </Reveal>

            {/* FINAL */}
            <Reveal>
              <section className="rounded-2xl border border-amber-400/25 bg-gradient-to-br from-[#241d3a] to-[#1a1c20] p-6 md:p-8">
                <div className="flex items-center gap-3">
                  <ShieldCheck size={24} className="text-amber-300" />
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
                    Final Analyst Perspective
                  </p>
                </div>

                <h2 className="mt-5 text-2xl font-extrabold text-white md:text-3xl">
                  Every incident leaves lessons behind.
                </h2>

                <p className="mt-4 text-sm leading-8 text-gray-300 md:text-base">
                  Successful security operations require more than detecting
                  threats. A SOC analyst must understand the context, investigate
                  evidence, communicate risk, support containment and help the
                  organization prevent future incidents.
                </p>

                <p className="mt-3 text-sm leading-8 text-gray-400 md:text-base">
                  একজন SOC Analyst-এর কাজ শুধু attack detect করা নয়; evidence যাচাই করা,
                  incident-এর impact বোঝা এবং ভবিষ্যতে একই ধরনের ঘটনা প্রতিরোধে সাহায্য
                  করাও গুরুত্বপূর্ণ।
                </p>
              </section>
            </Reveal>

            {/* NAV */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-7">
              <Link
                href="/learn/social-engineering/workplace"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-5 py-3 text-sm font-semibold text-gray-200 transition hover:bg-white/5"
              >
                <ArrowLeft size={16} />
                Module 07
              </Link>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/learn"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-5 py-3 text-sm font-semibold text-gray-200 transition hover:bg-white/5"
                >
                  Back to Curriculum
                </Link>
                <Link
                  href="/learn/social-engineering/incident-response"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-pink-400 px-5 py-3 text-sm font-bold text-black transition hover:brightness-110"
                >
                  Module 09
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}