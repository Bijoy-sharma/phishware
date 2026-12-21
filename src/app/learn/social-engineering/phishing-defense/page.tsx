"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BellRing,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Eye,
  FileSearch,
  Filter,
  Fingerprint,
  Globe,
  GraduationCap,
  HeartHandshake,
  KeyRound,
  Layers,
  Lightbulb,
  Link2,
  ListChecks,
  Lock,
  LockOpen,
  MailCheck,
  MailWarning,
  Megaphone,
  MonitorSmartphone,
  PhoneCall,
  RotateCcw,
  Search,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Siren,
  Sparkles,
  Trophy,
  Users,
  XCircle,
  Zap,
} from "lucide-react";
import DefenseQuiz from "@/components/learn/DefenseQuiz";

/* ------------------------------------------------------------------ */
/* DATA                                                                */
/* Every company, person, domain and URL on this page is fictional.    */
/* Domains use the reserved .example TLD (RFC 2606). Nothing here is a */
/* live link, and nothing on this page collects or sends any data.     */
/* ------------------------------------------------------------------ */

type Mood = "curious" | "shocked" | "serious" | "proud";

type QuizData = {
  q: string;
  options: string[];
  answer: number;
  why: string;
};

const layers = [
  {
    step: "01",
    title: "Email Gateway",
    bangla: "ইমেইল ফিল্টারিং",
    text: "Filters spam, malware and known-bad links, sandboxes attachments and tags external senders before mail reaches the inbox.",
    icon: Filter,
  },
  {
    step: "02",
    title: "Sender Authentication",
    bangla: "প্রেরক যাচাই (SPF, DKIM, DMARC)",
    text: "SPF, DKIM and an enforced DMARC policy stop attackers from sending mail that claims to come from your exact domain.",
    icon: MailCheck,
  },
  {
    step: "03",
    title: "Trained People",
    bangla: "সচেতন ব্যবহারকারী",
    text: "Users who pause, inspect links and verify unusual requests through a second channel catch lures that technology misses.",
    icon: Users,
  },
  {
    step: "04",
    title: "Browser & Endpoint",
    bangla: "ব্রাউজার ও ডিভাইস সুরক্ষা",
    text: "Safe-browsing warnings, DNS filtering, password-manager domain matching and endpoint protection block the click or the payload.",
    icon: MonitorSmartphone,
  },
  {
    step: "05",
    title: "Strong Identity",
    bangla: "শক্তিশালী পরিচয় যাচাই (MFA)",
    text: "Phishing-resistant MFA such as passkeys makes a stolen password far less useful to the attacker.",
    icon: Fingerprint,
  },
  {
    step: "06",
    title: "Report & Respond",
    bangla: "রিপোর্ট ও দ্রুত সাড়া",
    text: "A one-click report button and a ready SOC playbook (Module 09) turn a single report into protection for everyone.",
    icon: Siren,
  },
];

/* Fictional sample email used in the Red Flag Inspector. */
const emailParts: {
  id: string;
  label: string;
  content: string;
  flag: boolean;
  note: string;
}[] = [
  {
    id: "from",
    label: "From",
    content: '"NovaPay Security Team" <security@novapay-alerts.example>',
    flag: true,
    note: "The display name says NovaPay, but the address uses novapay-alerts.example, not the real novapay.example. Attackers rely on people reading only the display name.",
  },
  {
    id: "to",
    label: "To",
    content: "undisclosed-recipients",
    flag: true,
    note: "A message about 'your' account that was sent to a hidden list of recipients is a mass mailing, not a personal security alert.",
  },
  {
    id: "subject",
    label: "Subject",
    content: "URGENT: Your account will be suspended in 2 hours",
    flag: true,
    note: "Artificial deadlines are designed to make you act before you think. Real providers rarely give you hours to avoid losing an account.",
  },
  {
    id: "greeting",
    label: "Greeting",
    content: "Dear Valued Customer,",
    flag: true,
    note: "A generic greeting suggests the sender doesn't know your name. Your real provider normally does. (Spear phishing may use your name, so a personal greeting alone proves nothing.)",
  },
  {
    id: "body",
    label: "Body",
    content:
      "We detected unusual sign-in activity. To keep your account active, verify your identity and card details immediately.",
    flag: true,
    note: "Fear plus a request for sensitive data (card details) is a classic pattern. Legitimate security teams don't ask you to confirm card numbers by email.",
  },
  {
    id: "link",
    label: "Button",
    content: "[ Verify My Account ] → https://novapay.example.verify-session.example/login",
    flag: true,
    note: "Hovering reveals the real destination. The registrable domain is verify-session.example; 'novapay.example' is just a subdomain label the attacker added to fool you.",
  },
  {
    id: "footer",
    label: "Footer",
    content: "NovaPay Ltd · Privacy Policy · Unsubscribe",
    flag: false,
    note: "Footers, logos and legal text are easy to copy and appear in real and fake emails alike. They are not evidence either way.",
  },
];

/* Fictional URLs for the URL inspection lab. Real brand: novapay.example */
const urlItems: {
  url: string;
  legit: boolean;
  technique: string;
  why: string;
}[] = [
  {
    url: "https://www.novapay.example/account",
    legit: true,
    technique: "Real domain",
    why: "The registrable domain is novapay.example. www is a normal subdomain.",
  },
  {
    url: "https://novapay.example.login-check.example/signin",
    legit: false,
    technique: "Subdomain trick",
    why: "Read right to left: the domain is login-check.example. The brand name is just a subdomain label.",
  },
  {
    url: "https://n0vapay.example/signin",
    legit: false,
    technique: "Typosquatting",
    why: "The letter 'o' was replaced with the digit '0'. One character is enough to make a different domain.",
  },
  {
    url: "https://help.novapay.example/contact",
    legit: true,
    technique: "Real subdomain",
    why: "help is a subdomain of novapay.example, which the real company controls.",
  },
  {
    url: "https://novapay-secure-verify.example/",
    legit: false,
    technique: "Combosquatting",
    why: "Adding words like secure, verify or login to a brand name creates a brand-new domain owned by anyone.",
  },
  {
    url: "https://xn--nvapay-wqf.example/",
    legit: false,
    technique: "Homoglyph (punycode)",
    why: "This is how a browser can display 'nоvapay' written with a Cyrillic 'о'. It looks identical but is a different domain.",
  },
  {
    url: "https://novapay.example@203.0.113.80/login",
    legit: false,
    technique: "@ userinfo trick",
    why: "Everything before @ is treated as a user name. The browser actually goes to the IP address after the @.",
  },
  {
    url: "https://novapay.example-account.example/",
    legit: false,
    technique: "Hyphenated lookalike",
    why: "Read right to left: the registrable domain is example-account.example. The hyphen glues extra text onto 'example', so this is not novapay.example.",
  },
];

const lookalikeTechniques = [
  {
    name: "Typosquatting",
    example: "n0vapay.example · novapayy.example",
    text: "Swapped, doubled or missing characters that the eye skims past.",
  },
  {
    name: "Combosquatting",
    example: "novapay-login.example",
    text: "The real brand plus an extra word such as login, secure, support or verify.",
  },
  {
    name: "Subdomain trick",
    example: "novapay.example.secure-site.example",
    text: "The brand appears at the start of the URL, but the real domain is at the end.",
  },
  {
    name: "Homoglyphs",
    example: "nоvapay.example (Cyrillic о)",
    text: "Characters from other alphabets that look identical. Browsers may show them as xn-- punycode.",
  },
  {
    name: "TLD swap",
    example: "novapay.example → novapay.test",
    text: "Same name, different top-level domain. In the real world: .com vs .co or .net.",
  },
  {
    name: "Shortened links",
    example: "short.example/x7Qp",
    text: "URL shorteners and QR codes hide the destination until you expand or preview it.",
  },
];

