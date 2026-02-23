import Image from "next/image";
import {
  AlertCircle,
  Calendar,
  FileText,
  FlaskConical,
  GitBranch,
  Map,
  ShieldCheck,
} from "lucide-react";
import { SLIDES } from "./slides";
import { ThankYouCarousel } from "./thank-you-carousel";
import { cn } from "@/lib/utils";

const HOME_SECTIONS = [
  {
    index: 1,
    title: "Our Process — Agile Discipline",
    description: "How we’ll run sprints and ceremonies with your team — minimal time, maximum clarity.",
    Icon: Calendar,
  },
  {
    index: 2,
    title: "SRS Discipline",
    description: "Keeping your product’s requirements clear, current, and aligned with you.",
    Icon: FileText,
  },
  {
    index: 3,
    title: "Testing Discipline",
    description: "Rigorous testing so your product ships with confidence.",
    Icon: FlaskConical,
  },
  {
    index: 4,
    title: "Incident Discipline",
    description: "Your ticket system, our ownership — your customers stay happy.",
    Icon: AlertCircle,
  },
  {
    index: 5,
    title: "Quality Checks",
    description: "Continuous guardrails so your codebase stays healthy and secure.",
    Icon: ShieldCheck,
  },
  {
    index: 6,
    title: "Transition Process",
    description: "A clear path to hand over your platform so we can own it fully.",
    Icon: GitBranch,
  },
  {
    index: 7,
    title: "High-Level Roadmap",
    description: "What we’ll do in Month 1 and beyond — tailored to your product.",
    Icon: Map,
  },
];

const AGILE_ITEMS = [
  "2-week sprints",
  "Daily Scrum (15 mins max)",
  "Sprint planning — Once per sprint",
  "Sprint Review + Demo + Retrospective — Once per sprint",
];

const SRS_LIVE_LINK =
  "https://docs.google.com/document/d/1SGKrnOdUreZ09pop7JEk2K9nNCe4RbVZ2FsMm0Hyfkw/edit?tab=t.0";

const TESTING_ITEMS = [
  "Detailed test case documents so your product is never untested",
  "Manual and automated testing for full coverage",
  "80% coverage target so you ship with confidence",
  "API automation so your integrations stay reliable",
  "Playwright e2e scripts for real user flows",
  "AI-assisted testing where it helps your product quality",
];

const TEST_CASE_LINK =
  "https://docs.google.com/document/d/YOUR_TEST_CASE_DOC_ID/edit";

const ZOHO_DESK_LINK =
  "https://support.chargeonsite.com/agent/chargeonsite/all/tickets/list/all-cases";

const TRANSITION_LINK =
  "https://docs.google.com/document/d/1J7pOY0JLOeazOO7buZtWrAovcBLKtGW5Rl2d9qzX0ww/edit?tab=t.0";

const QUALITY_ITEMS = [
  "60+ linter rules so your code stays consistent and clean",
  "Rule coverage tracked so nothing slips through",
  "Testing coverage tracked so you see real quality metrics",
  "Vulnerabilities tracked and addressed early",
  "Outdated libraries flagged so your stack stays secure",
  "Commit conventions checked so your repo stays disciplined",
  "Every commit tied to Jira so you have full traceability",
];

