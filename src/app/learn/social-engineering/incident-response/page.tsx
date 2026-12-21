"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Ban,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  FileSearch,
  Fingerprint,
  Hash,
  History,
  KeyRound,
  Lightbulb,
  Link2,
  ListChecks,
  MailSearch,
  Network,
  Radar,
  RefreshCw,
  RotateCcw,
  ScanSearch,
  Search,
  Server,
  Shield,
  ShieldAlert,
  ShieldCheck,
  ShieldX,
  Siren,
  Sparkles,
  Trophy,
  XCircle,
  Zap,
} from "lucide-react";
import IncidentResponseQuiz from "@/components/learn/IncidentResponseQuiz";

/* ------------------------------------------------------------------ */
/* DATA                                                                */
/* All names, domains, IP addresses and hashes on this page are        */
/* fictional. Domains use the reserved .example TLD (RFC 2606) and IPs */
/* use documentation ranges (RFC 5737). Nothing here is a live link.   */
/* ------------------------------------------------------------------ */

type Mood = "curious" | "shocked" | "serious" | "proud";

type QuizData = {
  q: string;
  options: string[];
  answer: number;
  why: string;
};

const lifecycle = [
  {
    step: "01",
    title: "Preparation",
    bangla: "প্রস্তুতি",
    text: "Playbooks, reporting buttons, email security controls, logging and a trained team are in place before anything happens.",
    icon: ClipboardCheck,
  },
  {
    step: "02",
    title: "Detection & Analysis",
    bangla: "শনাক্তকরণ ও বিশ্লেষণ",
    text: "A user report or security alert arrives. Analysts triage it, inspect the message and decide whether it is a real incident.",
    icon: ScanSearch,
  },
  {
    step: "03",
    title: "Containment",
    bangla: "নিয়ন্ত্রণ",
    text: "Stop the spread: quarantine the email everywhere, block indicators, secure affected accounts and isolate infected devices.",
    icon: ShieldX,
  },
  {
    step: "04",
    title: "Eradication",
    bangla: "নির্মূল",
    text: "Remove what the attacker left behind: malware, persistence, malicious mailbox rules and attacker-added MFA methods.",
    icon: Ban,
  },
  {
    step: "05",
    title: "Recovery",
    bangla: "পুনরুদ্ধার",
    text: "Restore accounts and systems to a known-good state and monitor closely for signs of re-compromise.",
    icon: RefreshCw,
  },
  {
    step: "06",
    title: "Post-Incident Activity",
    bangla: "ঘটনা-পরবর্তী শিক্ষা",
    text: "Document the timeline, hold a lessons-learned review, tune detections and improve awareness training.",
    icon: History,
  },
];

/* Fictional sample header used for the interactive analysis lab. */
const headerLines: {
  field: string;
  value: string;
  flag: "red" | "amber" | "info";
  note: string;
}[] = [
  {
    field: "Return-Path",
    value: "<bounce@n0vapay-support.example>",
    flag: "red",
    note: "The envelope sender (used for SPF) is a lookalike domain: the letter 'o' has been replaced by the digit '0'. It does not match the visible From domain.",
  },
  {
    field: "Received",
    value:
      "from mail.n0vapay-support.example (mail.n0vapay-support.example [203.0.113.45]) by mx1.brightline.example with ESMTPS; Mon, 14 Dec 2026 09:12:44 +0000",
    flag: "amber",
    note: "HOP 2 (top). Added by our own mail gateway, so it is trustworthy. It shows the message was handed over by 203.0.113.45, a server belonging to the lookalike domain.",
  },
  {
    field: "Received",
    value:
      "from desktop-7h2k (unknown [198.51.100.23]) by mail.n0vapay-support.example with ESMTPSA; Mon, 14 Dec 2026 09:12:41 +0000",
    flag: "amber",
    note: "HOP 1 (bottom, oldest). The message started from a host calling itself 'desktop-7h2k' at 198.51.100.23. Hops added outside your own infrastructure can be forged, so treat this as a lead, not proof.",
  },
  {
    field: "Authentication-Results",
    value:
      "mx1.brightline.example; spf=pass smtp.mailfrom=n0vapay-support.example; dkim=none (message not signed); dmarc=fail (p=NONE) header.from=novapay.example",
    flag: "red",
    note: "The most important line. SPF passed, but only for the lookalike envelope domain. There is no DKIM signature. DMARC failed for the visible From domain because nothing is aligned with it. The domain's DMARC policy is p=none, so the message was still delivered.",
  },
  {
    field: "From",
    value: '"NovaPay Billing" <service@novapay.example>',
    flag: "red",
    note: "The visible sender claims to be the real NovaPay domain. Together with the DMARC failure, this indicates a spoofed From address.",
  },
  {
    field: "Reply-To",
    value: "<recovery.desk@freemail.example>",
    flag: "red",
    note: "Replies would go to a free webmail address that is unrelated to the claimed sender. A Reply-To mismatch is a common BEC and phishing indicator.",
  },
  {
    field: "To",
    value: "<a.rahman@brightline.example>",
    flag: "info",
    note: "The recipient in our organization. This is the victim, not an attacker indicator, but it tells you whose account and device to check.",
  },
  {
    field: "Subject",
    value: "Action required: unusual payment on your account",
    flag: "amber",
    note: "Urgency and fear, exactly the psychological triggers from Module 02. Useful for searching other mailboxes, but not a strong indicator on its own.",
  },
  {
    field: "Date",
    value: "Mon, 14 Dec 2026 09:12:40 +0000",
    flag: "info",
    note: "The claimed send time. It is consistent with the Received timestamps, which helps build the incident timeline.",
  },
  {
    field: "Message-ID",
    value: "<20261214091240.7781@desktop-7h2k>",
    flag: "amber",
    note: "Legitimate bulk billing systems normally generate Message-IDs on their own domain. An ID ending in a desktop host name is unusual and worth recording.",
  },
];

const authChecks = [
  {
    name: "SPF",
    full: "Sender Policy Framework",
    bangla: "কোন সার্ভার এই ডোমেইন থেকে মেইল পাঠাতে পারবে",
    checks:
      "Whether the sending server's IP is authorized to send for the envelope (Return-Path) domain.",
    trap: "SPF does not look at the visible From address. An attacker can pass SPF with their own lookalike domain.",
    color: "text-cyan-300",
  },
  {
    name: "DKIM",
    full: "DomainKeys Identified Mail",
    bangla: "ডিজিটাল সিগনেচার দিয়ে মেইল যাচাই",
    checks:
      "A cryptographic signature proving the signed parts of the message were not altered and were signed by the d= domain.",
    trap: "A valid DKIM signature from an unrelated domain proves nothing about the brand shown in From.",
    color: "text-violet-300",
  },
  {
    name: "DMARC",
    full: "Domain-based Message Authentication, Reporting and Conformance",
    bangla: "From ডোমেইনের সাথে SPF/DKIM মিলছে কিনা",
    checks:
      "Whether SPF or DKIM passed for a domain aligned with the visible From domain, and what the domain owner wants done on failure (none, quarantine, reject).",
    trap: "A p=none policy only monitors. Failing messages can still reach the inbox.",
    color: "text-amber-300",
  },
];

