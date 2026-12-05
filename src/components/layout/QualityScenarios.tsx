"use client";

import { useRef } from "react";
import { ArrowLeft, ArrowRight, GitBranch, Layers, ScanLine, Workflow } from "lucide-react";

const scenarios = [
  {
    icon: ScanLine,
    title: "Everyone agrees on the feature. Everyone means something different.",
    approach: "Before development, I walk through real user scenarios with the business and engineering teams. Who can approve a request? What happens when it’s already been approved?",
    expertise: "Requirements review, acceptance criteria, and risk-based test design.",
  },
  {
    icon: Workflow,
    title: "The screens work. The workflow breaks between systems.",
    approach: "I trace what happens when a request times out, a user retries, or an integration responds late. Could the same order be submitted twice? Can the user recover?",
    expertise: "API and integration testing, test data design, and defect investigation.",
  },
  {
    icon: Layers,
    title: "AI speeds up delivery. The evidence hasn’t caught up.",
    approach: "I identify what behavior changed and which critical journeys it touches. Then I review AI-assisted test ideas against the requirements and run the checks that matter.",
    expertise: "Risk assessment, exploratory testing, and human review of AI-assisted test design.",
  },
  {
    icon: GitBranch,
    title: "Automation is green. The release still carries risk.",
    approach: "I check what the suite covers, which failures should stop a deployment, and what we can safely verify once it’s live.",
    expertise: "Critical-journey automation in CI, staging regression, and post-deployment smoke checks.",
  },
];

export function QualityScenarios() {
  const row = useRef<HTMLUListElement>(null);

  function scroll(direction: number) {
    const list = row.current;
    const firstCard = list?.children[0] as HTMLElement | undefined;
    if (!list || !firstCard) return;

    const gap = parseFloat(window.getComputedStyle(list).columnGap);
    list.scrollBy({
      left: direction * (firstCard.offsetWidth + gap),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  return (
    <>
      <div className="mb-4 flex justify-end gap-2">
        <button type="button" aria-label="Previous scenario" aria-controls="quality-scenarios" onClick={() => scroll(-1)} className="rounded-full border border-slate-300 p-3 hover:bg-slate-100">
          <ArrowLeft size={18} aria-hidden="true" />
        </button>
        <button type="button" aria-label="Next scenario" aria-controls="quality-scenarios" onClick={() => scroll(1)} className="rounded-full border border-slate-300 p-3 hover:bg-slate-100">
          <ArrowRight size={18} aria-hidden="true" />
        </button>
      </div>
      <ul ref={row} id="quality-scenarios" tabIndex={0} aria-label="Software quality scenarios" className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4">
        {scenarios.map(({ icon: Icon, title, approach, expertise }) => (
          <li key={title} className="flex w-[87%] shrink-0 snap-start flex-col rounded-2xl border border-slate-200 bg-white p-6 sm:w-[23rem]">
            <Icon className="mb-5 text-teal-700" size={25} aria-hidden="true" />
            <h3 className="mb-5 text-xl font-semibold leading-tight">{title}</h3>
            <dl className="flex grow flex-col gap-5 text-sm leading-relaxed">
              <div className="grow">
                <dt className="font-semibold text-slate-900">How I spot it</dt>
                <dd className="mt-1 text-slate-600">{approach}</dd>
              </div>
              <div className="border-t border-slate-100 pt-4">
                <dt className="font-semibold text-teal-800">Expertise I bring</dt>
                <dd className="mt-1 text-slate-600">{expertise}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
    </>
  );
}