const httpsMyths = [
  {
    myth: "The padlock means the site is safe.",
    fact: "The padlock means the connection is encrypted. A phishing site can encrypt your stolen password perfectly well.",
  },
  {
    myth: "Scammers can't get HTTPS certificates.",
    fact: "Free, automated certificates are available to anyone who controls a domain, including attackers with lookalike domains.",
  },
  {
    myth: "If the browser shows no warning, the site is legitimate.",
    fact: "Brand-new phishing sites often aren't on block lists yet. Warnings help, but silence is not a guarantee.",
  },
];

const dmarcStages = [
  {
    policy: "p=none",
    label: "Monitor",
    text: "Collect aggregate reports and discover every service that sends mail for your domain. Spoofed mail is still delivered.",
    tone: "border-amber-400/30 bg-amber-500/[0.06]",
    accent: "text-amber-300",
  },
  {
    policy: "p=quarantine",
    label: "Enforce gently",
    text: "Failing messages go to spam or quarantine. Teams usually stay here briefly while fixing any legitimate senders the reports reveal.",
    tone: "border-sky-400/30 bg-sky-500/[0.06]",
    accent: "text-sky-300",
  },
  {
    policy: "p=reject",
    label: "Full protection",
    text: "Receiving servers refuse mail that fails DMARC. Exact-domain spoofing of your brand is effectively blocked.",
    tone: "border-emerald-400/30 bg-emerald-500/[0.06]",
    accent: "text-emerald-300",
  },
];

const mfaMethods: {
  name: string;
  strength: 1 | 2 | 3 | 4;
  label: string;
  note: string;
}[] = [
  {
    name: "Password only",
    strength: 1,
    label: "Weak",
    note: "One stolen password gives full access.",
  },
  {
    name: "SMS / voice code",
    strength: 2,
    label: "Better",
    note: "Can be typed into a fake page and relayed, or intercepted through SIM swapping.",
  },
  {
    name: "Authenticator app (TOTP) / push with number matching",
    strength: 3,
    label: "Good",
    note: "Stops password-only attacks and push fatigue, but a real-time phishing proxy can still relay a code.",
  },
  {
    name: "Passkeys / FIDO2 security keys",
    strength: 4,
    label: "Phishing-resistant",
    note: "Cryptographically bound to the real website's domain. A lookalike site cannot use them.",
  },
];

const emailControls = [
  {
    icon: Filter,
    title: "Secure email gateway",
    text: "Reputation checks, spam and malware filtering, attachment sandboxing and blocking of known-bad domains.",
  },
  {
    icon: Link2,
    title: "Time-of-click URL protection",
    text: "Links are rewritten or rechecked when clicked, so a page that turns malicious after delivery can still be blocked.",
  },
  {
    icon: MailWarning,
    title: "External sender banner",
    text: "A visible 'External' tag warns users when a message that looks internal actually came from outside.",
  },
  {
    icon: ShieldAlert,
    title: "Impersonation detection",
    text: "Flags display names that match executives or partners, and newly registered lookalike domains.",
  },
];

const browserControls = [
  {
    icon: Globe,
    title: "Safe-browsing warnings",
    text: "Modern browsers show a full-page warning for sites on phishing block lists. Never click through it.",
  },
  {
    icon: KeyRound,
    title: "Password manager autofill",
    text: "It only fills on the exact saved domain. If it stays silent on a familiar page, check the URL.",
  },
  {
    icon: Filter,
    title: "Protective DNS",
    text: "DNS filtering blocks known malicious and newly registered domains for every device on the network.",
  },
  {
    icon: ShieldCheck,
    title: "Updates & endpoint protection",
    text: "Patched browsers and endpoint protection reduce the damage if a malicious file or page gets through.",
  },
];

const habits = [
  {
    letter: "S",
    title: "Stop",
    bangla: "থামুন",
    text: "Urgency, fear or excitement is a cue to slow down, not speed up.",
  },
  {
    letter: "L",
    title: "Look",
    bangla: "ভালো করে দেখুন",
    text: "Check the real sender address, hover over links, and read the domain from right to left.",
  },
  {
    letter: "V",
    title: "Verify",
    bangla: "অন্য মাধ্যমে যাচাই করুন",
    text: "Contact the person or company through a number or bookmark you already trust, never the one in the message.",
  },
  {
    letter: "R",
    title: "Report",
    bangla: "রিপোর্ট করুন",
    text: "Use the Report Phishing button, even if you already clicked. Speed matters more than embarrassment.",
  },
];

const programSteps = [
  {
    icon: Search,
    title: "Assess",
    text: "Understand your risks: which roles handle payments, data or admin access, and what attacks target them.",
  },
  {
    icon: GraduationCap,
    title: "Train",
    text: "Short, role-based lessons like this series, repeated through the year instead of one long annual video.",
  },
  {
    icon: MailWarning,
    title: "Simulate (ethically)",
    text: "Run announced-in-policy phishing simulations with HR and leadership approval. Teach, don't trap or shame.",
  },
  {
    icon: BarChart3,
    title: "Measure",
    text: "Track report rate, time-to-report and repeat clicks. Look for trends, not individual blame.",
  },
  {
    icon: Megaphone,
    title: "Reinforce",
    text: "Share real (sanitised) examples, celebrate good reports, and feed lessons back into technical controls.",
  },
];

const missionQuizzes: Record<"dmarc" | "mfa" | "culture" | "program", QuizData> = {
  dmarc: {
    q: "Brightline's domain has DMARC p=none. Attackers send emails with From: ceo@brightline.example to staff and customers. What does p=none do with those emails?",
    options: [
      "Rejects them at the receiving server",
      "Delivers them normally and only reports the failures to the domain owner",
      "Moves them all to the spam folder",
      "Deletes the attacker's domain",
    ],
    answer: 1,
    why: "p=none is monitoring mode. It produces reports but asks receivers to take no action, so spoofed mail can still be delivered. Enforcement needs p=quarantine or p=reject.",
  },
  mfa: {
    q: "An attacker runs a fake login page that forwards whatever the victim types to the real site in real time. Which MFA method still protects the account?",
    options: [
      "SMS code",
      "Authenticator app code",
      "Passkey bound to the real domain",
      "A longer password",
    ],
    answer: 2,
    why: "Codes can be typed into the fake page and relayed. A passkey only signs for the real domain it was created for, so the lookalike site gets nothing usable.",
  },
  culture: {
    q: "Nadia realises she clicked a suspicious link 20 minutes ago and is embarrassed. What should she do?",
    options: [
      "Report it immediately using the Report button or security contact",
      "Delete the email and hope nothing happens",
      "Wait until the end of the week to see if anything breaks",
      "Forward the link to a colleague to test it",
    ],
    answer: 0,
    why: "Early reports let the security team reset credentials, block the domain and pull the email from other inboxes. Every minute counts, and a healthy culture thanks the reporter.",
  },
  program: {
    q: "After a simulation, leadership wants to publish a list of everyone who clicked. What does RAV recommend instead?",
    options: [
      "Publish the list, because shame is a strong teacher",
      "Stop running simulations entirely",
      "Fire repeat clickers immediately",
      "Share aggregate results, offer just-in-time training, and celebrate people who reported",
    ],
    answer: 3,
    why: "Public shaming makes people hide mistakes and resent security. Aggregate metrics, supportive follow-up training and recognition for reporters build lasting habits.",
  },
};

