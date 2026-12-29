"use client";

import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  BadgePercent,
  Check,
  RotateCcw,
  Store,
  Wallet,
} from "lucide-react";

const modules = [
  {
    icon: Wallet,
    name: "Wallet",
    note: "Instant top-ups and one-tap checkout payments",
    status: "In Development",
    active: true,
  },
  {
    icon: RotateCcw,
    name: "Refunds",
    note: "Live tracking for cancelled or adjusted orders",
    status: "In Development",
    active: true,
  },
  {
    icon: Store,
    name: "Store Balance",
    note: "Auto-applied credits across future orders",
    status: "Upcoming",
    active: false,
  },
  {
    icon: BadgePercent,
    name: "Cashback",
    note: "Order rewards credited straight to your account",
    status: "Planned",
    active: false,
  },
];

const steps = [
  { label: "Interface", done: true },
  { label: "Ledger API", done: false, current: true },
  { label: "Security", done: false },
  { label: "Release", done: false },
];

export default function WalletPage() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-zinc-50 text-zinc-900">
      {/* Minimal Header */}
      <header className="mx-auto flex max-w-4xl items-center justify-between px-4 py-6 sm:px-6">
        <button
          type="button"
          onClick={() => router.back()}
          className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-zinc-600 transition hover:text-zinc-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>

        <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-700">
          <span className="h-1.5 w-1.5 rounded-full bg-zinc-900" />
          Work in Progress
        </span>
      </header>

      {/* Main Centered Container */}
      <div className="mx-auto max-w-4xl px-4 pb-20 pt-4 sm:px-6">
        {/* Hero Headline */}
        <div className="mx-auto max-w-xl text-center">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-5xl">
            Your wallet is on the way.
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-zinc-600 sm:text-base">
            We&apos;re building a single place to manage your wallet, track
            refunds, apply store balance, and collect cashback.
          </p>
        </div>

        {/* Sleek Preview Card Mockup */}
        <div className="mx-auto mt-10 max-w-lg rounded-3xl border border-zinc-200 bg-white p-3 shadow-sm">
          <div className="rounded-2xl bg-zinc-900 p-6 text-white sm:p-7">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-widest text-zinc-400">
                  Total Balance
                </p>
                <p className="mt-2 font-mono text-3xl font-semibold tracking-tight text-white">
                  ₹ ••••.••
                </p>
              </div>
              <span className="rounded-md bg-white/10 px-2.5 py-1 text-[11px] font-medium text-zinc-300">
                Preview
              </span>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-3 border-t border-white/10 pt-5">
              <div>
                <p className="text-[10px] uppercase tracking-wider text-zinc-400">
                  Refunds
                </p>
                <p className="mt-1 font-mono text-sm font-medium text-zinc-200">
                  ₹ —
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-zinc-400">
                  Store Credit
                </p>
                <p className="mt-1 font-mono text-sm font-medium text-zinc-200">
                  ₹ —
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-zinc-400">
                  Cashback
                </p>
                <p className="mt-1 font-mono text-sm font-medium text-zinc-200">
                  ₹ —
                </p>
              </div>
            </div>
          </div>

          {/* Progress Rail */}
          <div className="px-3 pb-2 pt-5">
            <div className="grid grid-cols-4 gap-2">
              {steps.map((step) => (
                <div key={step.label} className="space-y-2">
                  <div
                    className={`h-1 w-full rounded-full ${
                      step.done
                        ? "bg-zinc-900"
                        : step.current
                          ? "bg-zinc-400"
                          : "bg-zinc-200"
                    }`}
                  />
                  <div className="flex items-center gap-1">
                    {step.done && <Check className="h-3 w-3 text-zinc-900" />}
                    <span
                      className={`text-[11px] font-medium ${
                        step.done || step.current
                          ? "text-zinc-900"
                          : "text-zinc-400"
                      }`}
                    >
                      {step.label}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Clean Ledger List */}
        <div className="mx-auto mt-12 max-w-2xl overflow-hidden rounded-2xl border border-zinc-200 bg-white divide-y divide-zinc-200">
          {modules.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.name}
                className="flex items-center justify-between gap-4 px-5 py-4"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-zinc-100 text-zinc-900">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-zinc-900">
                      {item.name}
                    </p>
                    <p className="truncate text-xs text-zinc-500 sm:text-sm">
                      {item.note}
                    </p>
                  </div>
                </div>

                <span
                  className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium ${
                    item.active
                      ? "bg-zinc-900 text-white"
                      : "bg-zinc-100 text-zinc-600"
                  }`}
                >
                  {item.status}
                </span>
              </div>
            );
          })}
        </div>

        {/* Bottom Actions */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => router.push("/food")}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-zinc-800"
          >
            Browse Menu
            <ArrowUpRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => router.back()}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-700 transition hover:bg-zinc-100 hover:text-zinc-900"
          >
            Go Back
          </button>
        </div>
      </div>
    </main>
  );
}