"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  PackageCheck,
  RefreshCw,
  Undo2,
} from "lucide-react";

const MODES = {
  return: {
    label: "Return & Refund",
    icon: Undo2,
    code: "RTN-001",
    eta: "2–4 hrs review",
    resolution: "Refund back to original payment method or wallet once approved.",
    steps: [
      { n: "01", title: "Flag the order", desc: "Open the affected order and pick the item that didn't arrive right." },
      { n: "02", title: "Pick the reason", desc: "Missing item, wrong dish, or packaging issue—one tap selection." },
      { n: "03", title: "Instant review", desc: "Our team verifies the claim and triggers the refund automatically." },
    ],
  },
  replace: {
    label: "Fresh Replacement",
    icon: RefreshCw,
    code: "RPL-004",
    eta: "Priority re-dispatch",
    resolution: "A fresh replacement is prepared and dispatched at zero extra cost.",
    steps: [
      { n: "01", title: "Select damaged item", desc: "Tap the item from your recent order that needs to be replaced." },
      { n: "02", title: "Confirm delivery spot", desc: "Keep your current address or update delivery instructions." },
      { n: "03", title: "Kitchen priority", desc: "The replacement moves straight to preparation and heads your way." },
    ],
  },
} as const;

export default function ReturnsPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"return" | "replace">("return");
  const current = MODES[mode];
  const ModeIcon = current.icon;

  return (
    <main className="min-h-screen bg-white text-zinc-900">
      {/* Top Bar */}
      <div className="border-b border-zinc-200">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
          <button
            type="button"
            onClick={() => router.back()}
            className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-zinc-500 transition hover:text-zinc-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>

          <span className="font-mono text-xs uppercase tracking-widest text-zinc-400">
            Status: In Build
          </span>
        </div>
      </div>

      {/* Editorial Masthead */}
      <section className="border-b border-zinc-200 bg-zinc-50">
        <div className="mx-auto flex max-w-5xl flex-col justify-between gap-6 px-4 py-12 sm:px-6 md:flex-row md:items-end md:py-16">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
              Upcoming Module
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl">
              Returns &amp; Replacements
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
              A self-service claim center for missing, wrong, or damaged orders.
              Preview how both flows will work once we launch.
            </p>
          </div>

          {/* Interactive Mode Switcher */}
          <div className="inline-flex self-start rounded-xl border border-zinc-200 bg-white p-1 md:self-auto">
            <button
              type="button"
              onClick={() => setMode("return")}
              className={`cursor-pointer rounded-lg px-4 py-2 text-xs font-semibold transition ${
                mode === "return"
                  ? "bg-zinc-900 text-white"
                  : "text-zinc-600 hover:text-zinc-900"
              }`}
            >
              Return
            </button>
            <button
              type="button"
              onClick={() => setMode("replace")}
              className={`cursor-pointer rounded-lg px-4 py-2 text-xs font-semibold transition ${
                mode === "replace"
                  ? "bg-zinc-900 text-white"
                  : "text-zinc-600 hover:text-zinc-900"
              }`}
            >
              Replacement
            </button>
          </div>
        </div>
      </section>

      {/* Split Workspace */}
      <section className="mx-auto grid max-w-5xl grid-cols-1 gap-10 px-4 py-12 sm:px-6 md:grid-cols-12 md:py-16">
        {/* Left: Numbered Editorial Steps */}
        <div className="md:col-span-7">
          <p className="mb-6 font-mono text-xs uppercase tracking-widest text-zinc-400">
            How {current.label} Works
          </p>

          <div className="divide-y divide-zinc-200 border-t border-b border-zinc-200">
            {current.steps.map((step) => (
              <div key={step.n} className="flex gap-5 py-6">
                <span className="font-mono text-sm font-semibold text-zinc-400">
                  {step.n}
                </span>
                <div>
                  <h2 className="text-base font-semibold text-zinc-900">
                    {step.title}
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-zinc-600">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => router.push("/food")}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-zinc-800"
            >
              Explore Menu
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => router.back()}
              className="cursor-pointer rounded-lg border border-zinc-200 px-5 py-2.5 text-sm font-semibold text-zinc-700 transition hover:bg-zinc-50 hover:text-zinc-900"
            >
              Go Back
            </button>
          </div>
        </div>

        {/* Right: Claim Slip Preview */}
        <div className="md:col-span-5">
          <div className="rounded-2xl border border-dashed border-zinc-300 bg-zinc-50 p-6">
            <div className="flex items-center justify-between border-b border-zinc-200 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-900 text-white">
                  <ModeIcon className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-zinc-900">
                    Sample Claim Slip
                  </p>
                  <p className="font-mono text-[11px] text-zinc-500">
                    {current.code}
                  </p>
                </div>
              </div>
              <span className="rounded-md border border-zinc-200 bg-white px-2 py-0.5 font-mono text-[10px] font-medium uppercase text-zinc-500">
                Draft
              </span>
            </div>

            <div className="space-y-4 py-5 text-sm">
              <div className="flex justify-between">
                <span className="text-zinc-500">Request Type</span>
                <span className="font-medium text-zinc-900">
                  {current.label}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Expected Speed</span>
                <span className="font-medium text-zinc-900">{current.eta}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Photo Upload</span>
                <span className="font-medium text-zinc-900">Optional</span>
              </div>
            </div>

            <div className="rounded-xl bg-white p-4 border border-zinc-200">
              <div className="flex items-start gap-2.5">
                <PackageCheck className="mt-0.5 h-4 w-4 shrink-0 text-zinc-900" />
                <p className="text-xs leading-relaxed text-zinc-600">
                  {current.resolution}
                </p>
              </div>
            </div>

            <p className="mt-5 text-center text-[11px] text-zinc-400">
              Need help with an order right now? Visit the Help Center to reach
              us directly.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}