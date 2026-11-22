import BaitingQuiz from "@/components/learn/BaitingQuiz";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  AlertTriangle,
  Usb,
  Gift,
  Handshake,
  Target,
  Search,
  Lock,
  Eye,
  FileWarning,
  CheckCircle2,
  Lightbulb,
  Building2,
  Monitor,
} from "lucide-react";

const sections = [
  { id: "fundamentals", label: "Baiting Fundamentals" },
  { id: "types", label: "Types of Baiting" },
  { id: "usb", label: "USB & Removable Media" },
  { id: "quid-pro-quo", label: "Quid Pro Quo" },
  { id: "lifecycle", label: "Attack Lifecycle" },
  { id: "indicators", label: "Warning Signs" },
  { id: "defense", label: "Prevention & Defense" },
  { id: "response", label: "Incident Response" },
  { id: "soc", label: "SOC Analyst Perspective" },
];

const warningSigns = [
  "An unknown USB drive or storage device is discovered in a public or workplace area.",
  "A website offers expensive software, games, or services for free without a trustworthy source.",
  "Someone promises technical support or a reward in exchange for account access.",
  "An unexpected download asks the user to disable antivirus or endpoint protection.",
  "A stranger requests that an employee install software or connect an unknown device.",
  "An offer creates artificial urgency or demands immediate action.",
];

const defenses = [
  {
    title: "Never trust unknown removable media",
    description:
      "Do not connect unidentified USB drives, memory cards, or external storage devices to personal or organizational systems.",
    icon: Usb,
  },
  {
    title: "Use trusted download sources",
    description:
      "Download applications only from official vendor websites or approved organizational software repositories.",
    icon: Monitor,
  },
  {
    title: "Maintain endpoint protection",
    description:
      "Keep operating systems, antivirus, endpoint detection, and security updates enabled and current.",
    icon: ShieldCheck,
  },
  {
    title: "Apply least privilege",
    description:
      "Use standard user accounts for everyday activities. Administrative access should be restricted and approved.",
    icon: Lock,
  },
  {
    title: "Verify unexpected offers",
    description:
      "Independently verify the identity and purpose of anyone offering technical support, rewards, or services.",
    icon: Search,
  },
  {
    title: "Report suspicious activity",
    description:
      "Contact the IT or security team when an unknown device, suspicious download, or unusual offer is encountered.",
    icon: AlertTriangle,
  },
];

