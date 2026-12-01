
import WorkplaceQuiz from "@/components/learn/WorkplaceQuiz";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Shield,
  ShieldCheck,
  Lock,
  Eye,
  ScanEye,
  Building2,
  Fingerprint,
  IdCard,
  Users,
  DoorClosed,
  AlertTriangle,
  ClipboardCheck,
  Search,
  FileSearch,
  Radio,
  Camera,
  KeyRound,
  CheckCircle2,
  Target,
  Activity,
  Clock,
  Lightbulb,
  BadgeAlert,
  Network,
} from "lucide-react";

const sections = [
  { id: "overview", label: "Physical Security Overview" },
  { id: "tailgating", label: "Tailgating & Piggybacking" },
  { id: "shoulder-surfing", label: "Shoulder Surfing" },
  { id: "unauthorized-access", label: "Unauthorized Access" },
  { id: "badge-manipulation", label: "Badge & Access Manipulation" },
  { id: "attack-scenarios", label: "Realistic Scenarios" },
  { id: "detection", label: "Detection & Indicators" },
  { id: "defense", label: "Security Controls" },
  { id: "incident-response", label: "Incident Response" },
  { id: "soc", label: "SOC Investigation" },
];

const attackTypes = [
  {
    title: "Tailgating",
    description:
      "An unauthorized individual follows an authorized employee through a secured entrance without independently authenticating.",
    icon: Users,
    severity: "Access Control",
  },
  {
    title: "Piggybacking",
    description:
      "An authorized person knowingly or unknowingly allows another person to enter a restricted area using their access.",
    icon: DoorClosed,
    severity: "Human Manipulation",
  },
  {
    title: "Shoulder Surfing",
    description:
      "An attacker observes someone entering a password, PIN, or other sensitive information.",
    icon: Eye,
    severity: "Information Exposure",
  },
  {
    title: "Unauthorized Access",
    description:
      "An individual enters a restricted workplace, server room, or sensitive area without appropriate authorization.",
    icon: Lock,
    severity: "Physical Intrusion",
  },
];

const indicators = [
  "An unfamiliar individual enters a secured area without presenting an access badge.",
  "Multiple people enter through a controlled door following a single authentication event.",
  "An employee reports a missing access card or unexplained access attempt.",
  "A person attempts to distract reception or security personnel.",
  "A security camera records unexpected activity near a restricted entrance.",
  "Someone observes employees entering passwords or PINs in a public workspace.",
  "Access logs show unusual entry times or repeated denied access attempts.",
  "A visitor is found in an area that does not match their approved access.",
];

const controls = [
  {
    title: "Enforce access control",
    description:
      "Use individual credentials, controlled entry points, and appropriate authorization for restricted areas.",
    icon: Fingerprint,
  },
  {
    title: "Verify visitor identity",
    description:
      "Require visitor registration, identity verification, temporary badges, and employee sponsorship.",
    icon: IdCard,
  },
  {
    title: "Challenge unknown individuals",
    description:
      "Follow organizational procedures to politely verify unfamiliar people in restricted areas.",
    icon: Users,
  },
  {
    title: "Protect sensitive information",
    description:
      "Use privacy screens, secure workspaces, and screen-lock policies to reduce visual information exposure.",
    icon: Eye,
  },
  {
    title: "Monitor physical access",
    description:
      "Maintain access logs, surveillance coverage, door alarms, and regular access reviews.",
    icon: Camera,
  },
  {
    title: "Report suspicious activity",
    description:
      "Immediately notify physical security or the organization's incident-response team about suspicious access.",
    icon: Radio,
  },
];