const scenarios: {
  id: string;
  number: string;
  title: string;
  layer: string;
  situation: string;
  evidence: string[];
  mood: Mood;
  mentor: string;
  quiz: QuizData;
}[] = [
  {
    id: "case-delivery",
    number: "CASE 01",
    title: "The Parcel Text",
    layer: "Recognition",
    situation:
      "SMS to a personal phone: 'Your parcel is on hold. Pay a 1.99 redelivery fee at https://parcel-redeliver.example within 24 hours.'",
    evidence: [
      "You are not expecting a delivery.",
      "The courier's real domain is swiftship.example, not parcel-redeliver.example.",
      "The message asks for card details to pay a tiny fee.",
    ],
    mood: "curious",
    mentor:
      "Tiny fees are bait. The goal isn't the 1.99, it's your full card number. What's the safe move?",
    quiz: {
      q: "What is the safest response?",
      options: [
        "Tap the link and pay, it's only 1.99",
        "Reply STOP to the message",
        "Don't tap. Check the courier's official app or website you open yourself, then report and delete the text",
        "Forward it to friends to warn them, with the link intact",
      ],
      answer: 2,
      why: "Go to the source independently. Replying confirms your number is active, and forwarding a live link spreads the risk.",
    },
  },
  {
    id: "case-lookalike",
    number: "CASE 02",
    title: "The Perfect Login Page",
    layer: "URL inspection",
    situation:
      "A shared-document email leads to a sign-in page that looks exactly like Brightline's portal. It has a padlock. The address bar shows brightline.example.docs-share.example.",
    evidence: [
      "Valid HTTPS certificate issued to docs-share.example.",
      "Password manager does not offer to autofill.",
      "Brightline's real portal is portal.brightline.example.",
    ],
    mood: "shocked",
    mentor:
      "Pixel-perfect pages are cheap to copy. The padlock, the logo, the layout: none of them tell you who owns the domain.",
    quiz: {
      q: "Which clue proves this page is not Brightline's?",
      options: [
        "The page has a padlock",
        "The registrable domain is docs-share.example, and the password manager stays silent",
        "The logo looks slightly blurry",
        "The page loaded quickly",
      ],
      answer: 1,
      why: "Reading the domain right to left shows docs-share.example owns this page. The password manager's silence confirms the mismatch. The padlock only means encryption.",
    },
  },
  {
    id: "case-spoof",
    number: "CASE 03",
    title: "The CEO Who Never Sent It",
    layer: "Email authentication",
    situation:
      "Customers report emails from 'ceo@brightline.example' asking them to update bank details for future invoices. Brightline's DMARC record is v=DMARC1; p=none.",
    evidence: [
      "Authentication-Results on a sample: spf=fail, dkim=none, dmarc=fail.",
      "Messages were still delivered to customer inboxes.",
      "DMARC aggregate reports show three legitimate services sending for the domain.",
    ],
    mood: "serious",
    mentor:
      "Our own domain is being used against our customers. Monitoring told us it's happening; now we need enforcement.",
    quiz: {
      q: "What is the right long-term fix?",
      options: [
        "Authenticate the three legitimate services with SPF/DKIM, then move DMARC to p=quarantine and then p=reject",
        "Remove the DMARC record so it stops failing",
        "Change the CEO's email address",
        "Ask customers to block all mail from brightline.example",
      ],
      answer: 0,
      why: "Enforcement only works once every legitimate sender passes. Fix them using the reports, then step up to quarantine and reject so spoofed mail is refused.",
    },
  },
  {
    id: "case-push",
    number: "CASE 04",
    title: "Midnight Push Storm",
    layer: "Identity",
    situation:
      "Rahim gets 14 MFA push notifications at 00:40. A message then arrives: 'IT here, approve the prompt so we can finish maintenance.'",
    evidence: [
      "Rahim did not try to sign in.",
      "Sign-in attempts come from an unfamiliar location.",
      "The organization uses simple approve/deny push without number matching.",
    ],
    mood: "shocked",
    mentor:
      "This is MFA fatigue. The attacker already has the password and is betting Rahim will tap Approve just to make it stop.",
    quiz: {
      q: "What should Rahim and the organization do?",
      options: [
        "Approve once so the notifications stop",
        "Ignore it and go back to sleep",
        "Turn off MFA for Rahim",
        "Deny, report it, change the password, and move to number matching or passkeys",
      ],
      answer: 3,
      why: "Unexpected prompts mean the password is already known. Deny and report, reset the password, and upgrade to number matching or phishing-resistant passkeys.",
    },
  },
];

const terms = [
  {
    term: "Defense in Depth",
    bangla: "স্তরভিত্তিক সুরক্ষা",
    description: "Using several independent security layers so one failure doesn't lead to compromise.",
  },
  {
    term: "Registrable Domain",
    bangla: "মূল ডোমেইন",
    description: "The part of a host name an organization actually registers, such as novapay.example. Read URLs right to left to find it.",
  },
  {
    term: "Typosquatting / Combosquatting",
    bangla: "নকল ডোমেইন",
    description: "Registering misspelled or brand-plus-word domains to impersonate a real organization.",
  },
  {
    term: "Homoglyph / Punycode",
    bangla: "দেখতে একই রকম অক্ষর",
    description: "Look-alike characters from other alphabets. Punycode (xn--) is how such internationalised domains are encoded.",
  },
  {
    term: "DMARC Enforcement",
    bangla: "DMARC নীতি প্রয়োগ",
    description: "Moving a DMARC policy from p=none to p=quarantine or p=reject so spoofed mail is actually blocked.",
  },
  {
    term: "Phishing-Resistant MFA",
    bangla: "ফিশিং-প্রতিরোধী MFA",
    description: "Authentication such as passkeys or FIDO2 keys that is bound to the real site and cannot be relayed by a fake one.",
  },
  {
    term: "MFA Fatigue",
    bangla: "বারবার MFA অনুরোধ",
    description: "Flooding a user with push prompts hoping they approve one. Countered by number matching and passkeys.",
  },
  {
    term: "Report Rate",
    bangla: "রিপোর্ট করার হার",
    description: "The share of recipients who report a phishing or simulated email. A key measure of security culture.",
  },
];

const checklist = [
  "I check the real sender address, not just the display name",
  "I hover over links and read the domain right to left",
  "I don't trust the padlock alone",
  "I verify unusual requests through a channel I already trust",
  "I use a password manager and notice when it won't autofill",
  "I use passkeys or app-based MFA wherever possible",
  "I never approve an MFA prompt I didn't start",
  "I report suspicious messages, even after a mistake",
];

const missionIds = [
  "email-lab",
  "url-lab",
  "dmarc",
  "mfa",
  "culture",
  "program",
  ...scenarios.map((s) => s.id),
];

const ranks = [
  { min: 0, name: "Recruit" },
  { min: 3, name: "Phish Spotter" },
  { min: 6, name: "Defense Builder" },
  { min: 10, name: "Security Champion" },
];

function getRank(done: number) {
  let r = ranks[0];
  for (const x of ranks) if (done >= x.min) r = x;
  return r;
}

const STORE_KEY = "phishaware-module10-progress-v1";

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
    <div ref={ref} className={seen ? "m10-reveal m10-in" : "m10-reveal"}>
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
      aria-label={`RAV the security mentor looking ${mood}`}
      className="m10-float shrink-0"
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
          RAV, your security mentor
        </p>
        <p className="text-sm leading-7 text-gray-200 md:text-base">{text}</p>
      </div>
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
        <span className="font-mono text-xs font-bold tracking-widest text-emerald-300">
          {number}
        </span>
        <span className="h-px w-10 bg-emerald-400/40" />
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

/* ------------------------------------------------------------------ */
/* INTERACTIVE LABS                                                    */
/* ------------------------------------------------------------------ */