const iocItems: { text: string; isIoc: boolean; why: string }[] = [
  {
    text: "Sending server IP 203.0.113.45",
    isIoc: true,
    why: "Network indicator. Search gateway and firewall logs and consider blocking.",
  },
  {
    text: "Lookalike domain n0vapay-support.example",
    isIoc: true,
    why: "Domain indicator. Block at the mail gateway and web proxy and search for other messages.",
  },
  {
    text: "Link hxxps://novapay-account-verify[.]example/login (defanged)",
    isIoc: true,
    why: "URL indicator. Search proxy logs for anyone who visited it and block it.",
  },
  {
    text: "SHA-256 of attachment Invoice_8841.html (training sample hash)",
    isIoc: true,
    why: "File indicator. Hash searches find the same attachment across mailboxes and endpoints.",
  },
  {
    text: "Reply-To address recovery.desk@freemail.example",
    isIoc: true,
    why: "Email indicator. Search for other messages using it and block replies to it.",
  },
  {
    text: "Recipient address a.rahman@brightline.example",
    isIoc: false,
    why: "This is the victim. It tells you whom to protect, but it does not identify attacker activity.",
  },
  {
    text: "Our gateway mx1.brightline.example",
    isIoc: false,
    why: "Our own infrastructure appears in every inbound email. Blocking it would break mail.",
  },
  {
    text: "The word 'urgent' in the subject",
    isIoc: false,
    why: "Generic wording is context, not a reliable indicator. Many legitimate emails use it too.",
  },
];

const workflow = [
  {
    title: "Triage the report",
    text: "Acknowledge the reporter, confirm the message details and assign an initial priority.",
    evidence: "User report, alert details",
    icon: Siren,
  },
  {
    title: "Analyze the message",
    text: "Review headers, authentication results, links and attachments. Open nothing on a normal workstation; use an isolated analysis environment.",
    evidence: "Full headers, URL and file reputation",
    icon: MailSearch,
  },
  {
    title: "Extract IOCs",
    text: "Record sender addresses, domains, IPs, URLs and file hashes. Defang them in notes, for example hxxps and [.].",
    evidence: "Indicator list",
    icon: Fingerprint,
  },
  {
    title: "Scope the campaign",
    text: "Run a message trace or mailbox search for the IOCs to find every recipient.",
    evidence: "Message trace results",
    icon: Search,
  },
  {
    title: "Check user interaction",
    text: "Did anyone click, enter credentials or open the attachment? Check proxy, identity-provider and endpoint logs.",
    evidence: "Proxy, sign-in and EDR logs",
    icon: Network,
  },
  {
    title: "Classify and escalate",
    text: "Decide severity based on impact: delivered only, clicked, credentials entered, or code executed.",
    evidence: "Severity matrix, playbook",
    icon: ShieldAlert,
  },
  {
    title: "Contain and remediate",
    text: "Quarantine messages, block indicators, secure accounts and isolate devices as required.",
    evidence: "Change and action log",
    icon: ShieldX,
  },
  {
    title: "Document and communicate",
    text: "Write the timeline, actions and findings. Inform stakeholders and thank the reporter.",
    evidence: "Incident report",
    icon: BookOpen,
  },
];

const responsePhases = [
  {
    title: "Containment",
    tag: "Stop the bleeding",
    icon: ShieldX,
    tone: "border-red-500/25 bg-red-500/[0.04]",
    accent: "text-red-300",
    items: [
      "Quarantine or purge the phishing email from every mailbox.",
      "Block the sender domain, URL and IP at the email gateway and web proxy.",
      "Reset compromised passwords and revoke active sessions and tokens.",
      "Isolate any endpoint where an attachment executed.",
      "Disable malicious forwarding or inbox rules immediately.",
    ],
  },
  {
    title: "Eradication",
    tag: "Remove the attacker",
    icon: Ban,
    tone: "border-amber-500/25 bg-amber-500/[0.04]",
    accent: "text-amber-300",
    items: [
      "Remove malware and persistence found on affected endpoints.",
      "Delete attacker-created mailbox rules and suspicious app consents.",
      "Remove MFA methods the attacker registered.",
      "Close the gap that allowed delivery, such as a weak filtering rule.",
    ],
  },
  {
    title: "Recovery",
    tag: "Return to normal safely",
    icon: RefreshCw,
    tone: "border-green-500/25 bg-green-500/[0.04]",
    accent: "text-green-300",
    items: [
      "Restore endpoints from a clean, known-good image when required.",
      "Re-enable accounts with strong, preferably phishing-resistant MFA.",
      "Monitor affected users and systems closely for re-compromise.",
      "Confirm with the user that normal work can resume.",
    ],
  },
];

const missionQuizzes: Record<"headers" | "workflow" | "containment", QuizData> = {
  headers: {
    q: "In the sample header, SPF passed. Why is the message still suspicious?",
    options: [
      "SPF passed for the lookalike envelope domain, but DMARC failed because nothing is aligned with the visible From domain",
      "Because the Date header has a time zone",
      "Because the email was sent on a Monday",
    ],
    answer: 0,
    why: "SPF only checks the Return-Path domain. DMARC alignment with the From domain is what links authentication to the brand the user actually sees.",
  },
  workflow: {
    q: "Which workflow step answers the question: 'How many other employees received this email?'",
    options: ["Triage the report", "Scope the campaign", "Document and communicate"],
    answer: 1,
    why: "Scoping uses the extracted IOCs in a message trace or mailbox search to find every recipient, so the message can be removed everywhere.",
  },
  containment: {
    q: "A user's password was reset after they entered it on a fake page, yet the attacker still reads their mailbox. What should be done next?",
    options: [
      "Nothing, the password was already changed",
      "Revoke active sessions and tokens and check for attacker-added mailbox rules and MFA methods",
      "Send the user a new phishing test",
    ],
    answer: 1,
    why: "Session tokens can outlive a password change. Revoking them, removing malicious rules and reviewing MFA methods closes the remaining access paths.",
  },
};