const investigationSteps = [
  {
    number: "01",
    title: "Identify the incident",
    description:
      "Establish what happened, when it occurred, and which physical location was involved.",
  },
  {
    number: "02",
    title: "Review access records",
    description:
      "Examine badge authentication events, door-controller records, and denied access attempts.",
  },
  {
    number: "03",
    title: "Correlate evidence",
    description:
      "Compare available CCTV footage, visitor logs, employee reports, and relevant system events.",
  },
  {
    number: "04",
    title: "Determine the scope",
    description:
      "Identify affected locations, potentially exposed information, and systems that may have been accessed.",
  },
  {
    number: "05",
    title: "Contain and recover",
    description:
      "Coordinate with physical security and IT teams to revoke compromised credentials, secure affected areas, and monitor for further activity.",
  },
];

export default function WorkplacePage() {
  return (
    <main className="min-h-screen bg-[#090D16] text-slate-200">
      {/* Top navigation */}
      <div className="border-b border-white/[0.06] bg-[#0B101A]">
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
      </div>

      <div className="mx-auto max-w-[1440px] px-5 py-8 lg:px-8 lg:py-12">
        {/* Hero */}
        <section className="relative mb-10 overflow-hidden rounded-2xl border border-amber-500/20 bg-[#111827]">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(245,158,11,0.13),transparent_50%)]" />

          <div className="relative grid gap-10 p-7 md:p-10 lg:grid-cols-[1fr_300px] lg:items-center lg:p-12">
            <div>
              <div className="mb-6 flex flex-wrap items-center gap-3">
                <span className="rounded-md border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs font-bold tracking-wider text-amber-400">
                  MODULE 07
                </span>
                <span className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                  Advanced Learning Path
                </span>
              </div>

              <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-amber-400">
                Physical Security & Human Threats
              </p>

              <h1 className="max-w-3xl text-3xl font-bold leading-tight tracking-tight text-white md:text-5xl">
                Workplace and{" "}
                <span className="text-amber-400">
                  Physical Attacks
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-sm leading-8 text-slate-400 md:text-base">
                Not every cyberattack starts with a suspicious email or
                malicious URL. Some begin at the front door. Explore how
                attackers exploit workplace trust, physical access
                procedures, and human behavior to compromise organizational
                security.
              </p>

              <div className="mt-8 flex flex-wrap gap-6 text-xs text-slate-400">
                <span className="flex items-center gap-2">
                  <Target size={15} className="text-amber-400" />
                  10 Learning Sections
                </span>
                <span className="flex items-center gap-2">
                  <Clock size={15} className="text-amber-400" />
                  Intermediate–Advanced
                </span>
                <span className="flex items-center gap-2">
                  <ClipboardCheck size={15} className="text-amber-400" />
                  Practical Investigation
                </span>
              </div>
            </div>

            <div className="hidden lg:block">
              <div className="relative mx-auto flex h-60 w-60 items-center justify-center rounded-full border border-amber-500/20 bg-amber-500/[0.04]">
                <div className="absolute inset-5 rounded-full border border-dashed border-amber-500/30" />
                <div className="absolute inset-10 rounded-full border border-amber-500/20" />
                <div className="flex h-28 w-28 items-center justify-center rounded-2xl border border-amber-500/30 bg-[#1A2434] shadow-[0_0_50px_rgba(245,158,11,0.12)]">
                  <ScanEye size={54} className="text-amber-400" />
                </div>
                <span className="absolute left-4 top-10 rounded-md border border-white/10 bg-[#182131] p-2 text-amber-400">
                  <Camera size={17} />
                </span>
                <span className="absolute bottom-7 right-5 rounded-md border border-white/10 bg-[#182131] p-2 text-amber-400">
                  <Fingerprint size={17} />
                </span>
                <span className="absolute right-1 top-14 rounded-md border border-white/10 bg-[#182131] p-2 text-amber-400">
                  <IdCard size={17} />
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Learning layout */}
        <div className="grid gap-8 lg:grid-cols-[270px_minmax(0,1fr)]">
          {/* Sidebar */}
          <aside className="h-fit rounded-xl border border-white/[0.07] bg-[#101722] p-5 lg:sticky lg:top-6">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xs font-bold tracking-widest text-white">
                FIELD GUIDE
              </h2>
              <span className="text-xs text-slate-600">07 / 10</span>
            </div>

            <div className="mb-5 h-1 overflow-hidden rounded-full bg-slate-800">
              <div className="h-full w-[70%] rounded-full bg-amber-400" />
            </div>

            <nav className="space-y-1">
              {sections.map((section, index) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="group flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-slate-400 transition hover:bg-amber-500/[0.08] hover:text-amber-300"
                >
                  <span className="w-5 font-mono text-[10px] text-slate-600 group-hover:text-amber-500">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{section.label}</span>
                </a>
              ))}
            </nav>

            <div className="mt-6 border-t border-white/[0.07] pt-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-400">
                <ShieldCheck size={15} />
                SECURITY PRINCIPLE
              </div>
              <p className="mt-2 text-xs leading-6 text-slate-500">
                Trust should never replace verification when physical
                access is involved.
              </p>
            </div>
          </aside>

          {/* Main lesson */}
          <div className="min-w-0 space-y-7">
            {/* 01 */}
            <section
              id="overview"
              className="scroll-mt-8 rounded-xl border border-white/[0.07] bg-[#101722] p-6 md:p-8"
            >
              <SectionHeading
                number="01"
                title="Understanding Physical Social Engineering"
                icon={<Building2 size={20} />}
              />

              <p className="leading-8 text-slate-300">
                Physical social engineering involves manipulating people
                or exploiting workplace procedures to gain unauthorized
                physical access to facilities, devices, or sensitive
                information.
              </p>

              <p className="mt-4 leading-8 text-slate-300">
                Organizations often invest heavily in firewalls,
                authentication systems, and endpoint security. However,
                physical security can become a weak point when employees
                assume that everyone entering a building has legitimate
                authorization.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {[
                  {
                    value: "People",
                    label: "Human trust and behavior",
                    icon: Users,
                  },
                  {
                    value: "Places",
                    label: "Buildings and restricted areas",
                    icon: Building2,
                  },
                  {
                    value: "Access",
                    label: "Credentials and entry controls",
                    icon: KeyRound,
                  },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.value}
                      className="rounded-lg border border-white/[0.06] bg-[#0B111B] p-4"
                    >
                      <Icon size={20} className="mb-3 text-amber-400" />
                      <h3 className="font-semibold text-white">
                        {item.value}
                      </h3>
                      <p className="mt-1 text-xs leading-5 text-slate-500">
                        {item.label}
                      </p>
                    </div>
                  );
                })}
              </div>

              <Callout title="Core security concept" variant="amber">
                A valid-looking presence does not automatically establish
                authorization. Identity, purpose, and access permission
                must be verified.
              </Callout>
            </section>

            {/* 02 */}
            <section
              id="tailgating"
              className="scroll-mt-8 rounded-xl border border-white/[0.07] bg-[#101722] p-6 md:p-8"
            >
              <SectionHeading
                number="02"
                title="Tailgating and Piggybacking"
                icon={<Users size={20} />}
              />

              <p className="leading-8 text-slate-300">
                Tailgating and piggybacking involve an unauthorized
                individual gaining entry to a restricted area through
                another person's authorized access.
              </p>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-amber-500/20 bg-amber-500/[0.04] p-5">
                  <div className="mb-4 flex items-center gap-2 text-amber-400">
                    <DoorClosed size={20} />
                    <span className="font-bold">TAILGATING</span>
                  </div>
                  <p className="text-sm leading-7 text-slate-300">
                    An unauthorized person follows an employee through
                    a controlled entrance without independently
                    authenticating.
                  </p>
                  <p className="mt-4 text-xs leading-6 text-slate-500">
                    The employee may not realize another person has
                    entered behind them.
                  </p>
                </div>

                <div className="rounded-xl border border-white/[0.08] bg-[#0B111B] p-5">
                  <div className="mb-4 flex items-center gap-2 text-slate-200">
                    <Users size={20} />
                    <span className="font-bold">PIGGYBACKING</span>
                  </div>
                  <p className="text-sm leading-7 text-slate-300">
                    An authorized employee knowingly or unknowingly
                    allows another person to use their access to enter
                    a restricted location.
                  </p>
                  <p className="mt-4 text-xs leading-6 text-slate-500">
                    Social pressure, politeness, or a request for help
                    may influence the employee.
                  </p>
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-white/[0.06] bg-[#0B111B] p-5">
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-amber-400">
                  Fictional workplace scenario
                </p>
                <p className="text-sm leading-7 text-slate-300">
                  An employee approaches a secure office entrance while
                  carrying several boxes. Another individual approaches
                  and claims to have forgotten their access card. The
                  employee considers holding the secured door open.
                </p>
                <p className="mt-3 text-sm font-semibold text-white">
                  Correct response: Follow visitor and access-control
                  procedures. Do not bypass authentication because
                  someone appears familiar or needs assistance.
                </p>
              </div>
            </section>

            {/* 03 */}
            <section
              id="shoulder-surfing"
              className="scroll-mt-8 rounded-xl border border-white/[0.07] bg-[#101722] p-6 md:p-8"
            >
              <SectionHeading
                number="03"
                title="Shoulder Surfing"
                icon={<Eye size={20} />}
              />

              <p className="leading-8 text-slate-300">
                Shoulder surfing is the unauthorized observation of
                someone entering or viewing sensitive information.
                Despite its name, the attacker does not always need to
                stand directly behind the victim.
              </p>

              <h3 className="mb-3 mt-6 font-semibold text-white">
                Common exposure points
              </h3>

              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  "Password entry at an office workstation.",
                  "PIN entry at a payment terminal.",
                  "Sensitive documents displayed on an unattended screen.",
                  "Confidential information visible in a shared workspace.",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex gap-3 rounded-lg border border-white/[0.06] bg-[#0B111B] p-4"
                  >
                    <Eye size={17} className="mt-1 shrink-0 text-amber-400" />
                    <p className="text-sm leading-6 text-slate-300">{item}</p>
                  </div>
                ))}
              </div>

              <Callout title="Protection tip" variant="amber">
                Use privacy screens where appropriate, shield sensitive
                input, lock unattended devices, and avoid displaying
                confidential information in public areas.
              </Callout>
            </section>

            {/* 04 */}
            <section
              id="unauthorized-access"
              className="scroll-mt-8 rounded-xl border border-white/[0.07] bg-[#101722] p-6 md:p-8"
            >
              <SectionHeading
                number="04"
                title="Unauthorized Physical Access"
                icon={<Lock size={20} />}
              />

              <p className="leading-8 text-slate-300">
                Unauthorized physical access occurs when someone enters
                a facility, office, restricted room, or equipment area
                without appropriate permission.
              </p>

              <div className="mt-6 space-y-3">
                {[
                  {
                    title: "Restricted office access",
                    description:
                      "A person enters an employee-only area without valid authorization.",
                  },
                  {
                    title: "Server room exposure",
                    description:
                      "An unauthorized visitor reaches equipment that supports critical organizational systems.",
                  },
                  {
                    title: "Unattended workstation",
                    description:
                      "A device remains unlocked and accessible to people who should not use it.",
                  },
                  {
                    title: "Visitor procedure abuse",
                    description:
                      "Someone attempts to enter beyond the areas approved for their visit.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="flex gap-4 rounded-lg border border-white/[0.06] bg-[#0B111B] p-4"
                  >
                    <BadgeAlert
                      size={19}
                      className="mt-1 shrink-0 text-amber-400"
                    />
                    <div>
                      <h3 className="font-semibold text-white">{item.title}</h3>
                      <p className="mt-1 text-sm leading-6 text-slate-400">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 05 */}
            <section
              id="badge-manipulation"
              className="scroll-mt-8 rounded-xl border border-white/[0.07] bg-[#101722] p-6 md:p-8"
            >
              <SectionHeading
                number="05"
                title="Badge and Access-Control Manipulation"
                icon={<IdCard size={20} />}
              />

              <p className="leading-8 text-slate-300">
                Access cards, visitor passes, and identity badges help
                organizations distinguish authorized individuals from
                visitors. Attackers may attempt to exploit weak
                verification procedures or improperly handled credentials.
              </p>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <ConceptCard
                  icon={<IdCard size={20} />}
                  title="Badge misuse"
                  description="Using another person's access credential or an improperly assigned badge."
                />
                <ConceptCard
                  icon={<Users size={20} />}
                  title="Identity impersonation"
                  description="Claiming to be an employee, contractor, or approved visitor without valid verification."
                />
                <ConceptCard
                  icon={<KeyRound size={20} />}
                  title="Credential compromise"
                  description="A lost, stolen, shared, or unrevoked access credential may expose restricted areas."
                />
                <ConceptCard
                  icon={<ClipboardCheck size={20} />}
                  title="Process manipulation"
                  description="Exploiting weak visitor registration or access approval procedures."
                />
              </div>

              <p className="mt-5 text-sm leading-7 text-slate-400">
                Organizations should issue individual credentials,
                promptly revoke lost or compromised badges, and regularly
                review access permissions.
              </p>
            </section>

            {/* 06 */}
            <section
              id="attack-scenarios"
              className="scroll-mt-8 rounded-xl border border-white/[0.07] bg-[#101722] p-6 md:p-8"
            >
              <SectionHeading
                number="06"
                title="Workplace Threat Scenarios"
                icon={<Target size={20} />}
              />

              <p className="mb-6 text-sm leading-7 text-slate-400">
                Examine how apparently ordinary workplace interactions
                can become security incidents.
              </p>

              <div className="space-y-4">
                <Scenario
                  number="SCENARIO 01"
                  title="The Unverified Visitor"
                  situation="A person arrives at reception and claims that an employee requested urgent technical maintenance. Their name is not present in the visitor schedule."
                  risk="Unauthorized visitor entry and potential access to restricted workspaces."
                  response="Verify the appointment with the employee through an independent, approved channel. Follow visitor registration procedures."
                />

                <Scenario
                  number="SCENARIO 02"
                  title="The Forgotten Access Card"
                  situation="An unfamiliar individual asks an employee to hold open a secured door, explaining that their access card is unavailable."
                  risk="Tailgating or piggybacking into a controlled area."
                  response="Do not bypass access controls. Direct the individual to reception or the authorized security team."
                />

                <Scenario
                  number="SCENARIO 03"
                  title="The Visible Password"
                  situation="A colleague notices that someone nearby is observing employees entering credentials at shared workstations."
                  risk="Credential exposure through shoulder surfing."
                  response="Protect the screen and input process, report suspicious observation, and assess whether exposed credentials need to be changed."
                />
              </div>
            </section>

            {/* 07 */}
            <section
              id="detection"
              className="scroll-mt-8 rounded-xl border border-white/[0.07] bg-[#101722] p-6 md:p-8"
            >
              <SectionHeading
                number="07"
                title="Detection and Warning Indicators"
                icon={<ScanEye size={20} />}
              />

              <p className="mb-5 text-sm leading-7 text-slate-400">
                Physical security monitoring can help identify unusual
                behavior before it develops into a larger incident.
              </p>

              <div className="space-y-3">
                {indicators.map((indicator, index) => (
                  <div
                    key={indicator}
                    className="flex gap-3 rounded-lg border border-white/[0.05] bg-[#0B111B] p-4"
                  >
                    <AlertTriangle
                      size={17}
                      className="mt-1 shrink-0 text-amber-400"
                    />
                    <div>
                      <span className="mr-2 font-mono text-[10px] text-slate-600">
                        INDICATOR {String(index + 1).padStart(2, "0")}
                      </span>
                      <p className="mt-1 text-sm leading-6 text-slate-300">
                        {indicator}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 08 */}
            <section
              id="defense"
              className="scroll-mt-8 rounded-xl border border-white/[0.07] bg-[#101722] p-6 md:p-8"
            >
              <SectionHeading
                number="08"
                title="Physical Security Controls"
                icon={<ShieldCheck size={20} />}
              />

              <div className="grid gap-4 md:grid-cols-2">
                {controls.map((control) => {
                  const Icon = control.icon;

                  return (
                    <div
                      key={control.title}
                      className="rounded-xl border border-white/[0.06] bg-[#0B111B] p-5 transition hover:border-amber-500/25"
                    >
                      <div className="mb-4 flex items-center gap-3">
                        <span className="rounded-lg border border-amber-500/20 bg-amber-500/[0.08] p-2.5 text-amber-400">
                          <Icon size={19} />
                        </span>
                        <h3 className="font-semibold text-white">
                          {control.title}
                        </h3>
                      </div>
                      <p className="text-sm leading-7 text-slate-400">
                        {control.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* 09 */}
            <section
              id="incident-response"
              className="scroll-mt-8 rounded-xl border border-white/[0.07] bg-[#101722] p-6 md:p-8"
            >
              <SectionHeading
                number="09"
                title="Incident Response and Recovery"
                icon={<ClipboardCheck size={20} />}
              />

              <p className="mb-6 leading-8 text-slate-300">
                When a physical security incident occurs, organizations
                should coordinate physical security, IT, and incident
                response personnel. The priority is to protect people,
                secure affected areas, preserve evidence, and determine
                whether digital systems or information were exposed.
              </p>

              <div className="space-y-4">
                {[
                  ["Protect people", "Follow emergency and safety procedures if an immediate threat exists."],
                  ["Notify security", "Report the incident to physical security and the appropriate incident-response contact."],
                  ["Secure the area", "Restrict further unauthorized access according to organizational procedures."],
                  ["Preserve evidence", "Retain relevant CCTV recordings, access logs, visitor records, and incident reports."],
                  ["Assess digital impact", "Determine whether credentials, workstations, devices, or confidential information may have been exposed."],
                  ["Recover and review", "Revoke compromised credentials, restore controls, and document lessons learned."],
                ].map(([title, description], index) => (
                  <div key={title} className="flex gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-amber-500/20 bg-amber-500/[0.08] font-mono text-xs text-amber-400">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="pt-1">
                      <h3 className="font-semibold text-white">{title}</h3>
                      <p className="mt-1 text-sm leading-7 text-slate-400">
                        {description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 10 */}
            <section
              id="soc"
              className="scroll-mt-8 overflow-hidden rounded-xl border border-amber-500/20 bg-[#111A27] p-6 md:p-8"
            >
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <SectionHeading
                  number="10"
                  title="SOC Analyst Investigation"
                  icon={<Activity size={20} />}
                />
                <span className="rounded-md border border-amber-500/20 bg-amber-500/[0.08] px-3 py-1.5 text-[10px] font-bold tracking-wider text-amber-400">
                  ANALYST VIEW
                </span>
              </div>

              <p className="leading-8 text-slate-300">
                A SOC analyst may work with physical security teams to
                investigate events that connect physical access with
                cybersecurity risks. The investigation should establish
                whether unauthorized entry occurred and whether the
                incident affected organizational information systems.
              </p>

              <div className="mt-7 space-y-4">
                {investigationSteps.map((step) => (
                  <div
                    key={step.number}
                    className="grid gap-3 rounded-lg border border-white/[0.06] bg-[#0B111B] p-4 sm:grid-cols-[42px_1fr]"
                  >
                    <span className="font-mono text-sm font-bold text-amber-400">
                      {step.number}
                    </span>
                    <div>
                      <h3 className="font-semibold text-white">{step.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-slate-400">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-7 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.05] p-5">
                <div className="mb-3 flex items-center gap-2 font-semibold text-emerald-400">
                  <CheckCircle2 size={19} />
                  Module Takeaway
                </div>
                <p className="text-sm leading-7 text-slate-300">
                  Physical security and cybersecurity are connected.
                  A compromised entrance, exposed credential, or
                  unauthorized workstation interaction may create
                  consequences far beyond the physical workplace.
                  Strong access controls, employee awareness, evidence
                  preservation, and coordinated incident response are
                  essential.
                </p>
              </div>
            </section>
            <div className="mt-10">
  <WorkplaceQuiz />
</div>

            {/* Navigation */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-7">
              <Link
                href="/learn/social-engineering/baiting"
                className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#101722] px-5 py-3 text-sm font-semibold text-slate-300 transition hover:border-amber-500/30 hover:text-white"
              >
                <ArrowLeft size={16} />
                Module 06
              </Link>

              <Link
                href="/learn"
                className="inline-flex items-center gap-2 rounded-lg bg-amber-400 px-5 py-3 text-sm font-bold text-[#17120A] transition hover:bg-amber-300"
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

/* Reusable components */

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
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-amber-500/20 bg-amber-500/[0.08] text-amber-400">
        {icon}
      </div>
      <div>
        <p className="mb-1 font-mono text-[10px] font-bold tracking-[0.2em] text-amber-400">
          SECTION {number}
        </p>
        <h2 className="text-xl font-bold leading-snug text-white md:text-2xl">
          {title}
        </h2>
      </div>
    </div>
  );
}

function Callout({
  title,
  children,
  variant = "amber",
}: {
  title: string;
  children: React.ReactNode;
  variant?: "amber";
}) {
  return (
    <div className="mt-6 rounded-lg border border-amber-500/20 bg-amber-500/[0.04] p-5">
      <div className="mb-2 flex items-center gap-2 text-sm font-bold text-amber-400">
        <Lightbulb size={17} />
        {title}
      </div>
      <p className="text-sm leading-7 text-slate-300">{children}</p>
    </div>
  );
}

function ConceptCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-lg border border-white/[0.06] bg-[#0B111B] p-5 transition hover:border-amber-500/25">
      <div className="mb-4 inline-flex rounded-lg border border-amber-500/20 bg-amber-500/[0.08] p-2.5 text-amber-400">
        {icon}
      </div>
      <h3 className="font-semibold text-white">{title}</h3>
      <p className="mt-2 text-sm leading-7 text-slate-400">{description}</p>
    </div>
  );
}

function Scenario({
  number,
  title,
  situation,
  risk,
  response,
}: {
  number: string;
  title: string;
  situation: string;
  risk: string;
  response: string;
}) {
  return (
    <article className="rounded-xl border border-white/[0.07] bg-[#0B111B] p-5 md:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono text-[10px] font-bold tracking-widest text-amber-400">
          {number}
        </span>
        <span className="rounded-md border border-white/10 px-2 py-1 text-[10px] text-slate-500">
          TRAINING SCENARIO
        </span>
      </div>

      <h3 className="text-lg font-bold text-white">{title}</h3>

      <div className="mt-4 space-y-4">
        <div>
          <p className="mb-1 text-xs font-bold uppercase tracking-wider text-slate-500">
            Situation
          </p>
          <p className="text-sm leading-7 text-slate-300">{situation}</p>
        </div>

        <div>
          <p className="mb-1 text-xs font-bold uppercase tracking-wider text-red-400">
            Potential Risk
          </p>
          <p className="text-sm leading-7 text-slate-300">{risk}</p>
        </div>

        <div>
          <p className="mb-1 text-xs font-bold uppercase tracking-wider text-emerald-400">
            Recommended Response
          </p>
          <p className="text-sm leading-7 text-slate-300">{response}</p>
        </div>
      </div>
    </article>
  );
}