export function SlideContent({
  index,
  className,
  onNavigateToSlide,
}: {
  index: number;
  className?: string;
  onNavigateToSlide?: (index: number) => void;
}) {
  const slide = SLIDES[index];
  if (!slide) return null;

  const isHome = slide.id === "home";
  const isAgile = slide.id === "agile";
  const isSrs = slide.id === "srs";
  const isTesting = slide.id === "testing";
  const isIncident = slide.id === "incident";
  const isQuality = slide.id === "quality";
  const isTransition = slide.id === "transition";
  const isRoadmap = slide.id === "roadmap";
  const isThankYou = slide.id === "thankyou";

  return (
    <section
      className={cn(
        "flex min-h-full w-full flex-col items-center justify-center px-12 py-16",
        !isAgile && !isSrs && !isTesting && !isIncident && !isQuality &&
          !isTransition && !isRoadmap && !isThankYou &&
          "text-center",
        className
      )}
    >
      {isHome ? (
        <>
          <div className="relative mb-12 flex h-14 w-48 items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logos/meridian.svg"
              alt="Meridian"
              className="h-10 w-auto object-contain text-foreground"
            />
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {slide.title}
          </h1>
          <p className="mt-4 max-w-md text-lg text-muted-foreground">
            How we’ll partner with you on your product and earn your confidence
            every step of the way.
          </p>
          {onNavigateToSlide && (
            <nav className="mt-8 grid w-full max-w-3xl grid-cols-1 gap-3 sm:grid-cols-2">
              {HOME_SECTIONS.map(({ index, title, description, Icon }) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => onNavigateToSlide(index)}
                  className="flex items-start gap-3 rounded-lg border border-border bg-card p-4 text-left shadow-sm transition-colors hover:bg-muted focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-foreground">{title}</p>
                    <p className="mt-0.5 text-sm text-muted-foreground">
                      {description}
                    </p>
                  </div>
                </button>
              ))}
            </nav>
          )}
        </>
      ) : isAgile ? (
        <div className="flex w-full max-w-5xl flex-col gap-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12">
            <div className="space-y-4">
              <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                {slide.title}
              </h2>
              <p className="text-muted-foreground">
                We run a tight, predictable rhythm so your team stays in the
                loop without the overhead. Here’s how we’ll work with you.
              </p>
              <div className="mt-6 flex flex-col gap-3">
                {AGILE_ITEMS.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 shadow-sm"
                  >
                    <span className="h-2 w-2 shrink-0 rounded-full bg-primary" />
                    <span className="text-base font-medium text-foreground">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-col items-center">
              <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-border bg-muted shadow-sm">
                <Image
                  src="/logos/communication.jpeg"
                  alt="Screenshot of our meetings"
                  fill
                  className="object-contain"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <p className="mt-2 text-sm text-muted-foreground">
                Real Sprint Review — the same cadence we’ll use with your product
              </p>
            </div>
          </div>
          <div className="border-t border-border pt-6">
            <h3 className="mb-4 text-lg font-semibold text-foreground">
              FAQ
            </h3>
            <div className="flex flex-col gap-4">
              <div className="rounded-lg border border-border bg-card px-4 py-3 shadow-sm">
                <p className="text-sm font-medium text-foreground">
                  How much of your time do we need per day?
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Just 15 minutes in the Daily Scrum — we keep it short so you can
                  focus on your business.
                </p>
              </div>
              <div className="rounded-lg border border-border bg-card px-4 py-3 shadow-sm">
                <p className="text-sm font-medium text-foreground">
                  How much of your time per sprint?
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  15 min × 5 days (Daily Scrum) + 1 hour (Sprint Review) + 30 min
                  (weekly leadership). In total:{" "}
                  <strong className="text-foreground">2h 45min per sprint</strong> —
                  we’re mindful of your calendar.
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : isSrs ? (
        <div className="w-full max-w-3xl space-y-6 text-left">
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {slide.title}
          </h2>
          <p className="text-muted-foreground">
            Your product’s requirements deserve a single source of truth. We
            maintain it with you so we’re always aligned.
          </p>
          <div className="flex flex-col gap-3">
            <div className="rounded-lg border border-border bg-card px-4 py-3 shadow-sm">
              <p className="text-base text-foreground">
                We follow <strong>ISO/IEC/IEEE 29148:2018</strong> so your
                requirements are captured and communicated to the highest
                standard.
              </p>
            </div>
            <div className="rounded-lg border border-border bg-card px-4 py-3 shadow-sm">
              <p className="text-base text-foreground">
                We write and continuously update the SRS with you throughout the
                project — so your product and our delivery stay in sync.
              </p>
            </div>
            <div className="rounded-lg border border-border bg-card px-4 py-3 shadow-sm">
              <p className="text-base text-foreground">
                The SRS is the central place for all requirement communication
                between your team and ours. No surprises.
              </p>
            </div>
          </div>
          <div className="pt-2">
            <a
              href={SRS_LIVE_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
            >
              View a live SRS from one of our engagements
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </a>
          </div>
          <div className="border-t border-border pt-6">
            <h3 className="mb-4 text-lg font-semibold text-foreground">
              FAQ
            </h3>
            <div className="flex flex-col gap-4">
              <div className="rounded-lg border border-border bg-card px-4 py-3 shadow-sm">
                <p className="text-sm font-medium text-foreground">
                  How often is the SRS updated?
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Continuously — as your product evolves and we refine scope with
                  you, the SRS stays current so we’re never building from an
                  outdated picture.
                </p>
              </div>
              <div className="rounded-lg border border-border bg-card px-4 py-3 shadow-sm">
                <p className="text-sm font-medium text-foreground">
                  What if we need to change requirements mid-sprint?
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  We log it, discuss impact and priority with you, and either
                  fit it in or schedule it for the next sprint. The SRS remains
                  the single source of truth so you always know where we stand.
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : isTesting ? (
        <div className="flex w-full max-w-4xl flex-col gap-8">
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {slide.title}
          </h2>
          <p className="text-muted-foreground">
            We treat your product’s quality as non-negotiable. Here’s how we
            ensure every release is reliable and ready for your users.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {TESTING_ITEMS.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 shadow-sm"
              >
                <span className="h-2 w-2 shrink-0 rounded-full bg-primary" />
                <span className="text-base font-medium text-foreground">
                  {item}
                </span>
              </div>
            ))}
          </div>
          <div>
            <a
              href={TEST_CASE_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
            >
              View a sample test case document from our work
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </a>
          </div>
          <div className="border-t border-border pt-6">
            <h3 className="mb-4 text-lg font-semibold text-foreground">
              FAQ
            </h3>
            <div className="flex flex-col gap-4">
              <div className="rounded-lg border border-border bg-card px-4 py-3 shadow-sm">
                <p className="text-sm font-medium text-foreground">
                  What does the 80% coverage mean for our product?
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  We target 80% coverage across unit, API, and e2e tests, with
                  extra focus on the flows that matter most to your users and
                  your business.
                </p>
              </div>
              <div className="rounded-lg border border-border bg-card px-4 py-3 shadow-sm">
                <p className="text-sm font-medium text-foreground">
                  How often will our product be tested?
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  On every change (via CI) and with full suites before each
                  release. You get confidence without slowing down delivery.
                </p>
              </div>
              <div className="rounded-lg border border-border bg-card px-4 py-3 shadow-sm">
                <p className="text-sm font-medium text-foreground">
                  Can we see how you document test cases?
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Absolutely. Use the link above to see a real example — we’re
                  happy to show you how we’ll protect your product quality.
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : isIncident ? (
        <div className="flex w-full max-w-3xl flex-col gap-6 text-left">
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {slide.title}
          </h2>
          <p className="text-muted-foreground">
            When something goes wrong, we own it. Your customers get a response
            — and your brand stays trusted.
          </p>
          <div className="flex flex-col gap-3">
            <div className="rounded-lg border border-border bg-card px-4 py-3 shadow-sm">
              <p className="text-base text-foreground">
                We’ll use <strong>your preferred ticket system</strong> — Jira,
                or whatever your team already uses. We adapt to you.
              </p>
            </div>
            <div className="rounded-lg border border-border bg-card px-4 py-3 shadow-sm">
              <p className="text-base text-foreground">
                Our SQA team monitors, prioritizes, and drives every incident to
                resolution. You don’t have to chase — we close the loop.
              </p>
            </div>
            <div className="rounded-lg border border-border bg-card px-4 py-3 shadow-sm">
              <p className="text-base text-foreground">
                We respond to <strong>your customers</strong> once the fix is live.
                So they stay happy, and you can trust that we’ve got their back.
              </p>
            </div>
          </div>
          <div>
            <a
              href={ZOHO_DESK_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
            >
              Open our support desk (Zoho Desk)
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </a>
          </div>
        </div>
      ) : isQuality ? (
        <div className="flex w-full max-w-4xl flex-col gap-6 text-left">
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {slide.title}
          </h2>
          <p className="text-muted-foreground">
            We don’t leave quality to chance. Your codebase gets continuous
            guardrails so it stays maintainable, secure, and ready to scale.
          </p>
          <div className="rounded-lg border-2 border-primary/30 bg-primary/5 px-4 py-3">
            <p className="text-base font-medium text-foreground">
              Powered by <strong className="text-primary">Ops4</strong> — our
              platform for keeping your product’s quality visible and under
              control
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {QUALITY_ITEMS.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 shadow-sm"
              >
                <span className="h-2 w-2 shrink-0 rounded-full bg-primary" />
                <span className="text-base font-medium text-foreground">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      ) : isTransition ? (
        <div className="flex w-full max-w-4xl flex-col gap-6 text-left">
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {slide.title}
          </h2>
          <p className="text-muted-foreground">
            We’ve designed this so you can hand over your platform with clarity
            and confidence. Once we have what we need, we take full ownership.
          </p>

          <div className="rounded-lg border border-border bg-card p-4 shadow-sm">
            <h3 className="mb-2 flex items-center gap-2 text-base font-semibold text-foreground">
              <span className="rounded bg-primary px-2 py-0.5 text-sm text-primary-foreground">
                Phase 1
              </span>
              What we need from you
            </h3>
            <p className="mb-3 text-sm text-muted-foreground">
              Credentials, documents, and access so we can take full ownership
              of your platform and keep it running without disruption.
            </p>
            <ul className="grid gap-1 text-sm text-muted-foreground sm:grid-cols-2">
              <li>• Source code & repo (GitHub, CI/CD)</li>
              <li>• Project management & issue trackers</li>
              <li>• Hosting & infrastructure (Vercel, Supabase, DB, domain/DNS, SSL)</li>
              <li>• Third-party (Stripe, Twilio, SendGrid, Firebase, Sentry, app stores)</li>
              <li>• Security & compliance (env vars, backups, OAuth)</li>
              <li>• Admin (design systems, billing, roles)</li>
              <li>• Documents (SRS, architecture, API docs, deployment, monitoring)</li>
              <li>• Testing (QA cases, bug list, release notes)</li>
            </ul>
          </div>

          <div className="rounded-lg border border-border bg-card p-4 shadow-sm">
            <h3 className="mb-2 flex items-center gap-2 text-base font-semibold text-foreground">
              <span className="rounded bg-primary px-2 py-0.5 text-sm text-primary-foreground">
                Phase 2
              </span>
              What we do next
            </h3>
            <p className="mb-3 text-sm text-muted-foreground">
              We run a thorough technical audit of your platform and give you a
              clear report with findings and recommendations — so you know
              exactly what we’ve found and what we’ll do about it.
            </p>
            <ul className="grid gap-1 text-sm text-muted-foreground sm:grid-cols-2">
              <li>• Product understanding (docs, run apps locally, map architecture)</li>
              <li>• Quality & code health (linting, coverage, dependency audit)</li>
              <li>• Infrastructure & build (CI/CD, iOS/Android/backend)</li>
              <li>• Stability & monitoring (crash logs, backup/restore)</li>
              <li>• Data & security (schema, RLS, RBAC, secrets)</li>
              <li>• Initial testing (test docs, app store testing)</li>
            </ul>
          </div>

          <div>
            <a
              href={TRANSITION_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
            >
              Full Transition Process document (for your team)
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </a>
          </div>
        </div>
      ) : isRoadmap ? (
        <div className="flex w-full max-w-4xl flex-col gap-6 text-left">
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {slide.title}
          </h2>
          <p className="text-muted-foreground">
            A clear path for your product: we start by owning the handover and
            stabilizing, then we build and optimize with you.
          </p>

          <div className="rounded-lg border border-border bg-card p-4 shadow-sm">
            <h3 className="mb-2 flex items-center gap-2 text-lg font-semibold text-foreground">
              <span className="rounded bg-primary px-2 py-0.5 text-sm text-primary-foreground">
                Month 1
              </span>
            </h3>
            <p className="mb-3 text-sm text-muted-foreground">
              We run through our transition process with you and start fixing
              critical bugs so your product is on solid ground from day one.
            </p>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>• SRS & test case writing (ongoing)</li>
              <li>• Improve code structure (if needed, side by side)</li>
              <li>• Add missing tests (if needed, side by side)</li>
              <li>• Stabilize CI/CD (if needed, side by side)</li>
              <li>• Improve logging & monitoring (if needed, side by side)</li>
            </ul>
          </div>

          <div className="rounded-lg border border-border bg-card p-4 shadow-sm">
            <h3 className="mb-3 flex items-center gap-2 text-lg font-semibold text-foreground">
              <span className="rounded bg-primary px-2 py-0.5 text-sm text-primary-foreground">
                2nd month onwards
              </span>
            </h3>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>• Feature development aligned with your SRS and priorities</li>
              <li>• Performance optimization so your product scales with you</li>
            </ul>
          </div>
        </div>
      ) : isThankYou ? (
        <div className="flex flex-col items-center justify-center gap-6 text-center">
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12">
            <div className="flex h-16 w-40 items-center justify-center sm:h-20 sm:w-48">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logos/meridian.svg"
                alt="Meridian"
                className="h-full w-auto object-contain text-foreground"
              />
            </div>
            <span className="text-2xl font-light text-muted-foreground sm:text-3xl">
              +
            </span>
            <div className="flex h-16 w-40 items-center justify-center sm:h-20 sm:w-48">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logos/6sense-logo.b79e7a60.svg"
                alt="6sense"
                className="h-full w-auto object-contain"
              />
            </div>
          </div>
          <h2 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Thank you
          </h2>
          <p className="max-w-md text-lg text-muted-foreground">
            A partnership for success. We’re ready to build with you — questions
            or want to go deeper? Let’s talk.
          </p>
          <ThankYouCarousel />
        </div>
      ) : (
        <>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {SLIDES[index]?.title ?? "Overview"}
          </h2>
          <p className="mt-6 max-w-xl text-muted-foreground">
            Add your content and talking points for this section here.
          </p>
        </>
      )}
    </section>
  );
}