const scenarios: {
  id: string;
  number: string;
  title: string;
  severity: 1 | 2 | 3 | 4 | 5;
  alert: string;
  evidence: string[];
  mood: Mood;
  mentor: string;
  quiz: QuizData;
}[] = [
  {
    id: "reported-no-click",
    number: "CASE 01",
    title: "The Reported Invoice",
    severity: 2,
    alert:
      "USER REPORT · 'Suspicious invoice from a supplier I don't recognise.' Reporter did not click anything.",
    evidence: [
      "Message trace: 37 employees received the same email.",
      "Proxy logs: no visits to the linked domain so far.",
      "Authentication-Results: dmarc=fail for the claimed supplier domain.",
    ],
    mood: "curious",
    mentor:
      "Nobody clicked yet. That's good news, but 37 inboxes still hold the lure. What's the priority?",
    quiz: {
      q: "What is the best response right now?",
      options: [
        "Close the ticket because the reporter didn't click",
        "Purge the email from all 37 mailboxes, block the sender and URL, and keep monitoring proxy logs",
        "Email all 37 users a copy of the message so they can recognise it",
      ],
      answer: 1,
      why: "Removing the message everywhere and blocking indicators prevents a future click. Re-sending the lure would spread the risk.",
    },
  },
  {
    id: "credential-entry",
    number: "CASE 02",
    title: "The Fake Sign-In Page",
    severity: 4,
    alert:
      "IDENTITY ALERT · Sign-in for f.hasan@brightline.example from an unfamiliar country 6 minutes after a proxy log shows a visit to a lookalike login page.",
    evidence: [
      "Proxy log: user submitted a form on the lookalike page.",
      "Sign-in log: successful login with MFA satisfied by a new device.",
      "Mailbox audit: new inbox rule created shortly after the sign-in.",
    ],
    mood: "shocked",
    mentor:
      "The timing is the clue: click, form submission, then a foreign sign-in. This looks like a real account compromise.",
    quiz: {
      q: "Which containment set fits this incident best?",
      options: [
        "Reset the password, revoke sessions, remove the new MFA device and inbox rule, then review mailbox activity",
        "Only ask the user to be more careful next time",
        "Delete the user's mailbox to be safe",
      ],
      answer: 0,
      why: "Credentials, sessions, the attacker's MFA device and persistence (the inbox rule) all need to be addressed, and mailbox activity reviewed for data access.",
    },
  },
  {
    id: "forwarding-rule",
    number: "CASE 03",
    title: "The Silent Forwarder",
    severity: 4,
    alert:
      "MAILBOX ALERT · New rule on the finance mailbox forwards any message containing 'invoice' or 'payment' to an external free webmail address.",
    evidence: [
      "Rule created from a sign-in at an unusual IP address.",
      "Sent items: two replies to suppliers asking to 'update bank details'.",
      "No malware alerts on the user's laptop.",
    ],
    mood: "serious",
    mentor:
      "This is Business Email Compromise behaviour. The attacker is quietly watching payments. Who else needs to know?",
    quiz: {
      q: "Besides securing the account, what is an essential step?",
      options: [
        "Ignore the sent replies because they were only emails",
        "Notify finance and the affected suppliers through a verified channel so no payment goes to new bank details",
        "Forward the rule details to the external address to warn them",
      ],
      answer: 1,
      why: "BEC aims at money. Warning finance and suppliers through independently verified contact details can stop a fraudulent transfer.",
    },
  },
  {
    id: "attachment-execution",
    number: "CASE 04",
    title: "The Opened Attachment",
    severity: 5,
    alert:
      "EDR ALERT · Office document opened from email launched a script interpreter that connected to external IP 192.0.2.77.",
    evidence: [
      "Process tree: document application → script interpreter → network connection.",
      "The same attachment hash was delivered to 5 other users.",
      "No other endpoint has executed it yet.",
    ],
    mood: "serious",
    mentor:
      "Code ran on an endpoint. Speed matters now, but so does evidence. What's your first move?",
    quiz: {
      q: "What should happen first?",
      options: [
        "Isolate the endpoint from the network, preserve evidence, and quarantine the attachment for the 5 other users",
        "Wipe the laptop immediately before anyone investigates",
        "Let the user keep working and check again tomorrow",
      ],
      answer: 0,
      why: "Isolation stops communication and spread while keeping evidence intact, and removing the attachment protects the other recipients.",
    },
  },
  {
    id: "passing-lookalike",
    number: "CASE 05",
    title: "All Checks Passed",
    severity: 3,
    alert:
      "USER REPORT · 'This email from IT passed every check but it feels wrong.' Authentication-Results: spf=pass, dkim=pass, dmarc=pass for it-helpdesk-brightIine.example.",
    evidence: [
      "The From domain uses a capital 'I' in place of a lowercase 'l'.",
      "The domain was registered three days ago.",
      "The message asks staff to 're-validate' their password.",
    ],
    mood: "curious",
    mentor:
      "Every check passed... for the attacker's own domain. Authentication proves who sent it, not that they are trustworthy.",
    quiz: {
      q: "How should the analyst treat this message?",
      options: [
        "As safe, because SPF, DKIM and DMARC all passed",
        "As phishing: a newly registered lookalike domain can authenticate perfectly, so content and domain reputation matter too",
        "As spam that can be ignored",
      ],
      answer: 1,
      why: "Email authentication confirms the sending domain, not its intent. Domain age, lookalike characters and the request itself reveal the phishing attempt.",
    },
  },
];

const terms = [
  {
    term: "SPF",
    bangla: "অনুমোদিত মেইল সার্ভারের তালিকা",
    description:
      "A DNS record listing which servers may send mail for a domain, checked against the envelope sender.",
  },
  {
    term: "DKIM",
    bangla: "ইমেইলের ডিজিটাল স্বাক্ষর",
    description:
      "A cryptographic signature that lets receivers confirm a message was signed by a domain and not altered.",
  },
  {
    term: "DMARC",
    bangla: "From ডোমেইনের সাথে মিল যাচাই ও নীতি",
    description:
      "A policy that requires SPF or DKIM to align with the visible From domain and tells receivers how to handle failures.",
  },
  {
    term: "Received Chain",
    bangla: "মেইল কোন পথে এসেছে তার রেকর্ড",
    description:
      "The stack of Received headers added by each mail server. Read from bottom to top to trace a message's path.",
  },
  {
    term: "Indicator of Compromise (IOC)",
    bangla: "আক্রমণের প্রমাণ বা চিহ্ন",
    description:
      "Observable evidence such as an IP, domain, URL or file hash that can identify malicious activity.",
  },
  {
    term: "Triage",
    bangla: "অগ্রাধিকার নির্ধারণ",
    description:
      "Quickly assessing an alert or report to decide whether it is real and how urgently it needs action.",
  },
  {
    term: "Defanging",
    bangla: "লিংক নিষ্ক্রিয় করে লেখা",
    description:
      "Writing indicators so they cannot be clicked by accident, for example hxxps://example[.]com.",
  },
  {
    term: "Session Revocation",
    bangla: "চালু থাকা লগইন সেশন বাতিল করা",
    description:
      "Invalidating existing sign-in tokens so an attacker cannot keep using an account after a password reset.",
  },
];

const checklist = [
  "Acknowledge the reporter and record the time of the report.",
  "Collect the full email headers and the original message safely.",
  "Review SPF, DKIM and DMARC results and alignment.",
  "Trace the Received chain from bottom to top.",
  "Extract and defang IOCs: sender, domains, IPs, URLs, hashes.",
  "Search all mailboxes to find every recipient.",
  "Check proxy, sign-in and endpoint logs for user interaction.",
  "Quarantine the message and block indicators.",
  "Secure affected accounts: reset, revoke sessions, review MFA.",
  "Document the timeline, actions and lessons learned.",
];

const missionIds = [
  "headers",
  "ioc-lab",
  "workflow",
  "containment",
  ...scenarios.map((s) => s.id),
];

const ranks = [
  { min: 0, name: "Rookie" },
  { min: 2, name: "Triage Analyst" },
  { min: 5, name: "SOC Analyst" },
  { min: 8, name: "Incident Responder" },
];

function getRank(done: number) {
  let r = ranks[0];
  for (const x of ranks) if (done >= x.min) r = x;
  return r;
}

const STORE_KEY = "soc-module09-progress-v1";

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
    <div ref={ref} className={seen ? "m9-reveal m9-in" : "m9-reveal"}>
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
      className="m9-float shrink-0"
    >
      <path
        d="M18 62C14 28 38 10 62 10s48 18 42 52c-2 14-6 24-10 30H28c-6-8-9-18-10-30z"
        fill="#6d28d9"
      />
      <ellipse cx="60" cy="66" rx="36" ry="38" fill="#ffe3cf" />
      <path
        d="M22 58C26 30 46 20 62 22c20 2 36 16 36 38-10-6-20-16-26-26-6 12-26 24-50 24z"
        fill="#7c3aed"
      />
      <path d="M62 22c-6 10-6 22-2 32" stroke="#5b21b6" strokeWidth="3" fill="none" />
      <path d="M24 62c-2-24 14-40 36-40s38 16 36 40" stroke="#fbbf24" strokeWidth="5" fill="none" />
      <rect x="16" y="60" width="11" height="20" rx="5" fill="#fbbf24" />
      <rect x="93" y="60" width="11" height="20" rx="5" fill="#fbbf24" />
      <path d="M99 78c0 10-10 14-26 15" stroke="#fbbf24" strokeWidth="3" fill="none" />
      <circle cx="71" cy="93" r="3.5" fill="#f59e0b" />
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
      <ellipse cx="42" cy="70" rx="8" ry={eyeH} fill="#1e1b4b" />
      <ellipse cx="78" cy="70" rx="8" ry={eyeH} fill="#1e1b4b" />
      <ellipse cx="42" cy="70" rx="5" ry={eyeH - 3} fill="#38bdf8" />
      <ellipse cx="78" cy="70" rx="5" ry={eyeH - 3} fill="#38bdf8" />
      <circle cx="45" cy={70 - eyeH / 2.4} r="2.6" fill="#fff" />
      <circle cx="81" cy={70 - eyeH / 2.4} r="2.6" fill="#fff" />
      <ellipse cx="30" cy="84" rx="6" ry="3.5" fill="#fda4af" opacity="0.7" />
      <ellipse cx="90" cy="84" rx="6" ry="3.5" fill="#fda4af" opacity="0.7" />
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

