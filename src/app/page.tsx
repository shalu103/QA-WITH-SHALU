import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight, BadgeCheck, Code2, Mail, UsersRound } from "lucide-react";
import { QualityScenarios } from "@/components/layout/QualityScenarios";
import { contactDetails } from "@/lib/contact";

export const metadata: Metadata = {
  title: { absolute: "Scope to Signal | QA Architecture & Business UAT" },
  description:
    "Shalu Sharma helps businesses define software acceptance, coordinate UAT with delivery partners, and evaluate release readiness.",
  openGraph: {
    siteName: "Scope to Signal",
    title: "Scope to Signal | QA Architecture & Business UAT",
    description: "Independent QA and UAT support from Shalu Sharma.",
  },
  twitter: {
    card: "summary",
    title: "Scope to Signal | QA Architecture & Business UAT",
    description: "Independent QA and UAT support from Shalu Sharma.",
  },
};

const inquiryLink = `mailto:${contactDetails.email}?subject=Software%20project%20inquiry`;

const lifecycle = [
  "Define acceptance",
  "Design for failure",
  "Test across layers",
  "Automate critical checks",
  "Verify the release",
];

const engagement = [
  {
    title: "Before development",
    detail: "Turn business needs into acceptance criteria, clarify responsibilities, and flag scope or workflow gaps with your delivery team.",
  },
  {
    title: "During delivery",
    detail: "Coordinate demos and UAT with business users, prioritize reproducible issues, and track fixes and decisions with the vendor.",
  },
  {
    title: "Before go-live",
    detail: "Summarize what was tested, what’s open, and what I’d address before release. Your business makes the sign-off decision.",
  },
];

export default function HomePage() {
  return (
    <div className="bg-[#f7f8f4] font-sans text-[#102426]">
      <header className="border-b border-white/15 bg-[#102426] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-6 py-5 lg:px-12">
          <Link href="/" className="text-xl font-semibold tracking-tight">Scope <span className="text-teal-300">to</span> Signal</Link>
          <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-200">
            <a href="#quality" className="hover:text-white">QA approach</a>
            <a href="#uat" className="hover:text-white">UAT services</a>
            <a href="#founder" className="hover:text-white">Founder</a>
            <Link href="/blog" className="hover:text-white">Insights</Link>
          </nav>
        </div>
      </header>

      <main>
        <section id="quality" aria-labelledby="quality-title">
          <div className="bg-[#102426] text-white">
            <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-[1.3fr_1fr] md:items-center md:py-24 lg:gap-20 lg:px-12">
              <div>
                <p className="mb-5 text-sm font-medium text-teal-300">QA Architecture &amp; Business UAT · Shalu Sharma</p>
                <h1 id="quality-title" className="font-serif text-5xl leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">Quality starts before the first line of code.</h1>
                <p className="mt-6 max-w-lg text-lg leading-relaxed text-slate-300">I help teams define what good looks like, design for the ways software can fail, and build the checks they’ll rely on in production.</p>
                <a href="#uat" className="mt-8 inline-flex items-center gap-3 rounded-full bg-teal-200 px-5 py-3 font-semibold text-[#102426] hover:bg-teal-100">
                  Explore UAT services <ArrowDown size={17} aria-hidden="true" />
                </a>
              </div>
              <ol aria-label="QA lifecycle" className="rounded-2xl border border-white/20 bg-white/5 p-6 sm:p-8">
                {lifecycle.map((stage) => (
                  <li key={stage} className="relative flex items-center gap-4 py-3 before:h-2 before:w-2 before:shrink-0 before:rounded-full before:bg-teal-300 after:absolute after:left-[3px] after:top-[calc(50%+7px)] after:h-[calc(100%-14px)] after:w-px after:bg-white/25 last:after:hidden">
                    <span className="text-base font-medium text-slate-100">{stage}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <div className="agency-reveal mx-auto max-w-7xl px-6 py-14 lg:px-12">
            <h2 className="font-serif text-3xl tracking-tight sm:text-4xl">What breaks in real software</h2>
            <QualityScenarios />
          </div>
        </section>

        <section id="uat" aria-labelledby="uat-title" className="agency-reveal border-t border-teal-900/10 bg-[#e3efeb]">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-2 lg:px-12">
            <div>
              <h2 id="uat-title" className="font-serif text-4xl leading-tight tracking-tight sm:text-5xl">Your QA and UAT representative with your software vendor.</h2>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-slate-700">You know how your business should work. I help make sure the website, portal, or mobile app your vendor delivers supports it.</p>
              <div className="mt-7 flex flex-wrap items-center gap-5">
                <a href={inquiryLink} className="inline-flex items-center gap-2 rounded-full bg-[#102426] px-5 py-3 font-semibold text-white hover:bg-teal-900">
                  <Mail size={18} aria-hidden="true" /> Discuss your software project
                </a>
                <a href="#uat-engagement" className="inline-flex items-center gap-2 font-semibold text-teal-900 underline underline-offset-4">
                  What’s included <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>
            </div>
            <ol id="uat-engagement" aria-label="What a UAT engagement includes" className="divide-y divide-teal-900/15 rounded-2xl border border-teal-900/10 bg-white/75 px-6">
              {engagement.map(({ title, detail }) => (
                <li key={title} className="py-6">
                  <h3 className="text-lg font-semibold">{title}</h3>
                  <p className="mt-2 leading-relaxed text-slate-700">{detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="founder" aria-labelledby="founder-title" className="agency-reveal border-t border-teal-900/10">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-[1fr_1.15fr] lg:gap-20 lg:px-12 lg:py-24">
            <div>
              <h2 id="founder-title" className="font-serif text-4xl leading-tight tracking-tight sm:text-5xl">Meet Shalu Sharma</h2>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-slate-700">
                I’m an ISTQB-certified Senior Quality Analyst. I’ve led teams, planned testing across releases, and worked with business stakeholders and developers to resolve issues before launch.
              </p>
              <a href={inquiryLink} className="mt-7 inline-flex items-center gap-2 font-semibold text-teal-900 underline underline-offset-4">
                Discuss your software project <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
            <ul className="divide-y divide-teal-100 rounded-2xl border border-teal-900/10 bg-white px-6 sm:px-8">
              {[
                { icon: UsersRound, title: "QA leadership", detail: "Led a team of six to seven testers, planned release testing, and communicated risks to stakeholders." },
                { icon: BadgeCheck, title: "Hands-on testing", detail: "Tested web and mobile workflows, validated APIs with Postman, and tracked defects through verification." },
                { icon: Code2, title: "Engineering perspective", detail: "Earlier Python and Django development experience helps me work through technical findings with delivery teams." },
              ].map(({ icon: Icon, title, detail }) => (
                <li key={title} className="flex gap-4 py-6">
                  <Icon className="mt-1 shrink-0 text-teal-700" size={22} aria-hidden="true" />
                  <div>
                    <h3 className="font-semibold">{title}</h3>
                    <p className="mt-1 leading-relaxed text-slate-600">{detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="bg-[#102426] text-slate-200">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-3 px-6 py-6 text-sm lg:px-12">
          <span>Scope to Signal · Shalu Sharma</span>
          <a className="underline underline-offset-4" href={inquiryLink}>Email Shalu</a>
        </div>
      </footer>
    </div>
  );
}