function EmailInspector({ done, onPass }: { done: boolean; onPass: () => void }) {
  const [found, setFound] = useState<string[]>([]);
  const [active, setActive] = useState<string | null>(null);
  const flagged = emailParts.filter((p) => p.flag);
  const foundFlags = flagged.filter((p) => found.includes(p.id)).length;
  const current = emailParts.find((p) => p.id === active) ?? null;

  const inspect = (id: string) => {
    setActive(id);
    if (found.includes(id)) return;
    const next = [...found, id];
    setFound(next);
    if (flagged.every((p) => next.includes(p.id))) onPass();
  };

  return (
    <div className="rounded-xl border border-fuchsia-500/25 bg-fuchsia-500/[0.05] p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Eye size={18} className="text-fuchsia-300" />
          <h4 className="text-base font-bold text-white">Red Flag Inspector</h4>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-full border border-white/15 px-3 py-1 text-[11px] font-bold text-gray-200">
            {foundFlags} / {flagged.length} red flags
          </span>
          {done && (
            <span className="rounded-full border border-green-400/40 bg-green-500/10 px-3 py-1 text-[11px] font-bold text-green-300">
              COMPLETED
            </span>
          )}
        </div>
      </div>
      <p className="mb-4 text-sm leading-7 text-gray-200 md:text-base">
        Click each part of this fictional email to inspect it. Find every red flag.
        Not every part is suspicious.
      </p>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0b0f15]">
          <div className="flex items-center justify-between border-b border-white/10 bg-[#141922] px-4 py-2.5">
            <span className="font-mono text-[11px] font-bold tracking-widest text-gray-400">
              INBOX · TRAINING SAMPLE
            </span>
            <span className="text-[10px] text-gray-500">Links are disabled</span>
          </div>
          <div className="space-y-1 p-2">
            {emailParts.map((part) => {
              const seen = found.includes(part.id);
              const isActive = active === part.id;
              return (
                <button
                  key={part.id}
                  type="button"
                  onClick={() => inspect(part.id)}
                  aria-pressed={isActive}
                  className={`flex w-full items-start gap-3 rounded-md px-3 py-2 text-left transition ${
                    isActive
                      ? "bg-emerald-400/10 ring-1 ring-emerald-400/50"
                      : "hover:bg-white/[0.04]"
                  }`}
                >
                  <span className="w-16 shrink-0 pt-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-gray-500">
                    {part.label}
                  </span>
                  <span
                    className={`min-w-0 flex-1 break-words text-[13px] leading-6 md:text-sm ${
                      seen ? (part.flag ? "text-red-200" : "text-gray-400") : "text-gray-200"
                    }`}
                  >
                    {part.content}
                  </span>
                  {seen &&
                    (part.flag ? (
                      <AlertTriangle size={15} className="mt-1 shrink-0 text-red-400" />
                    ) : (
                      <CheckCircle2 size={15} className="mt-1 shrink-0 text-gray-500" />
                    ))}
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#171b22] p-5 lg:sticky lg:top-8 lg:self-start">
          {current ? (
            <>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-sm font-bold text-white">{current.label}</span>
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                    current.flag
                      ? "border-red-400/40 bg-red-500/10 text-red-300"
                      : "border-gray-400/30 bg-white/5 text-gray-300"
                  }`}
                >
                  {current.flag ? "Red flag" : "Not a clue"}
                </span>
              </div>
              <p className="mt-4 text-sm leading-7 text-gray-200 md:text-base">{current.note}</p>
            </>
          ) : (
            <p className="text-sm leading-7 text-gray-400">
              Select a line of the email to see what RAV notices.
            </p>
          )}
          {found.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setFound([]);
                setActive(null);
              }}
              className="mt-5 inline-flex items-center gap-1 rounded-lg border border-white/15 px-3 py-1.5 text-xs font-semibold text-gray-200 hover:bg-white/5"
            >
              <RotateCcw size={13} /> Start over
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function UrlAnatomy() {
  return (
    <div className="rounded-xl border border-white/10 bg-[#171b22] p-5">
      <div className="mb-4 flex items-center gap-2">
        <Search size={18} className="text-emerald-300" />
        <h4 className="text-base font-bold text-white">Anatomy of a URL: read the domain right to left</h4>
      </div>
      <div className="overflow-x-auto rounded-lg border border-white/10 bg-[#0b0f15] p-4">
        <p className="whitespace-nowrap font-mono text-sm md:text-base">
          <span className="text-gray-500">https://</span>
          <span className="text-amber-300">novapay.example.login</span>
          <span className="text-gray-500">.</span>
          <span className="rounded bg-red-500/15 px-1 text-red-300">secure-check.example</span>
          <span className="text-sky-300">/account/verify</span>
          <span className="text-gray-500">?id=8812</span>
        </p>
      </div>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        <div className="rounded-lg border border-amber-400/25 bg-amber-500/[0.05] p-3">
          <p className="text-xs font-bold uppercase tracking-wider text-amber-300">Subdomain labels</p>
          <p className="mt-1 text-sm leading-6 text-gray-300">
            Chosen freely by whoever owns the domain. The brand name here is decoration.
          </p>
        </div>
        <div className="rounded-lg border border-red-400/25 bg-red-500/[0.05] p-3">
          <p className="text-xs font-bold uppercase tracking-wider text-red-300">Registrable domain</p>
          <p className="mt-1 text-sm leading-6 text-gray-300">
            The part that decides who owns the page: the last label before the top-level domain, plus the TLD.
          </p>
        </div>
        <div className="rounded-lg border border-sky-400/25 bg-sky-500/[0.05] p-3">
          <p className="text-xs font-bold uppercase tracking-wider text-sky-300">Path & query</p>
          <p className="mt-1 text-sm leading-6 text-gray-300">
            Words like /login or /verify after the first single slash prove nothing about ownership.
          </p>
        </div>
      </div>
    </div>
  );
}

function UrlLab({ done, onPass }: { done: boolean; onPass: () => void }) {
  const [verdicts, setVerdicts] = useState<Record<number, boolean>>({});
  const [checked, setChecked] = useState(false);
  const answered = Object.keys(verdicts).length;
  const correctCount = urlItems.reduce(
    (n, item, i) => n + (verdicts[i] === item.legit ? 1 : 0),
    0
  );
  const perfect = correctCount === urlItems.length;

  const check = () => {
    setChecked(true);
    if (urlItems.every((item, i) => verdicts[i] === item.legit)) onPass();
  };

  return (
    <div className="rounded-xl border border-fuchsia-500/25 bg-fuchsia-500/[0.05] p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Link2 size={18} className="text-fuchsia-300" />
          <h4 className="text-base font-bold text-white">Real or Lookalike? URL Lab</h4>
        </div>
        {done && (
          <span className="rounded-full border border-green-400/40 bg-green-500/10 px-3 py-1 text-[11px] font-bold text-green-300">
            COMPLETED
          </span>
        )}
      </div>
      <p className="mb-4 text-sm leading-7 text-gray-200 md:text-base">
        NovaPay&apos;s real domain is <span className="font-mono text-emerald-300">novapay.example</span>.
        Mark each URL as real or lookalike. These are plain text, not links.
      </p>

      <div className="space-y-2">
        {urlItems.map((item, i) => {
          const v = verdicts[i];
          const right = v === item.legit;
          return (
            <div
              key={item.url}
              className={`rounded-lg border p-3 transition ${
                !checked
                  ? "border-white/10 bg-[#11151c]"
                  : right
                  ? "border-green-400/50 bg-green-500/10"
                  : "border-red-400/50 bg-red-500/10"
              }`}
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <span className="min-w-0 break-all font-mono text-[13px] leading-6 text-gray-100">
                  {item.url}
                </span>
                <div className="flex shrink-0 gap-2">
                  {[
                    { value: true, label: "Real" },
                    { value: false, label: "Lookalike" },
                  ].map((opt) => (
                    <button
                      key={opt.label}
                      type="button"
                      disabled={checked}
                      aria-pressed={v === opt.value}
                      onClick={() => setVerdicts((s) => ({ ...s, [i]: opt.value }))}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                        v === opt.value
                          ? opt.value
                            ? "border-emerald-400/60 bg-emerald-500/15 text-emerald-200"
                            : "border-red-400/60 bg-red-500/15 text-red-200"
                          : "border-white/15 text-gray-300 hover:bg-white/5"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
              {checked && (
                <p className="mt-2 flex gap-2 text-xs leading-5 text-gray-300">
                  {right ? (
                    <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-green-400" />
                  ) : (
                    <XCircle size={14} className="mt-0.5 shrink-0 text-red-400" />
                  )}
                  <span>
                    <b className="text-white">{item.technique}.</b> {item.why}
                  </span>
                </p>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        {!checked ? (
          <>
            <button
              type="button"
              onClick={check}
              disabled={answered !== urlItems.length}
              className="rounded-lg bg-fuchsia-400 px-4 py-2 text-sm font-bold text-black transition hover:bg-fuchsia-300 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Check my answers
            </button>
            <span className="text-xs text-gray-400">
              {answered} / {urlItems.length} marked
            </span>
          </>
        ) : (
          <>
            <p className={`text-sm font-semibold ${perfect ? "text-green-300" : "text-amber-300"}`}>
              {perfect
                ? "Perfect. You read every domain like a defender."
                : `${correctCount} of ${urlItems.length} correct. Read the notes and try again.`}
            </p>
            {!perfect && (
              <button
                type="button"
                onClick={() => {
                  setChecked(false);
                  setVerdicts({});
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

function MfaLadder() {
  return (
    <div className="rounded-xl border border-white/10 bg-[#171b22] p-5">
      <div className="mb-4 flex items-center gap-2">
        <Fingerprint size={18} className="text-emerald-300" />
        <h4 className="text-base font-bold text-white">How well does each sign-in method resist phishing?</h4>
      </div>
      <div className="space-y-3">
        {mfaMethods.map((m) => (
          <div key={m.name} className="rounded-lg border border-white/10 bg-[#0f1319] p-4">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm font-bold text-white md:text-base">{m.name}</p>
              <div className="flex items-center gap-2">
                <div className="flex gap-1" aria-label={`Strength ${m.strength} of 4`}>
                  {[1, 2, 3, 4].map((n) => (
                    <span
                      key={n}
                      className={`h-2.5 w-7 rounded-sm ${
                        n <= m.strength
                          ? m.strength === 4
                            ? "bg-gradient-to-r from-emerald-400 to-teal-300"
                            : m.strength === 3
                            ? "bg-sky-400"
                            : m.strength === 2
                            ? "bg-amber-400"
                            : "bg-red-400"
                          : "bg-white/10"
                      }`}
                    />
                  ))}
                </div>
                <span
                  className={`text-[11px] font-bold uppercase tracking-wider ${
                    m.strength === 4
                      ? "text-emerald-300"
                      : m.strength === 3
                      ? "text-sky-300"
                      : m.strength === 2
                      ? "text-amber-300"
                      : "text-red-300"
                  }`}
                >
                  {m.label}
                </span>
              </div>
            </div>
            <p className="mt-2 text-sm leading-6 text-gray-400">{m.note}</p>
          </div>
        ))}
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
      className="m10-card scroll-mt-24 overflow-hidden rounded-2xl border border-white/10 bg-[#171b22]"
    >
      <div className="border-b border-white/10 bg-gradient-to-br from-[#123028] via-[#1d222b] to-[#1d222b] p-5 md:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-bold tracking-[0.2em] text-emerald-300">
              {scenario.number}
            </p>
            <h3 className="mt-1.5 text-2xl font-extrabold text-white">{scenario.title}</h3>
          </div>
          <div className="flex flex-col items-end gap-2">
            {done && (
              <span className="rounded-full border border-green-400/40 bg-green-500/10 px-3 py-1 text-xs font-bold text-green-300">
                DEFENDED
              </span>
            )}
            <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-emerald-300">
              Layer: {scenario.layer}
            </span>
          </div>
        </div>

        <div className="mt-5 rounded-lg border border-amber-400/30 bg-black/30 p-4 font-mono text-[13px] leading-6 text-amber-100">
          <span className="mr-2 inline-flex items-center gap-1 font-bold text-amber-300">
            <BellRing size={14} /> SITUATION
          </span>
          {scenario.situation}
        </div>
      </div>

      <div className="space-y-5 p-5 md:p-7">
        <Collapse
          title="What you notice"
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
          label="Your decision"
        />
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* PAGE                                                                */
/* ------------------------------------------------------------------ */

export default function PhishingDefensePage() {
  const [completed, setCompleted] = useState<string[]>([]);
  const [checked, setChecked] = useState<number[]>([]);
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
    { href: "#overview", label: "01. Defense in Depth" },
    { href: "#emails", label: "02. Recognizing Phishing Emails", id: "email-lab" },
    { href: "#websites", label: "03. Fake Websites & URLs", id: "url-lab" },
    { href: "#email-controls", label: "04. Email Filtering & DMARC", id: "dmarc" },
    { href: "#identity", label: "05. MFA, Passkeys & Browser", id: "mfa" },
    { href: "#culture", label: "06. Reporting Culture", id: "culture" },
    { href: "#program", label: "07. Awareness Program", id: "program" },
    { href: "#scenarios", label: "08. Defense Scenarios" },
    { href: "#assessment", label: "09. Final Assessment" },
    { href: "#glossary", label: "10. Glossary & Checklist" },
  ];

  return (
    <div className="m10-root min-h-screen bg-[#0f1218] text-white">
      {/* Top Navigation — consistent with Modules 07–09 */}
      <header className="relative z-20 border-b border-white/[0.06] bg-[#0B101A]">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 py-4 lg:px-8">
          <Link
            href="/learn"
            className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-emerald-300"
          >
            <ArrowLeft size={16} />
            Learning Center
          </Link>

          <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-emerald-300">
            <Shield size={15} />
            SECURITY AWARENESS SERIES
          </div>
        </div>
      </header>
      <style>{`
        .m10-root{background-image:radial-gradient(rgba(255,255,255,.045) 1px,transparent 1px);background-size:22px 22px}
        .m10-reveal{opacity:0;transform:translateY(22px);transition:opacity .6s ease,transform .6s ease}
        .m10-in{opacity:1;transform:none}
        .m10-card{transition:box-shadow .3s ease,border-color .3s ease}
        .m10-card:hover{border-color:rgba(52,211,153,.32);box-shadow:0 12px 32px rgba(0,0,0,.18)}
        .m10-root button:focus-visible,.m10-root a:focus-visible{outline:2px solid #34d399;outline-offset:3px}
        .m10-root p{ text-wrap:pretty }
        @keyframes m10float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
        .m10-float{animation:m10float 3.2s ease-in-out infinite}
        @keyframes m10glow{0%,100%{opacity:.5}50%{opacity:1}}
        .m10-glow{animation:m10glow 3s ease-in-out infinite}
        @media (prefers-reduced-motion:reduce){
          .m10-reveal{opacity:1;transform:none;transition:none}
          .m10-float,.m10-glow{animation:none}
        }
      `}</style>

      <div className="mx-auto max-w-[1440px] px-5 py-8 lg:px-8 lg:py-12">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[270px_minmax(0,1fr)]">
          {/* SIDEBAR */}
          <aside className="lg:sticky lg:top-8">
            <div className="rounded-2xl border border-white/10 bg-[#171b22]/95 p-5 backdrop-blur">
              <div className="mb-5 flex items-center gap-2">
                <Layers size={18} className="text-emerald-300" />
                <span className="text-xs font-bold uppercase tracking-widest text-gray-200">
                  Defense Navigation
                </span>
              </div>

              <div className="mb-5 rounded-xl border border-violet-400/25 bg-violet-500/[0.07] p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-widest text-violet-200">
                    Defender Rank
                  </span>
                  <Trophy size={15} className="text-amber-300" />
                </div>
                <p className="mt-1 text-lg font-extrabold text-white">{rank.name}</p>
                <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-teal-400 to-violet-400 transition-all duration-700"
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
                    className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm text-gray-300 transition hover:bg-white/5 hover:text-emerald-300"
                  >
                    <span>{l.label}</span>
                    {l.id && completed.includes(l.id) && (
                      <CheckCircle2 size={14} className="text-green-400" />
                    )}
                  </a>
                ))}
              </nav>

              <div className="mt-6 rounded-xl border border-emerald-400/25 bg-emerald-400/[0.06] p-4">
                <div className="mb-2 flex items-center gap-2">
                  <Lightbulb size={15} className="text-emerald-300" />
                  <span className="text-xs font-bold text-white">Learning Objective</span>
                </div>
                <p className="text-sm leading-6 text-gray-300">
                  Spot phishing emails and fake websites, and understand the layered
                  controls that stop them before and after a click.
                </p>
              </div>
            </div>
          </aside>

          {/* MAIN */}
          <main className="min-w-0 space-y-12">
            {/* HERO */}
            <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#123028] via-[#171d27] to-[#171d27] p-6 md:p-10">
              <div className="m10-glow pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-emerald-500/20 blur-3xl" />
              <div className="m10-glow pointer-events-none absolute -bottom-24 -left-10 h-64 w-64 rounded-full bg-violet-500/10 blur-3xl" />

              <div className="relative grid items-center gap-8 md:grid-cols-[1fr_auto]">
                <div>
                  <div className="mb-5 flex flex-wrap items-center gap-2">
                    <span className="rounded-md border border-emerald-400/30 bg-emerald-500/10 px-3 py-1.5 font-mono text-[11px] font-bold tracking-widest text-emerald-300">
                      MODULE 10
                    </span>
                    <span className="rounded-md border border-violet-400/25 bg-violet-400/5 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-violet-300">
                      Defense Series
                    </span>
                  </div>

                  <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-gray-400">
                    Detection / Prevention / Culture
                  </p>

                  <h1 className="max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-white md:text-6xl">
                    Phishing Detection
                    <span className="block bg-gradient-to-r from-emerald-300 via-teal-300 to-violet-400 bg-clip-text text-transparent">
                      &amp; Prevention
                    </span>
                  </h1>

                  <p className="mt-5 max-w-2xl text-base leading-8 text-gray-300 md:text-lg">
                    Module 09 showed how a SOC responds after a phish lands. Now we
                    build the layers that stop it first: spotting fake emails and
                    websites, email filtering and DMARC enforcement, phishing-resistant
                    MFA, browser protections, and a culture where everyone reports.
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
                        className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-violet-400 transition-all duration-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <a
                      href="#overview"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-400 px-6 py-3.5 text-sm font-bold text-black shadow-[0_0_24px_rgba(52,211,153,0.3)] transition hover:brightness-110"
                    >
                      Start Building Defenses
                      <ArrowRight size={16} />
                    </a>
                    <a
                      href="#websites"
                      className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-6 py-3.5 text-sm font-semibold text-gray-200 transition hover:bg-white/5"
                    >
                      URL Lab
                      <Link2 size={16} />
                    </a>
                  </div>
                </div>

                <div className="mx-auto flex max-w-[260px] flex-col items-center gap-3">
                  <Mentor mood="proud" size={170} />
                  <div className="rounded-2xl rounded-tr-sm border border-white/10 bg-[#1d222b] px-4 py-3 text-center">
                    <p className="text-sm leading-6 text-gray-200">
                      <b className="text-emerald-300">RAV</b> again. Responding is good,
                      but stopping the phish before it lands is better. Let&apos;s build
                      our layers.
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
                  Every company, person, email, domain and URL in this module is fictional.
                  Domains use the reserved <span className="font-mono">.example</span> suffix
                  and none of the URLs are clickable. Nothing here collects or sends data.
                  Use these skills to defend yourself and your organization only.
                </p>
                <p className="mt-1 text-sm leading-7 text-gray-400">
                  বাংলা: এই মডিউলের সব ইমেইল, ডোমেইন ও URL কাল্পনিক। এখানে কোনো তথ্য সংগ্রহ
                  করা হয় না। এই জ্ঞান শুধু নিজেকে ও প্রতিষ্ঠানকে রক্ষা করতে ব্যবহার করুন।
                </p>
              </div>
            </div>

            {/* 01 OVERVIEW */}
            <Reveal>
              <section id="overview" className="scroll-mt-24 space-y-6">
                <SectionHeading
                  number="01"
                  eyebrow="Foundation"
                  title="Defense in Depth Against Phishing"
                  description="No single control stops every phish. Like the walls, gates and guards of a castle, each layer catches what slips past the one before it. If one fails, the next still has a chance."
                />

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {layers.map((layer) => (
                    <div
                      key={layer.step}
                      className="rounded-xl border border-white/10 bg-[#171b22] p-5 transition hover:-translate-y-1 hover:border-emerald-400/40 hover:shadow-[0_0_24px_rgba(52,211,153,0.1)]"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-2xl font-extrabold text-emerald-300/80">
                          {layer.step}
                        </span>
                        <layer.icon size={20} className="text-violet-300" />
                      </div>
                      <h3 className="mt-2 text-base font-bold text-white">{layer.title}</h3>
                      <p className="text-xs font-semibold text-amber-300">{layer.bangla}</p>
                      <p className="mt-2 text-sm leading-6 text-gray-400">{layer.text}</p>
                    </div>
                  ))}
                </div>

                <MentorBubble
                  mood="curious"
                  text="Attackers only need one gap. Defenders win by making sure every gap is covered by at least two layers. Technology and people work together here."
                />
              </section>
            </Reveal>

            {/* 02 EMAILS */}
            <Reveal>
              <section id="emails" className="scroll-mt-24 space-y-6">
                <SectionHeading
                  number="02"
                  eyebrow="Detection: Email"
                  title="Recognizing Phishing Emails"
                  description="Most phishing emails combine an emotional trigger with a request: click, pay, log in or reply. Learn to check who really sent it, where the link really goes, and whether the request makes sense."
                />

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {[
                    { icon: MailWarning, title: "Sender", text: "Display name vs real address. Lookalike or free-mail domains." },
                    { icon: Zap, title: "Emotion", text: "Urgency, fear, curiosity, reward or authority pressure." },
                    { icon: Link2, title: "Links & files", text: "Hover first. Unexpected attachments, QR codes or shortened URLs." },
                    { icon: KeyRound, title: "The ask", text: "Passwords, MFA codes, payment changes, gift cards or secrecy." },
                  ].map((c) => (
                    <div key={c.title} className="rounded-xl border border-white/10 bg-[#171b22] p-5">
                      <c.icon size={22} className="text-emerald-300" />
                      <h3 className="mt-3 text-base font-bold text-white">{c.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-gray-400">{c.text}</p>
                    </div>
                  ))}
                </div>

                <EmailInspector
                  done={completed.includes("email-lab")}
                  onPass={() => markDone("email-lab")}
                />
              </section>
            </Reveal>

            {/* 03 WEBSITES */}
            <Reveal>
              <section id="websites" className="scroll-mt-24 space-y-6">
                <SectionHeading
                  number="03"
                  eyebrow="Detection: Web"
                  title="Fake Websites, Lookalike Domains & URL Inspection"
                  description="A fake login page can copy every pixel of the real one. The one thing an attacker cannot copy is the real domain name. That's why reading URLs correctly is the most valuable detection skill you can learn."
                />

                <UrlAnatomy />

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {lookalikeTechniques.map((t) => (
                    <div key={t.name} className="rounded-xl border border-white/10 bg-[#171b22] p-5">
                      <h3 className="text-base font-bold text-white">{t.name}</h3>
                      <p className="mt-2 break-words font-mono text-[13px] text-red-300">{t.example}</p>
                      <p className="mt-2 text-sm leading-6 text-gray-400">{t.text}</p>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl border border-white/10 bg-[#171b22] p-5">
                  <div className="mb-4 flex items-center gap-2">
                    <Lock size={18} className="text-emerald-300" />
                    <h4 className="text-base font-bold text-white">HTTPS myths vs facts</h4>
                  </div>
                  <div className="grid gap-3 md:grid-cols-3">
                    {httpsMyths.map((m) => (
                      <div key={m.myth} className="rounded-lg border border-white/10 bg-[#0f1319] p-4">
                        <p className="flex gap-2 text-sm font-semibold leading-6 text-red-300">
                          <LockOpen size={15} className="mt-1 shrink-0" />
                          Myth: {m.myth}
                        </p>
                        <p className="mt-2 flex gap-2 text-sm leading-6 text-gray-300">
                          <CheckCircle2 size={15} className="mt-1 shrink-0 text-emerald-400" />
                          {m.fact}
                        </p>
                      </div>
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-7 text-gray-400">
                    বাংলা: Padlock (🔒) শুধু বোঝায় সংযোগটি এনক্রিপ্টেড। সাইটটি কার, তা বোঝায় না।
                  </p>
                </div>

                <UrlLab done={completed.includes("url-lab")} onPass={() => markDone("url-lab")} />
              </section>
            </Reveal>

            {/* 04 EMAIL CONTROLS */}
            <Reveal>
              <section id="email-controls" className="scroll-mt-24 space-y-6">
                <SectionHeading
                  number="04"
                  eyebrow="Prevention: Technical Controls"
                  title="Email Filtering & SPF / DKIM / DMARC Enforcement"
                  description="The best phish is the one nobody sees. Email gateways remove most malicious mail, and sender authentication stops criminals from using your exact domain. In Module 09 you read these results in headers; here you learn how organizations put them to work."
                />

                <div className="grid gap-3 sm:grid-cols-2">
                  {emailControls.map((c) => (
                    <div key={c.title} className="flex gap-4 rounded-xl border border-white/10 bg-[#171b22] p-5">
                      <c.icon size={22} className="mt-0.5 shrink-0 text-emerald-300" />
                      <div>
                        <h3 className="text-base font-bold text-white">{c.title}</h3>
                        <p className="mt-1 text-sm leading-6 text-gray-400">{c.text}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl border border-white/10 bg-[#171b22] p-5">
                  <div className="mb-4 flex items-center gap-2">
                    <MailCheck size={18} className="text-emerald-300" />
                    <h4 className="text-base font-bold text-white">The road to DMARC enforcement</h4>
                  </div>
                  <div className="grid gap-3 md:grid-cols-3">
                    {dmarcStages.map((stage, i) => (
                      <div key={stage.policy} className={`relative rounded-lg border p-4 ${stage.tone}`}>
                        <p className={`font-mono text-lg font-extrabold ${stage.accent}`}>{stage.policy}</p>
                        <p className="text-xs font-bold uppercase tracking-wider text-gray-300">
                          Step {i + 1} · {stage.label}
                        </p>
                        <p className="mt-2 text-sm leading-6 text-gray-300">{stage.text}</p>
                        {i < dmarcStages.length - 1 && (
                          <ArrowRight
                            size={18}
                            className="absolute -right-3 top-1/2 hidden -translate-y-1/2 text-emerald-400/70 md:block"
                          />
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 overflow-x-auto rounded-lg border border-white/10 bg-[#0b0f15] p-3">
                    <p className="whitespace-nowrap font-mono text-[12px] text-gray-300 md:text-[13px]">
                      _dmarc.brightline.example TXT &quot;v=DMARC1; p=reject; rua=mailto:dmarc-reports@brightline.example&quot;
                    </p>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-gray-400">
                    Remember the limit: DMARC protects your <i>exact</i> domain. It cannot stop
                    lookalikes such as brightline-payments.example, which is why user awareness and
                    lookalike-domain monitoring are still needed.
                  </p>
                </div>

                <MissionQuiz
                  quiz={missionQuizzes.dmarc}
                  done={completed.includes("dmarc")}
                  onPass={() => markDone("dmarc")}
                />
              </section>
            </Reveal>

            {/* 05 IDENTITY + BROWSER */}
            <Reveal>
              <section id="identity" className="scroll-mt-24 space-y-6">
                <SectionHeading
                  number="05"
                  eyebrow="Prevention: Identity & Browser"
                  title="MFA, Passkeys & Browser Protections"
                  description="If a password is stolen anyway, strong authentication decides whether the attacker gets in. Browser and endpoint protections add one more chance to stop the click."
                />

                <MfaLadder />

                <MentorBubble
                  mood="serious"
                  text="Any MFA is far better than none. But codes can be phished. Passkeys can't be used on a fake domain, so they turn the most common phishing attack into a dead end."
                />

                <div className="grid gap-3 sm:grid-cols-2">
                  {browserControls.map((c) => (
                    <div key={c.title} className="flex gap-4 rounded-xl border border-white/10 bg-[#171b22] p-5">
                      <c.icon size={22} className="mt-0.5 shrink-0 text-emerald-300" />
                      <div>
                        <h3 className="text-base font-bold text-white">{c.title}</h3>
                        <p className="mt-1 text-sm leading-6 text-gray-400">{c.text}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <MissionQuiz
                  quiz={missionQuizzes.mfa}
                  done={completed.includes("mfa")}
                  onPass={() => markDone("mfa")}
                />
              </section>
            </Reveal>

            {/* 06 CULTURE */}
            <Reveal>
              <section id="culture" className="scroll-mt-24 space-y-6">
                <SectionHeading
                  number="06"
                  eyebrow="People"
                  title="User Best Practices & a Reporting Culture"
                  description="Technology will always miss some messages. People who pause, verify and report turn those misses into early warnings for the whole organization."
                />

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {habits.map((h) => (
                    <div key={h.title} className="rounded-xl border border-white/10 bg-[#171b22] p-5">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-400/10 font-mono text-xl font-extrabold text-emerald-300">
                        {h.letter}
                      </span>
                      <h3 className="mt-3 text-base font-bold text-white">{h.title}</h3>
                      <p className="text-xs font-semibold text-amber-300">{h.bangla}</p>
                      <p className="mt-2 text-sm leading-6 text-gray-400">{h.text}</p>
                    </div>
                  ))}
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-xl border border-emerald-400/25 bg-emerald-500/[0.05] p-5">
                    <p className="flex items-center gap-2 text-base font-bold text-emerald-300">
                      <HeartHandshake size={18} /> A healthy reporting culture
                    </p>
                    <ul className="mt-3 space-y-2">
                      {[
                        "One-click Report Phishing button in every mail client",
                        "Fast, friendly feedback: 'Thanks, it was phishing, we removed it'",
                        "No blame for honest mistakes reported quickly",
                        "Leaders report suspicious messages too, and say so",
                      ].map((t) => (
                        <li key={t} className="flex gap-2 text-sm leading-6 text-gray-300">
                          <CheckCircle2 size={14} className="mt-1 shrink-0 text-emerald-400" />
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-xl border border-red-400/25 bg-red-500/[0.05] p-5">
                    <p className="flex items-center gap-2 text-base font-bold text-red-300">
                      <XCircle size={18} /> What breaks it
                    </p>
                    <ul className="mt-3 space-y-2">
                      {[
                        "Shaming or punishing people who clicked",
                        "Reports that disappear with no response",
                        "Reporting that takes many steps or a phone call",
                        "Telling staff 'just use common sense'",
                      ].map((t) => (
                        <li key={t} className="flex gap-2 text-sm leading-6 text-gray-300">
                          <XCircle size={14} className="mt-1 shrink-0 text-red-400" />
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/[0.05] p-5">
                  <p className="flex items-center gap-2 text-base font-bold text-emerald-300">
                    <PhoneCall size={16} /> Out-of-band verification
                  </p>
                  <p className="mt-2 text-sm leading-7 text-gray-300">
                    For payment changes, password resets or urgent requests from &quot;the boss&quot;,
                    confirm using a phone number from the company directory or a bookmark you
                    saved yourself, never the contact details inside the suspicious message.
                  </p>
                  <p className="mt-1 text-sm leading-7 text-gray-400">
                    বাংলা: সন্দেহজনক বার্তায় দেওয়া নম্বর বা লিংক নয়, আগে থেকে জানা নির্ভরযোগ্য মাধ্যমে যাচাই করুন।
                  </p>
                </div>

                <MissionQuiz
                  quiz={missionQuizzes.culture}
                  done={completed.includes("culture")}
                  onPass={() => markDone("culture")}
                />
              </section>
            </Reveal>

            {/* 07 PROGRAM */}
            <Reveal>
              <section id="program" className="scroll-mt-24 space-y-6">
                <SectionHeading
                  number="07"
                  eyebrow="Organization"
                  title="Building an Awareness Program"
                  description="Awareness is not a once-a-year slideshow. Effective programs are continuous, role-based, measured and respectful, and they feed what they learn back into technical controls."
                />

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                  {programSteps.map((step, i) => (
                    <div key={step.title} className="rounded-xl border border-white/10 bg-[#171b22] p-5">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-bold text-gray-500">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <step.icon size={20} className="text-emerald-300" />
                      </div>
                      <h3 className="mt-3 text-base font-bold text-white">{step.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-gray-400">{step.text}</p>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl border border-white/10 bg-[#171b22] p-5">
                  <div className="mb-4 flex items-center gap-2">
                    <BarChart3 size={18} className="text-emerald-300" />
                    <h4 className="text-base font-bold text-white">Measure what matters</h4>
                  </div>
                  <div className="grid gap-3 md:grid-cols-3">
                    {[
                      { metric: "Report rate", trend: "Should rise", text: "Share of recipients who report a simulated or real phish.", good: true },
                      { metric: "Time to first report", trend: "Should fall", text: "How quickly the SOC hears about a campaign. Minutes beat hours.", good: true },
                      { metric: "Click rate alone", trend: "Use with care", text: "Depends heavily on how hard the lure was. Never the only measure.", good: false },
                    ].map((m) => (
                      <div key={m.metric} className="rounded-lg border border-white/10 bg-[#0f1319] p-4">
                        <p className="text-sm font-bold text-white">{m.metric}</p>
                        <p className={`text-xs font-bold uppercase tracking-wider ${m.good ? "text-emerald-300" : "text-amber-300"}`}>
                          {m.trend}
                        </p>
                        <p className="mt-2 text-sm leading-6 text-gray-400">{m.text}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-violet-400/25 bg-violet-500/[0.05] p-5">
                  <BookOpen size={20} className="mt-0.5 shrink-0 text-violet-300" />
                  <div>
                    <p className="text-sm font-bold text-violet-200">Ethical simulation rules</p>
                    <p className="mt-1 text-sm leading-7 text-gray-300">
                      Simulations need written approval from leadership and HR, a clear policy that
                      staff know exists, no collection of real passwords, no cruel lures (bonuses,
                      layoffs or health scares), and immediate teaching instead of punishment.
                    </p>
                  </div>
                </div>

                <MissionQuiz
                  quiz={missionQuizzes.program}
                  done={completed.includes("program")}
                  onPass={() => markDone("program")}
                />
              </section>
            </Reveal>

            {/* 08 SCENARIOS */}
            <section id="scenarios" className="scroll-mt-24 space-y-8">
              <Reveal>
                <SectionHeading
                  number="08"
                  eyebrow="Hands-On Practice"
                  title="Defense Scenarios"
                  description="Four fictional situations, each testing a different layer. Read what you notice, listen to RAV and choose the best defense."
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
                <div className="rounded-2xl border border-emerald-400/40 bg-gradient-to-r from-emerald-400/10 to-violet-500/10 p-6 text-center">
                  <Trophy size={30} className="mx-auto text-amber-300" />
                  <p className="mt-2 text-xl font-extrabold text-white">
                    All missions complete. You&apos;re a Security Champion!
                  </p>
                  <p className="mt-1 text-sm text-gray-300">
                    Take the final assessment below to test everything together.
                  </p>
                </div>
              )}
            </section>

            {/* 09 ASSESSMENT */}
            <Reveal>
              <section id="assessment" className="scroll-mt-24">
                <DefenseQuiz />
              </section>
            </Reveal>

            {/* 10 GLOSSARY + CHECKLIST */}
            <Reveal>
              <section id="glossary" className="scroll-mt-24">
                <SectionHeading
                  number="10"
                  eyebrow="Technical Vocabulary"
                  title="Phishing Defense Glossary"
                  description="Key terms for talking about detection and prevention."
                />

                <div className="grid gap-3 md:grid-cols-2">
                  {terms.map((item) => (
                    <div
                      key={item.term}
                      className="rounded-xl border border-white/10 bg-[#171b22] p-5 transition hover:-translate-y-0.5 hover:border-emerald-400/40"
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
              <section id="defense-checklist" className="scroll-mt-24">
                <div className="rounded-2xl border border-white/10 bg-[#171b22] p-5 md:p-7">
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <ListChecks size={22} className="text-emerald-300" />
                      <h3 className="text-lg font-bold text-white">My Personal Phishing Defense Checklist</h3>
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
                              : "border-white/10 hover:border-emerald-400/40"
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
              <section className="rounded-2xl border border-emerald-400/25 bg-gradient-to-br from-[#123028] to-[#1a1c20] p-6 md:p-8">
                <div className="flex items-center gap-3">
                  <Sparkles size={24} className="text-emerald-300" />
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-300">
                    Final Defender Perspective
                  </p>
                </div>

                <h2 className="mt-5 text-2xl font-extrabold text-white md:text-3xl">
                  Layers, habits and trust.
                </h2>

                <p className="mt-4 text-sm leading-8 text-gray-300 md:text-base">
                  Phishing will never disappear, but its success can shrink dramatically.
                  Filter what you can, enforce DMARC on your own domains, choose
                  phishing-resistant sign-in, read every URL right to left, and build a
                  workplace where reporting is fast and nobody is afraid to say &quot;I
                  clicked&quot;. Each layer you add makes the attacker&apos;s job harder.
                </p>

                <p className="mt-3 text-sm leading-8 text-gray-400 md:text-base">
                  বাংলা: কোনো একক সুরক্ষা যথেষ্ট নয়। প্রযুক্তি, সচেতন মানুষ এবং দ্রুত রিপোর্ট
                  করার সংস্কৃতি একসাথে মিলেই phishing প্রতিরোধ করে।
                </p>
              </section>
            </Reveal>

            {/* NAV */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-7">
              <Link
                href="/learn/social-engineering/incident-response"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-5 py-3 text-sm font-semibold text-gray-200 transition hover:bg-white/5"
              >
                <ArrowLeft size={16} />
                Module 09
              </Link>

              <Link
                href="/learn"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-400 px-5 py-3 text-sm font-bold text-black transition hover:brightness-110"
              >
                Back to Curriculum
                <ArrowRight size={16} />
              </Link>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