function SeverityMeter({ level }: { level: number }) {
  return (
    <div className="flex items-center gap-2" aria-label={`Severity ${level} of 5`}>
      <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
        Severity
      </span>
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((n) => (
          <span
            key={n}
            className={`h-2.5 w-6 rounded-sm ${
              n <= level
                ? level === 5
                  ? "bg-gradient-to-r from-red-500 to-pink-500 shadow-[0_0_8px_rgba(244,63,94,0.7)]"
                  : level >= 3
                  ? "bg-gradient-to-r from-orange-500 to-amber-400 shadow-[0_0_8px_rgba(251,146,60,0.6)]"
                  : "bg-gradient-to-r from-cyan-500 to-sky-400"
                : "bg-white/10"
            }`}
          />
        ))}
      </div>
      <span
        className={`text-[10px] font-semibold uppercase tracking-wider ${
          level === 5 ? "text-red-300" : level >= 3 ? "text-amber-300" : "text-cyan-300"
        }`}
      >
        {level === 5 ? "Critical" : level === 4 ? "High" : level === 3 ? "Medium" : "Low"}
      </span>
    </div>
  );
}

function Collapse({
  title,
  icon,
  defaultOpen = false,
  children,
}: {
  title: string;
  icon: ReactNode;
  defaultOpen?: boolean;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="rounded-xl border border-amber-500/25 bg-amber-500/[0.04]">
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

function MissionQuiz({
  quiz,
  done,
  onPass,
  label = "Quick Quiz: complete the mission",
}: {
  quiz: QuizData;
  done: boolean;
  onPass: () => void;
  label?: string;
}) {
  const [picked, setPicked] = useState<number | null>(null);
  const correct = picked === quiz.answer;

  return (
    <div className="rounded-xl border border-fuchsia-500/25 bg-fuchsia-500/[0.05] p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Zap size={18} className="text-fuchsia-300" />
          <h4 className="text-base font-bold text-white">{label}</h4>
        </div>
        {done && (
          <span className="rounded-full border border-green-400/40 bg-green-500/10 px-3 py-1 text-[11px] font-bold text-green-300">
            COMPLETED
          </span>
        )}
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
          <p className={`text-sm leading-7 ${correct ? "text-green-300" : "text-red-300"}`}>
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
    </div>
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
        <span className="font-mono text-xs font-bold tracking-widest text-cyan-300">
          {number}
        </span>
        <span className="h-px w-10 bg-cyan-400/40" />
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
/* INTERACTIVE LABS                                                    */
/* ------------------------------------------------------------------ */

function HeaderLab() {
  const [active, setActive] = useState(3);
  const line = headerLines[active];
  const flagStyle = {
    red: "border-red-400/40 bg-red-500/10 text-red-300",
    amber: "border-amber-400/40 bg-amber-500/10 text-amber-300",
    info: "border-cyan-400/40 bg-cyan-500/10 text-cyan-300",
  };
  const flagLabel = { red: "Red flag", amber: "Worth noting", info: "Context" };

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
      <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0b0f15]">
        <div className="flex items-center justify-between border-b border-white/10 bg-[#141922] px-4 py-2.5">
          <span className="font-mono text-[11px] font-bold tracking-widest text-gray-400">
            SAMPLE-HEADER.EML · TRAINING DATA
          </span>
          <span className="text-[10px] text-gray-500">Click a field</span>
        </div>
        <div className="space-y-0.5 p-2 font-mono text-[12px] leading-6 md:text-[13px]">
          {headerLines.map((h, i) => (
            <button
              key={`${h.field}-${i}`}
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={active === i}
              className={`block w-full rounded-md px-3 py-1.5 text-left transition ${
                active === i
                  ? "bg-cyan-400/10 ring-1 ring-cyan-400/50"
                  : "hover:bg-white/[0.04]"
              }`}
            >
              <span
                className={
                  h.flag === "red"
                    ? "text-red-300"
                    : h.flag === "amber"
                    ? "text-amber-300"
                    : "text-cyan-300"
                }
              >
                {h.field}:
              </span>{" "}
              <span className="break-all text-gray-300">{h.value}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-white/10 bg-[#171b22] p-5 lg:sticky lg:top-8 lg:self-start">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-sm font-bold text-white">{line.field}</span>
          <span
            className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${flagStyle[line.flag]}`}
          >
            {flagLabel[line.flag]}
          </span>
        </div>
        <p className="mt-4 text-sm leading-7 text-gray-200 md:text-base">{line.note}</p>
        <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
          <button
            type="button"
            onClick={() => setActive((a) => (a === 0 ? headerLines.length - 1 : a - 1))}
            className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-3 py-1.5 text-xs font-semibold text-gray-300 hover:bg-white/5"
          >
            <ArrowLeft size={13} /> Previous
          </button>
          <span className="text-[11px] text-gray-500">
            {active + 1} / {headerLines.length}
          </span>
          <button
            type="button"
            onClick={() => setActive((a) => (a + 1) % headerLines.length)}
            className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-3 py-1.5 text-xs font-semibold text-gray-300 hover:bg-white/5"
          >
            Next <ArrowRight size={13} />
          </button>
        </div>
      </div>
    </div>
  );
}

function ReceivedChain() {
  const hops = [
    {
      label: "Origin",
      host: "desktop-7h2k",
      ip: "198.51.100.23",
      time: "09:12:41",
      note: "Bottom Received header. Where the message most likely began.",
    },
    {
      label: "Attacker relay",
      host: "mail.n0vapay-support.example",
      ip: "203.0.113.45",
      time: "09:12:44",
      note: "Lookalike domain's mail server. Its IP passes SPF for its own domain.",
    },
    {
      label: "Our gateway",
      host: "mx1.brightline.example",
      ip: "internal",
      time: "09:12:44",
      note: "Top Received header. Added by our trusted infrastructure.",
    },
  ];

  return (
    <div className="rounded-xl border border-white/10 bg-[#171b22] p-5">
      <div className="mb-4 flex items-center gap-2">
        <Server size={18} className="text-cyan-300" />
        <h4 className="text-base font-bold text-white">Reading the Received chain (bottom → top)</h4>
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        {hops.map((hop, i) => (
          <div key={hop.host} className="relative rounded-lg border border-white/10 bg-[#0f1319] p-4">
            <p className="font-mono text-[11px] font-bold tracking-widest text-cyan-300">
              HOP {i + 1} · {hop.label.toUpperCase()}
            </p>
            <p className="mt-2 break-all font-mono text-sm text-white">{hop.host}</p>
            <p className="mt-1 font-mono text-xs text-gray-400">
              {hop.ip} · {hop.time} UTC
            </p>
            <p className="mt-3 text-sm leading-6 text-gray-300">{hop.note}</p>
            {i < hops.length - 1 && (
              <ArrowRight
                size={18}
                className="absolute -right-3 top-1/2 hidden -translate-y-1/2 text-cyan-400/70 md:block"
              />
            )}
          </div>
        ))}
      </div>
      <p className="mt-4 text-sm leading-7 text-gray-400">
        Tip: only Received headers added by your own servers are fully trustworthy.
        Anything below them was written by systems you do not control and may be forged.
        Large gaps between timestamps can reveal queuing or tampering.
      </p>
    </div>
  );
}

function IocLab({ done, onPass }: { done: boolean; onPass: () => void }) {
  const [selected, setSelected] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);

  const toggle = (i: number) => {
    if (checked) return;
    setSelected((s) => (s.includes(i) ? s.filter((x) => x !== i) : [...s, i]));
  };

  const correctCount = iocItems.reduce(
    (n, item, i) => n + (item.isIoc === selected.includes(i) ? 1 : 0),
    0
  );
  const perfect = correctCount === iocItems.length;

  const check = () => {
    setChecked(true);
    if (iocItems.every((item, i) => item.isIoc === selected.includes(i))) onPass();
  };

  return (
    <div className="rounded-xl border border-fuchsia-500/25 bg-fuchsia-500/[0.05] p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Fingerprint size={18} className="text-fuchsia-300" />
          <h4 className="text-base font-bold text-white">IOC Extraction Lab</h4>
        </div>
        {done && (
          <span className="rounded-full border border-green-400/40 bg-green-500/10 px-3 py-1 text-[11px] font-bold text-green-300">
            COMPLETED
          </span>
        )}
      </div>
      <p className="mb-4 text-sm leading-7 text-gray-200 md:text-base">
        From the sample email, select every observation that is a useful Indicator of
        Compromise for blocking and hunting. Then check your answer.
      </p>

      <div className="grid gap-2 sm:grid-cols-2">
        {iocItems.map((item, i) => {
          const on = selected.includes(i);
          const right = item.isIoc === on;
          const style = !checked
            ? on
              ? "border-fuchsia-400/60 bg-fuchsia-500/10"
              : "border-white/10 hover:border-fuchsia-400/40"
            : right
            ? "border-green-400/50 bg-green-500/10"
            : "border-red-400/50 bg-red-500/10";
          return (
            <button
              key={item.text}
              type="button"
              onClick={() => toggle(i)}
              aria-pressed={on}
              className={`rounded-lg border p-3 text-left transition ${style}`}
            >
              <span className="flex items-start gap-2">
                {checked ? (
                  right ? (
                    <CheckCircle2 size={16} className="mt-1 shrink-0 text-green-400" />
                  ) : (
                    <XCircle size={16} className="mt-1 shrink-0 text-red-400" />
                  )
                ) : (
                  <span
                    className={`mt-1 h-4 w-4 shrink-0 rounded border ${
                      on ? "border-fuchsia-300 bg-fuchsia-400" : "border-gray-500"
                    }`}
                  />
                )}
                <span className="min-w-0">
                  <span className="block break-words font-mono text-[13px] leading-6 text-gray-100">
                    {item.text}
                  </span>
                  {checked && (
                    <span className="mt-1 block text-xs leading-5 text-gray-400">
                      {item.isIoc ? "IOC: " : "Not an IOC: "}
                      {item.why}
                    </span>
                  )}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        {!checked ? (
          <button
            type="button"
            onClick={check}
            disabled={selected.length === 0}
            className="rounded-lg bg-fuchsia-400 px-4 py-2 text-sm font-bold text-black transition hover:bg-fuchsia-300 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Check my answer
          </button>
        ) : (
          <>
            <p className={`text-sm font-semibold ${perfect ? "text-green-300" : "text-amber-300"}`}>
              {perfect
                ? "Perfect extraction. These indicators are ready for blocking and hunting."
                : `${correctCount} of ${iocItems.length} correct. Read the notes and try again.`}
            </p>
            {!perfect && (
              <button
                type="button"
                onClick={() => {
                  setChecked(false);
                  setSelected([]);
                }}
                className="inline-flex items-center gap-1 rounded-lg border border-white/15 px-3 py-1.5 text-xs font-semibold text-gray-200 hover:bg-white/5"
              >
                <RotateCcw size={13} /> Try again
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function ScenarioCard({
  scenario,
  done,
  onPass,
}: {
  scenario: (typeof scenarios)[number];
  done: boolean;
  onPass: () => void;
}) {
  return (
    <article
      id={scenario.id}
      className="m9-card scroll-mt-24 overflow-hidden rounded-2xl border border-white/10 bg-[#171b22]"
    >
      <div className="border-b border-white/10 bg-gradient-to-br from-[#14283a] via-[#1d222b] to-[#1d222b] p-5 md:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-bold tracking-[0.2em] text-cyan-300">
              {scenario.number}
            </p>
            <h3 className="mt-1.5 text-2xl font-extrabold text-white">{scenario.title}</h3>
          </div>
          <div className="flex flex-col items-end gap-2">
            {done && (
              <span className="rounded-full border border-green-400/40 bg-green-500/10 px-3 py-1 text-xs font-bold text-green-300">
                RESOLVED
              </span>
            )}
            <SeverityMeter level={scenario.severity} />
          </div>
        </div>

        <div className="mt-5 rounded-lg border border-red-400/30 bg-black/30 p-4 font-mono text-[13px] leading-6 text-red-200">
          <span className="mr-2 inline-flex items-center gap-1 font-bold text-red-300">
            <Siren size={14} /> ALERT
          </span>
          {scenario.alert}
        </div>
      </div>

      <div className="space-y-5 p-5 md:p-7">
        <Collapse
          title="Evidence collected"
          icon={<FileSearch size={18} className="text-amber-300" />}
          defaultOpen
        >
          <ul className="space-y-2">
            {scenario.evidence.map((e) => (
              <li key={e} className="flex gap-2 text-sm leading-7 text-gray-300">
                <Search size={14} className="mt-1.5 shrink-0 text-amber-300" />
                {e}
              </li>
            ))}
          </ul>
        </Collapse>

        <MentorBubble mood={scenario.mood} text={scenario.mentor} />

        <MissionQuiz
          quiz={scenario.quiz}
          done={done}
          onPass={onPass}
          label="Analyst decision"
        />
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* PAGE                                                                */
/* ------------------------------------------------------------------ */

export default function IncidentResponsePage() {
  const [completed, setCompleted] = useState<string[]>([]);
  const [checked, setChecked] = useState<number[]>([]);
  const [openStep, setOpenStep] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        if (Array.isArray(p.completed)) {
          setCompleted(
            p.completed.filter(
              (id: unknown): id is string =>
                typeof id === "string" && missionIds.includes(id)
            )
          );
        }
        if (Array.isArray(p.checked)) {
          setChecked(
            p.checked.filter(
              (index: unknown): index is number =>
                typeof index === "number" &&
                Number.isInteger(index) &&
                index >= 0 &&
                index < checklist.length
            )
          );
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

  const total = missionIds.length;
  const done = completed.length;
  const rank = getRank(done);
  const pct = Math.round((done / total) * 100);

  const navLinks = [
    { href: "#overview", label: "01. Overview" },
    { href: "#lifecycle", label: "02. Incident Lifecycle" },
    { href: "#headers", label: "03. Email Header Analysis", id: "headers" },
    { href: "#iocs", label: "04. Indicators of Compromise", id: "ioc-lab" },
    { href: "#workflow", label: "05. Investigation Workflow", id: "workflow" },
    { href: "#response", label: "06. Contain, Eradicate, Recover", id: "containment" },
    { href: "#scenarios", label: "07. SOC Scenarios" },
    { href: "#assessment", label: "08. Final Assessment" },
    { href: "#glossary", label: "09. Glossary & Checklist" },
  ];

  return (
    <div className="m9-root min-h-screen bg-[#0f1218] text-white">
      {/* Top Navigation — consistent with Modules 07 and 08 */}
      <header className="relative z-20 border-b border-white/[0.06] bg-[#0B101A]">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 py-4 lg:px-8">
          <Link
            href="/learn"
            className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-cyan-300"
          >
            <ArrowLeft size={16} />
            Learning Center
          </Link>

          <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-cyan-300">
            <Shield size={15} />
            SECURITY AWARENESS SERIES
          </div>
        </div>
      </header>
      <style>{`
        .m9-root{background-image:radial-gradient(rgba(255,255,255,.045) 1px,transparent 1px);background-size:22px 22px}
        .m9-reveal{opacity:0;transform:translateY(22px);transition:opacity .6s ease,transform .6s ease}
        .m9-in{opacity:1;transform:none}
        .m9-card{transition:box-shadow .3s ease,border-color .3s ease}
        .m9-card:hover{border-color:rgba(34,211,238,.32);box-shadow:0 12px 32px rgba(0,0,0,.18)}
        .m9-root button:focus-visible,.m9-root a:focus-visible{outline:2px solid #22d3ee;outline-offset:3px}
        .m9-root p{ text-wrap:pretty }
        @keyframes m9float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
        .m9-float{animation:m9float 3.2s ease-in-out infinite}
        @keyframes m9glow{0%,100%{opacity:.5}50%{opacity:1}}
        .m9-glow{animation:m9glow 3s ease-in-out infinite}
        @media (prefers-reduced-motion:reduce){
          .m9-reveal{opacity:1;transform:none;transition:none}
          .m9-float,.m9-glow{animation:none}
        }
      `}</style>

      <div className="mx-auto max-w-[1440px] px-5 py-8 lg:px-8 lg:py-12">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[270px_minmax(0,1fr)]">
          {/* SIDEBAR */}
          <aside className="lg:sticky lg:top-8">
            <div className="rounded-2xl border border-white/10 bg-[#171b22]/95 p-5 backdrop-blur">
              <div className="mb-5 flex items-center gap-2">
                <Radar size={18} className="text-cyan-300" />
                <span className="text-xs font-bold uppercase tracking-widest text-gray-200">
                  Investigation Navigation
                </span>
              </div>

              <div className="mb-5 rounded-xl border border-violet-400/25 bg-violet-500/[0.07] p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-widest text-violet-200">
                    SOC Rank
                  </span>
                  <Trophy size={15} className="text-amber-300" />
                </div>
                <p className="mt-1 text-lg font-extrabold text-white">{rank.name}</p>
                <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-400 transition-all duration-700"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <p className="mt-2 text-xs text-gray-300">
                  {done} of {total} missions completed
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
                {navLinks.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm text-gray-300 transition hover:bg-white/5 hover:text-cyan-300"
                  >
                    <span>{l.label}</span>
                    {l.id && completed.includes(l.id) && (
                      <CheckCircle2 size={14} className="text-green-400" />
                    )}
                  </a>
                ))}
              </nav>

              <div className="mt-6 rounded-xl border border-cyan-400/25 bg-cyan-400/[0.06] p-4">
                <div className="mb-2 flex items-center gap-2">
                  <Lightbulb size={15} className="text-cyan-300" />
                  <span className="text-xs font-bold text-white">Learning Objective</span>
                </div>
                <p className="text-sm leading-6 text-gray-300">
                  Handle a reported phishing email like a SOC analyst, from header
                  analysis to recovery.
                </p>
              </div>
            </div>
          </aside>

          {/* MAIN */}
          <main className="min-w-0 space-y-12">
            {/* HERO */}
            <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#14283a] via-[#171d27] to-[#171d27] p-6 md:p-10">
              <div className="m9-glow pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-cyan-500/20 blur-3xl" />
              <div className="m9-glow pointer-events-none absolute -bottom-24 -left-10 h-64 w-64 rounded-full bg-violet-500/10 blur-3xl" />

              <div className="relative grid items-center gap-8 md:grid-cols-[1fr_auto]">
                <div>
                  <div className="mb-5 flex flex-wrap items-center gap-2">
                    <span className="rounded-md border border-red-400/30 bg-red-500/10 px-3 py-1.5 font-mono text-[11px] font-bold tracking-widest text-red-300">
                      MODULE 09
                    </span>
                    <span className="rounded-md border border-cyan-400/25 bg-cyan-400/5 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-cyan-300">
                      SOC Investigation Series
                    </span>
                  </div>

                  <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-gray-400">
                    Incident Handling / Email Forensics
                  </p>

                  <h1 className="max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-white md:text-6xl">
                    Phishing Incident Response
                    <span className="block bg-gradient-to-r from-cyan-300 via-sky-400 to-violet-400 bg-clip-text text-transparent">
                      &amp; SOC Investigation
                    </span>
                  </h1>

                  <p className="mt-5 max-w-2xl text-base leading-8 text-gray-300 md:text-lg">
                    A phishing email has been reported. Learn how a SOC analyst reads
                    the headers, checks SPF, DKIM and DMARC, extracts indicators,
                    scopes the campaign and contains the damage, then practise on
                    five realistic cases.
                  </p>

                  <div className="mt-5 max-w-xl rounded-xl border border-white/10 bg-black/20 p-4">
                    <div className="mb-2 flex items-center justify-between gap-3 text-xs">
                      <span className="font-semibold text-gray-300">Mission progress</span>
                      <span className="font-bold tabular-nums text-white">
                        {done}/{total} completed · {pct}%
                      </span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-400 transition-all duration-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <a
                      href="#overview"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 px-6 py-3.5 text-sm font-bold text-black shadow-[0_0_24px_rgba(34,211,238,0.3)] transition hover:brightness-110"
                    >
                      Start Investigation
                      <ArrowRight size={16} />
                    </a>
                    <a
                      href="#headers"
                      className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-6 py-3.5 text-sm font-semibold text-gray-200 transition hover:bg-white/5"
                    >
                      Header Lab
                      <MailSearch size={16} />
                    </a>
                  </div>
                </div>

                <div className="mx-auto flex max-w-[260px] flex-col items-center gap-3">
                  <Mentor mood="serious" size={170} />
                  <div className="rounded-2xl rounded-tr-sm border border-white/10 bg-[#1d222b] px-4 py-3 text-center">
                    <p className="text-sm leading-6 text-gray-200">
                      <b className="text-cyan-300">RAV</b> here. A phishing report just
                      landed in our queue. Let&apos;s investigate it together, analyst.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* SAFETY NOTICE */}
            <div className="flex items-start gap-3 rounded-xl border border-amber-400/25 bg-amber-400/[0.05] p-5">
              <AlertTriangle size={20} className="mt-0.5 shrink-0 text-amber-300" />
              <div>
                <p className="text-sm font-bold text-amber-300">Training environment only</p>
                <p className="mt-1 text-sm leading-7 text-gray-300">
                  Every email, domain, IP address and hash in this module is fictional.
                  Domains use the reserved <span className="font-mono">.example</span> suffix
                  and IPs come from documentation-only ranges. Nothing here collects data or
                  links to a live site. In real investigations, never click suspicious links
                  or open attachments on a normal workstation.
                </p>
                <p className="mt-1 text-sm leading-7 text-gray-400">
                  বাংলা: এই মডিউলের সব ইমেইল, ডোমেইন, IP ও hash কাল্পনিক। বাস্তব তদন্তে
                  সন্দেহজনক লিংক বা attachment সাধারণ কম্পিউটারে কখনো খুলবেন না।
                </p>
              </div>
            </div>

            {/* 01 OVERVIEW */}
            <Reveal>
              <section id="overview" className="scroll-mt-24">
                <SectionHeading
                  number="01"
                  eyebrow="Foundation"
                  title="What Is a Phishing Incident?"
                  description="A phishing email becomes an incident when it reaches users and creates risk: a click, a submitted password, an opened attachment, or simply many inboxes holding a dangerous lure. The SOC's job is to find out which, and to act fast."
                />

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {[
                    { icon: Siren, title: "Delivered", text: "Lure reached inboxes. Remove it before anyone interacts." },
                    { icon: Link2, title: "Clicked", text: "A user visited the link. Check what the page did." },
                    { icon: KeyRound, title: "Credentials Entered", text: "Assume the account is compromised and secure it." },
                    { icon: ShieldAlert, title: "Code Executed", text: "An attachment ran. Treat the endpoint as infected." },
                  ].map((item, i) => (
                    <div
                      key={item.title}
                      className="rounded-xl border border-white/10 bg-[#171b22] p-5 transition hover:-translate-y-1 hover:border-cyan-400/40 hover:shadow-[0_0_24px_rgba(34,211,238,0.1)]"
                    >
                      <div className="flex items-center justify-between">
                        <item.icon size={24} className="text-cyan-300" />
                        <span className="font-mono text-[10px] font-bold text-gray-500">
                          IMPACT {i + 1}
                        </span>
                      </div>
                      <h3 className="mt-4 text-base font-bold text-white">{item.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-gray-400">{item.text}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-5">
                  <MentorBubble
                    mood="curious"
                    text="Severity grows with user interaction. A delivered email is a cleanup job; executed code is an emergency. Always ask: how far did this get?"
                  />
                </div>
              </section>
            </Reveal>

            {/* 02 LIFECYCLE */}
            <Reveal>
              <section id="lifecycle" className="scroll-mt-24">
                <SectionHeading
                  number="02"
                  eyebrow="Incident Handling Framework"
                  title="The Incident Response Lifecycle"
                  description="Based on the incident handling phases described in NIST SP 800-61. Real incidents loop between detection, containment and eradication as new evidence appears."
                />

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {lifecycle.map((phase) => (
                    <div
                      key={phase.step}
                      className="rounded-xl border border-white/10 bg-[#171b22] p-5 transition hover:border-violet-400/40"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-2xl font-extrabold text-cyan-300/80">
                          {phase.step}
                        </span>
                        <phase.icon size={20} className="text-violet-300" />
                      </div>
                      <h3 className="mt-2 text-base font-bold text-white">{phase.title}</h3>
                      <p className="text-xs font-semibold text-amber-300">{phase.bangla}</p>
                      <p className="mt-2 text-sm leading-6 text-gray-400">{phase.text}</p>
                    </div>
                  ))}
                </div>
              </section>
            </Reveal>

            {/* 03 HEADERS */}
            <Reveal>
              <section id="headers" className="scroll-mt-24 space-y-6">
                <SectionHeading
                  number="03"
                  eyebrow="Email Forensics"
                  title="Email Header Analysis"
                  description="Headers record where a message came from and how receiving servers judged it. Click each field of the reported email below to see what RAV notices."
                />

                <HeaderLab />

                <div className="grid gap-4 md:grid-cols-3">
                  {authChecks.map((c) => (
                    <div key={c.name} className="rounded-xl border border-white/10 bg-[#171b22] p-5">
                      <p className={`font-mono text-xl font-extrabold ${c.color}`}>{c.name}</p>
                      <p className="mt-1 text-xs text-gray-500">{c.full}</p>
                      <p className="mt-1 text-xs font-semibold text-amber-300">{c.bangla}</p>
                      <p className="mt-3 text-sm leading-6 text-gray-300">
                        <span className="font-semibold text-white">Checks: </span>
                        {c.checks}
                      </p>
                      <p className="mt-3 rounded-lg border border-red-400/20 bg-red-500/[0.06] p-3 text-sm leading-6 text-gray-300">
                        <span className="font-semibold text-red-300">Analyst trap: </span>
                        {c.trap}
                      </p>
                    </div>
                  ))}
                </div>

                <ReceivedChain />

                <MissionQuiz
                  quiz={missionQuizzes.headers}
                  done={completed.includes("headers")}
                  onPass={() => markDone("headers")}
                />
              </section>
            </Reveal>

            {/* 04 IOCS */}
            <Reveal>
              <section id="iocs" className="scroll-mt-24 space-y-6">
                <SectionHeading
                  number="04"
                  eyebrow="Threat Indicators"
                  title="Indicators of Compromise (IOCs)"
                  description="IOCs are the observable fingerprints of an attack. Once extracted, they let you find every affected mailbox, block the campaign and hunt for related activity."
                />

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {[
                    { icon: MailSearch, title: "Email", items: "Sender, Reply-To, subject, Message-ID" },
                    { icon: Network, title: "Network", items: "Sending IPs, domains, URLs" },
                    { icon: Hash, title: "File", items: "Attachment names and SHA-256 hashes" },
                    { icon: KeyRound, title: "Identity", items: "Unusual sign-ins, new MFA devices, inbox rules" },
                  ].map((c) => (
                    <div key={c.title} className="rounded-xl border border-white/10 bg-[#171b22] p-5">
                      <c.icon size={22} className="text-cyan-300" />
                      <h3 className="mt-3 text-base font-bold text-white">{c.title} IOCs</h3>
                      <p className="mt-2 text-sm leading-6 text-gray-400">{c.items}</p>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/[0.05] p-5">
                  <p className="flex items-center gap-2 text-base font-bold text-cyan-300">
                    <Sparkles size={16} /> Defang before you share
                  </p>
                  <p className="mt-2 text-sm leading-7 text-gray-300">
                    Write malicious links so nobody can click them by accident:{" "}
                    <span className="font-mono text-gray-100">https://bad.example</span> becomes{" "}
                    <span className="font-mono text-gray-100">hxxps://bad[.]example</span>.
                  </p>
                  <p className="mt-1 text-sm leading-7 text-gray-400">
                    বাংলা: রিপোর্ট বা চ্যাটে লিংক শেয়ার করার আগে সেটিকে defang করুন, যাতে
                    কেউ ভুল করে ক্লিক না করে।
                  </p>
                </div>

                <IocLab done={completed.includes("ioc-lab")} onPass={() => markDone("ioc-lab")} />
              </section>
            </Reveal>

            {/* 05 WORKFLOW */}
            <Reveal>
              <section id="workflow" className="scroll-mt-24 space-y-6">
                <SectionHeading
                  number="05"
                  eyebrow="Analyst Playbook"
                  title="The Investigation Workflow"
                  description="A repeatable playbook keeps the investigation consistent under pressure. Select each step to see what it involves and which evidence it relies on."
                />

                <div className="space-y-2">
                  {workflow.map((step, i) => {
                    const open = openStep === i;
                    return (
                      <div
                        key={step.title}
                        className={`rounded-xl border transition ${
                          open ? "border-cyan-400/40 bg-cyan-400/[0.05]" : "border-white/10 bg-[#171b22]"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setOpenStep(open ? -1 : i)}
                          aria-expanded={open}
                          className="flex w-full items-center gap-4 p-4 text-left"
                        >
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-400/10 font-mono text-xs font-bold text-cyan-300">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <step.icon size={18} className="shrink-0 text-violet-300" />
                          <span className="flex-1 text-base font-semibold text-white">{step.title}</span>
                          <ChevronDown
                            size={18}
                            className={`text-gray-400 transition-transform ${open ? "rotate-180" : ""}`}
                          />
                        </button>
                        {open && (
                          <div className="px-4 pb-4 pl-[4.25rem]">
                            <p className="text-sm leading-7 text-gray-300">{step.text}</p>
                            <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-amber-300">
                              Evidence: <span className="normal-case tracking-normal text-gray-400">{step.evidence}</span>
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                <MissionQuiz
                  quiz={missionQuizzes.workflow}
                  done={completed.includes("workflow")}
                  onPass={() => markDone("workflow")}
                />
              </section>
            </Reveal>

            {/* 06 RESPONSE */}
            <Reveal>
              <section id="response" className="scroll-mt-24 space-y-6">
                <SectionHeading
                  number="06"
                  eyebrow="Response Actions"
                  title="Containment, Eradication & Recovery"
                  description="Containment limits damage now, eradication removes the attacker's foothold, and recovery returns users and systems to normal with extra monitoring."
                />

                <div className="grid gap-4 lg:grid-cols-3">
                  {responsePhases.map((phase) => (
                    <div key={phase.title} className={`rounded-xl border p-5 ${phase.tone}`}>
                      <div className="flex items-center gap-2">
                        <phase.icon size={20} className={phase.accent} />
                        <h3 className="text-lg font-bold text-white">{phase.title}</h3>
                      </div>
                      <p className={`mt-1 text-xs font-bold uppercase tracking-wider ${phase.accent}`}>
                        {phase.tag}
                      </p>
                      <ul className="mt-4 space-y-2.5">
                        {phase.items.map((item) => (
                          <li key={item} className="flex gap-2 text-sm leading-6 text-gray-300">
                            <CheckCircle2 size={14} className={`mt-1 shrink-0 ${phase.accent}`} />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <MentorBubble
                  mood="serious"
                  text="Preserve evidence before you wipe anything. Export the original email, note timestamps, and capture logs first. You can't investigate what you've already deleted."
                />

                <MissionQuiz
                  quiz={missionQuizzes.containment}
                  done={completed.includes("containment")}
                  onPass={() => markDone("containment")}
                />
              </section>
            </Reveal>

            {/* 07 SCENARIOS */}
            <section id="scenarios" className="scroll-mt-24 space-y-8">
              <Reveal>
                <SectionHeading
                  number="07"
                  eyebrow="Hands-On Practice"
                  title="SOC Analyst Scenarios"
                  description="Five fictional alerts from a training SOC queue. Review the evidence, listen to RAV and make the call. Each correct decision resolves the case."
                />
              </Reveal>

              {scenarios.map((s) => (
                <Reveal key={s.id}>
                  <ScenarioCard
                    scenario={s}
                    done={completed.includes(s.id)}
                    onPass={() => markDone(s.id)}
                  />
                </Reveal>
              ))}

              {done === total && (
                <div className="rounded-2xl border border-cyan-400/40 bg-gradient-to-r from-cyan-400/10 to-violet-500/10 p-6 text-center">
                  <Trophy size={30} className="mx-auto text-amber-300" />
                  <p className="mt-2 text-xl font-extrabold text-white">
                    All missions complete. You&apos;re an Incident Responder!
                  </p>
                  <p className="mt-1 text-sm text-gray-300">
                    Take the final assessment below to test everything together.
                  </p>
                </div>
              )}
            </section>

            {/* 08 ASSESSMENT */}
            <Reveal>
              <section id="assessment" className="scroll-mt-24">
                <IncidentResponseQuiz />
              </section>
            </Reveal>

            {/* 09 GLOSSARY + CHECKLIST */}
            <Reveal>
              <section id="glossary" className="scroll-mt-24">
                <SectionHeading
                  number="09"
                  eyebrow="Technical Vocabulary"
                  title="Incident Response Glossary"
                  description="Key terms you'll meet in every phishing investigation."
                />

                <div className="grid gap-3 md:grid-cols-2">
                  {terms.map((item) => (
                    <div
                      key={item.term}
                      className="rounded-xl border border-white/10 bg-[#171b22] p-5 transition hover:-translate-y-0.5 hover:border-cyan-400/40"
                    >
                      <h3 className="text-base font-bold text-white">{item.term}</h3>
                      <p className="mt-1 text-sm font-semibold text-amber-300">{item.bangla}</p>
                      <p className="mt-3 text-sm leading-7 text-gray-400">{item.description}</p>
                    </div>
                  ))}
                </div>
              </section>
            </Reveal>

            <Reveal>
              <section id="analyst-checklist" className="scroll-mt-24">
                <div className="rounded-2xl border border-white/10 bg-[#171b22] p-5 md:p-7">
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <ListChecks size={22} className="text-cyan-300" />
                      <h3 className="text-lg font-bold text-white">
                        Phishing Incident Response Checklist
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
                              : "border-white/10 hover:border-cyan-400/40"
                          }`}
                        >
                          <CheckCircle2
                            size={18}
                            className={`mt-0.5 shrink-0 ${on ? "text-green-400" : "text-gray-600"}`}
                          />
                          <span
                            className={`text-sm leading-6 md:text-base ${
                              on ? "font-medium text-green-100" : "text-gray-200"
                            }`}
                          >
                            {item}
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
              <section className="rounded-2xl border border-cyan-400/25 bg-gradient-to-br from-[#14283a] to-[#1a1c20] p-6 md:p-8">
                <div className="flex items-center gap-3">
                  <ShieldCheck size={24} className="text-cyan-300" />
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
                    Final Analyst Perspective
                  </p>
                </div>

                <h2 className="mt-5 text-2xl font-extrabold text-white md:text-3xl">
                  Fast, careful and documented.
                </h2>

                <p className="mt-4 text-sm leading-8 text-gray-300 md:text-base">
                  Good phishing response balances speed with evidence. Remove the
                  threat quickly, but understand its scope first, preserve what you
                  find, and leave a clear record so the next analyst and the next
                  incident benefit from your work. And always thank the person who
                  reported it: every report makes the organization safer.
                </p>

                <p className="mt-3 text-sm leading-8 text-gray-400 md:text-base">
                  বাংলা: দ্রুত ব্যবস্থা নিন, কিন্তু আগে evidence সংরক্ষণ করুন এবং পুরো
                  ঘটনার পরিধি বুঝুন। যিনি phishing রিপোর্ট করেছেন তাকে ধন্যবাদ দিন,
                  কারণ প্রতিটি রিপোর্ট প্রতিষ্ঠানকে আরও নিরাপদ করে।
                </p>
              </section>
            </Reveal>

            {/* NAV */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-7">
              <Link
                href="/learn/social-engineering/case-studies"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-5 py-3 text-sm font-semibold text-gray-200 transition hover:bg-white/5"
              >
                <ArrowLeft size={16} />
                Module 08
              </Link>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/learn"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-5 py-3 text-sm font-semibold text-gray-200 transition hover:bg-white/5"
                >
                  Back to Curriculum
                </Link>
                <Link
                  href="/learn/social-engineering/phishing-defense"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 px-5 py-3 text-sm font-bold text-black transition hover:brightness-110"
                >
                  Module 10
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