export default function BaitingPage() {
  return (
    <main className="min-h-screen bg-[#080f1d] text-slate-200">
      <div className="mx-auto max-w-7xl px-5 py-8 lg:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/learn"
            className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-cyan-400"
          >
            <ArrowLeft size={16} />
            Back to Learning Center
          </Link>

          <div className="flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1.5 text-xs font-semibold text-cyan-300">
            <ShieldCheck size={14} />
            SOCIAL ENGINEERING SERIES
          </div>
        </div>

        <section className="relative mb-10 overflow-hidden rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-[#10263b] via-[#101d32] to-[#10172a] p-7 md:p-10">
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />

          <div className="relative max-w-3xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="rounded-lg bg-cyan-500/15 p-3 text-cyan-300">
                <Gift size={25} />
              </span>
              <span className="text-sm font-semibold tracking-wider text-cyan-300">
                MODULE 06 · INTERMEDIATE
              </span>
            </div>

            <h1 className="mb-5 text-3xl font-bold tracking-tight text-white md:text-5xl">
              Baiting and{" "}
              <span className="text-cyan-400">Quid Pro Quo</span>
            </h1>

            <p className="mb-7 max-w-2xl text-base leading-7 text-slate-300 md:text-lg">
              Understand how attackers exploit curiosity, greed, and the
              expectation of receiving something valuable. Learn to recognize
              deceptive offers, malicious removable media, and fake technical
              support.
            </p>

            <div className="flex flex-wrap gap-5 text-sm text-slate-400">
              <span className="flex items-center gap-2">
                <Eye size={16} className="text-cyan-400" />
                Awareness Training
              </span>
              <span className="flex items-center gap-2">
                <Target size={16} className="text-cyan-400" />
                9 Learning Sections
              </span>
              <span className="flex items-center gap-2">
                <FileWarning size={16} className="text-cyan-400" />
                Practical Scenarios
              </span>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
          <aside className="h-fit rounded-2xl border border-slate-800 bg-[#101a2b] p-5 lg:sticky lg:top-6">
            <h2 className="mb-4 text-sm font-bold text-white">
              MODULE CONTENTS
            </h2>

            <nav className="space-y-1">
              {sections.map((section, index) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-400 transition hover:bg-cyan-500/10 hover:text-cyan-300"
                >
                  <span className="text-xs text-slate-600">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {section.label}
                </a>
              ))}
            </nav>
          </aside>

          <div className="min-w-0 space-y-8">
            <section
              id="fundamentals"
              className="scroll-mt-8 rounded-2xl border border-slate-800 bg-[#101a2b] p-6 md:p-8"
            >
              <SectionHeading
                number="01"
                title="What Is Baiting?"
                icon={<Gift size={20} />}
              />

              <p className="leading-8 text-slate-300">
                <strong className="text-white">Baiting</strong> is a social
                engineering technique in which an attacker offers something
                attractive or valuable to persuade a person to take an unsafe
                action. The bait may be a free download, an attractive reward,
                a document, or a physical storage device.
              </p>

              <p className="mt-4 leading-8 text-slate-300">
                The attacker relies on human curiosity, greed, excitement, or
                the desire for convenience. Instead of directly forcing a
                victim to act, the attacker makes the unsafe action appear
                beneficial.
              </p>

              <div className="mt-6 rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-5">
                <div className="mb-2 flex items-center gap-2 font-semibold text-cyan-300">
                  <Lightbulb size={18} />
                  Remember
                </div>
                <p className="text-sm leading-7 text-slate-300">
                  If an unexpected offer seems too good to be true, stop and
                  verify it before interacting with it.
                </p>
              </div>
            </section>

            <section
              id="types"
              className="scroll-mt-8 rounded-2xl border border-slate-800 bg-[#101a2b] p-6 md:p-8"
            >
              <SectionHeading
                number="02"
                title="Common Types of Baiting"
                icon={<Target size={20} />}
              />

              <div className="grid gap-4 md:grid-cols-2">
                <ConceptCard
                  title="Digital Baiting"
                  description="Fake free software, premium downloads, game cheats, discount offers, or attractive files that persuade users to download unsafe content."
                  icon={<Monitor size={21} />}
                />
                <ConceptCard
                  title="Physical Baiting"
                  description="An attacker leaves an unidentified USB drive or other storage device where someone may find it and connect it to a computer."
                  icon={<Usb size={21} />}
                />
                <ConceptCard
                  title="Reward-Based Baiting"
                  description="A deceptive promotion promises prizes, gift cards, money, or exclusive benefits to encourage unsafe actions."
                  icon={<Gift size={21} />}
                />
                <ConceptCard
                  title="Service-Based Baiting"
                  description="An attacker offers an apparently useful service or assistance to gain access, information, or the victim's trust."
                  icon={<Handshake size={21} />}
                />
              </div>
            </section>

            <section
              id="usb"
              className="scroll-mt-8 rounded-2xl border border-slate-800 bg-[#101a2b] p-6 md:p-8"
            >
              <SectionHeading
                number="03"
                title="USB and Removable Media Risks"
                icon={<Usb size={20} />}
              />

              <p className="leading-8 text-slate-300">
                Unknown removable media can introduce security risks when
                connected to a computer. A device may contain malicious files,
                deceptive shortcuts, or software designed to exploit
                vulnerabilities.
              </p>

              <div className="my-6 overflow-hidden rounded-xl border border-amber-500/20 bg-amber-500/5 p-5">
                <div className="mb-3 flex items-center gap-2 font-semibold text-amber-300">
                  <AlertTriangle size={19} />
                  Fictional workplace scenario
                </div>
                <p className="text-sm leading-7 text-slate-300">
                  An employee discovers a USB drive labelled
                  &quot;Confidential Salary Report&quot; near the office
                  entrance. Curious about its contents, the employee considers
                  connecting it to a work computer. The device may be part of
                  a baiting attempt.
                </p>
                <p className="mt-3 text-sm font-semibold text-white">
                  Correct action: Do not connect it. Report the device to the
                  organization's IT or security team.
                </p>
              </div>

              <h3 className="mb-3 font-semibold text-white">
                Potential security consequences
              </h3>
              <ul className="list-disc space-y-2 pl-6 text-sm leading-7 text-slate-300 marker:text-cyan-400">
                <li>Malware infection or unauthorized software execution.</li>
                <li>Data theft or exposure of confidential information.</li>
                <li>Unauthorized access to organizational systems.</li>
                <li>Disruption of normal business operations.</li>
              </ul>
            </section>

            <section
              id="quid-pro-quo"
              className="scroll-mt-8 rounded-2xl border border-slate-800 bg-[#101a2b] p-6 md:p-8"
            >
              <SectionHeading
                number="04"
                title="What Is Quid Pro Quo?"
                icon={<Handshake size={20} />}
              />

              <p className="leading-8 text-slate-300">
                <strong className="text-white">Quid pro quo</strong> is a
                social engineering technique based on an exchange. The attacker
                promises a service, benefit, or assistance in return for
                information or an action from the victim.
              </p>

              <p className="mt-4 leading-8 text-slate-300">
                The phrase means &quot;something for something.&quot; The
                attacker makes the exchange appear legitimate, but the real
                objective is to obtain unauthorized access or sensitive
                information.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-700 bg-[#0b1423] p-5">
                  <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                    Attacker's promise
                  </p>
                  <p className="font-semibold text-white">
                    &quot;I can fix your computer problem.&quot;
                  </p>
                </div>
                <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-5">
                  <p className="mb-2 text-xs font-bold uppercase tracking-wider text-red-300">
                    Unsafe request
                  </p>
                  <p className="font-semibold text-white">
                    &quot;Give me your password so I can help.&quot;
                  </p>
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-5">
                <p className="font-semibold text-cyan-300">
                  Key distinction
                </p>
                <p className="mt-2 text-sm leading-7 text-slate-300">
                  Baiting attracts a victim with something appealing.
                  Quid pro quo persuades a victim through a promised exchange
                  or service. Both exploit human behavior.
                </p>
              </div>
            </section>

            <section
              id="lifecycle"
              className="scroll-mt-8 rounded-2xl border border-slate-800 bg-[#101a2b] p-6 md:p-8"
            >
              <SectionHeading
                number="05"
                title="How a Baiting Attack Works"
                icon={<Target size={20} />}
              />

              <div className="space-y-4">
                {[
                  ["01", "Preparation", "The attacker prepares an attractive offer, file, or physical device."],
                  ["02", "Placement", "The bait is presented where a potential victim is likely to encounter it."],
                  ["03", "Interaction", "The victim downloads a file, connects a device, or accepts an offer."],
                  ["04", "Exploitation", "An unsafe action may expose the victim or organization to security risks."],
                  ["05", "Impact", "The incident may lead to unauthorized access, data exposure, or disruption."],
                ].map(([number, title, description]) => (
                  <div
                    key={number}
                    className="flex gap-4 rounded-xl border border-slate-800 bg-[#0b1423] p-4"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-cyan-500/10 text-sm font-bold text-cyan-300">
                      {number}
                    </span>
                    <div>
                      <h3 className="font-semibold text-white">{title}</h3>
                      <p className="mt-1 text-sm leading-6 text-slate-400">
                        {description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section
              id="indicators"
              className="scroll-mt-8 rounded-2xl border border-slate-800 bg-[#101a2b] p-6 md:p-8"
            >
              <SectionHeading
                number="06"
                title="Warning Signs and Detection"
                icon={<AlertTriangle size={20} />}
              />

              <div className="space-y-3">
                {warningSigns.map((sign, index) => (
                  <div key={index} className="flex gap-3 text-sm leading-7 text-slate-300">
                    <AlertTriangle
                      size={17}
                      className="mt-1 shrink-0 text-amber-400"
                    />
                    {sign}
                  </div>
                ))}
              </div>
            </section>

            <section
              id="defense"
              className="scroll-mt-8 rounded-2xl border border-slate-800 bg-[#101a2b] p-6 md:p-8"
            >
              <SectionHeading
                number="07"
                title="Prevention and Defensive Controls"
                icon={<ShieldCheck size={20} />}
              />

              <div className="grid gap-4 md:grid-cols-2">
                {defenses.map((defense) => {
                  const Icon = defense.icon;

                  return (
                    <div
                      key={defense.title}
                      className="rounded-xl border border-slate-800 bg-[#0b1423] p-5"
                    >
                      <div className="mb-3 flex items-center gap-3">
                        <span className="rounded-lg bg-emerald-500/10 p-2 text-emerald-400">
                          <Icon size={19} />
                        </span>
                        <h3 className="font-semibold text-white">
                          {defense.title}
                        </h3>
                      </div>
                      <p className="text-sm leading-7 text-slate-400">
                        {defense.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>

            <section
              id="response"
              className="scroll-mt-8 rounded-2xl border border-slate-800 bg-[#101a2b] p-6 md:p-8"
            >
              <SectionHeading
                number="08"
                title="Incident Response"
                icon={<FileWarning size={20} />}
              />

              <p className="mb-5 leading-8 text-slate-300">
                If an employee interacts with suspicious bait, the response
                should be prompt, controlled, and aligned with organizational
                incident-response procedures.
              </p>

              <ol className="list-decimal space-y-3 pl-6 text-sm leading-7 text-slate-300 marker:font-bold marker:text-cyan-400">
                <li>
                  <strong className="text-white">Stop interaction:</strong>{" "}
                  Do not continue using the suspicious file, device, or offer.
                </li>
                <li>
                  <strong className="text-white">Report:</strong> Contact the
                  IT or security team immediately.
                </li>
                <li>
                  <strong className="text-white">Contain:</strong> Follow
                  authorized security procedures to isolate potentially
                  affected systems when necessary.
                </li>
                <li>
                  <strong className="text-white">Preserve evidence:</strong>{" "}
                  Record the incident details and preserve relevant logs or
                  evidence according to policy.
                </li>
                <li>
                  <strong className="text-white">Investigate:</strong> Assess
                  affected devices, accounts, and data.
                </li>
                <li>
                  <strong className="text-white">Recover:</strong> Remove the
                  threat, restore systems safely, and monitor for further
                  suspicious activity.
                </li>
              </ol>
            </section>

            <section
              id="soc"
              className="scroll-mt-8 rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-[#10263b] to-[#101a2b] p-6 md:p-8"
            >
              <SectionHeading
                number="09"
                title="SOC Analyst Perspective"
                icon={<Building2 size={20} />}
              />

              <p className="leading-8 text-slate-300">
                A Security Operations Center (SOC) analyst investigates
                suspicious activity using endpoint, network, identity, and
                security telemetry. When investigating a possible baiting
                incident, the analyst should establish what happened, which
                systems were affected, and whether any sensitive data or
                accounts were exposed.
              </p>

              <div className="mt-6 space-y-3">
                {[
                  ["Endpoint telemetry", "Review endpoint alerts, process activity, file events, and device connection records."],
                  ["USB activity", "Check available device connection logs and identify when removable media was connected."],
                  ["Network activity", "Review relevant DNS, proxy, firewall, and network connection records."],
                  ["Identity activity", "Look for unusual authentication events or unexpected account activity."],
                  ["Incident timeline", "Correlate evidence to build a timeline and determine the scope of the incident."],
                ].map(([title, description]) => (
                  <div key={title} className="rounded-lg bg-[#0b1423]/80 p-4">
                    <h3 className="font-semibold text-cyan-300">{title}</h3>
                    <p className="mt-1 text-sm leading-6 text-slate-400">
                      {description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-5">
                <div className="mb-2 flex items-center gap-2 font-semibold text-emerald-300">
                  <CheckCircle2 size={18} />
                  Module Takeaway
                </div>
                <p className="text-sm leading-7 text-slate-300">
                  Baiting and quid pro quo attacks succeed when an unexpected
                  offer is trusted without verification. Awareness, cautious
                  behavior, endpoint security, and timely reporting reduce
                  the risk of these attacks.
                </p>
              </div>
            </section>
            <BaitingQuiz />

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-7">
              <Link
                href="/learn/social-engineering/pretexting"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-300 transition hover:border-cyan-500/40 hover:text-white"
              >
                <ArrowLeft size={16} />
                Previous Module
              </Link>

              <Link
                href="/learn"
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 text-sm font-bold text-[#07111f] transition hover:bg-cyan-400"
              >
                Back to Curriculum
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

function SectionHeading({
  number,
  title,
  icon,
}: {
  number: string;
  title: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex items-center gap-4">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-500/20 bg-cyan-500/10 text-cyan-300">
        {icon}
      </span>
      <div>
        <p className="text-xs font-bold tracking-wider text-cyan-400">
          SECTION {number}
        </p>
        <h2 className="mt-1 text-xl font-bold text-white md:text-2xl">
          {title}
        </h2>
      </div>
    </div>
  );
}

function ConceptCard({
  title,
  description,
  icon,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-slate-800 bg-[#0b1423] p-5 transition hover:border-cyan-500/30">
      <div className="mb-3 inline-flex rounded-lg bg-cyan-500/10 p-2.5 text-cyan-300">
        {icon}
      </div>
      <h3 className="mb-2 font-semibold text-white">{title}</h3>
      <p className="text-sm leading-7 text-slate-400">{description}</p>
    </div>
  );
}
