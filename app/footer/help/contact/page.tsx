"use client";

import { useRouter } from "next/navigation";
import { MessageSquare, Phone, Mail, Clock, HelpCircle } from "lucide-react";

export default function ContactPage() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-zinc-50 text-zinc-900">
      {/* Header Section */}
      <section className="border-b border-zinc-200 bg-white">
        <div className="mx-auto w-full max-w-7xl px-5 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500 sm:text-sm">
            Contact Us
          </p>

          <h1 className="mt-4 max-w-4xl text-3xl font-bold leading-tight tracking-tight text-zinc-900 sm:text-4xl md:text-5xl lg:text-6xl">
            Let’s talk food, orders, or ideas.
          </h1>

          <p className="mt-6 max-w-3xl text-base leading-8 text-zinc-600 sm:text-lg">
            Have a question, feedback, or a collaboration inquiry? Reach out
            directly—no forms, bots, or waiting queues.
          </p>
        </div>
      </section>

      {/* Content Section */}
      <article className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8 md:p-10 lg:p-14">
          {/* Contact Hero Container */}
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-zinc-900 text-white">
              <MessageSquare className="h-7 w-7" />
            </div>

            <h2 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
              Get in Touch Directly
            </h2>

            <p className="mt-4 max-w-md text-base leading-7 text-zinc-600 sm:text-lg">
              Whether it’s about your meal, feedback on the website, or a
              business inquiry, you can connect straight with Harsh Wakade.
            </p>

            {/* Contact Cards */}
            <div className="mt-8 grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2">
              <a
                href="tel:+919420201240"
                className="flex items-start gap-3.5 rounded-xl border border-zinc-200 bg-zinc-50 p-5 text-left transition-colors hover:border-zinc-900 hover:bg-zinc-900 hover:text-white group"
              >
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-zinc-900 group-hover:text-white" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 group-hover:text-zinc-400">
                    Call / Phone
                  </p>
                  <p className="mt-1 text-base font-semibold text-zinc-900 group-hover:text-white">
                    +91 94202 01240
                  </p>
                </div>
              </a>

              <a
                href="mailto:harshadwakade1234@gmail.com"
                className="flex items-start gap-3.5 rounded-xl border border-zinc-200 bg-zinc-50 p-5 text-left transition-colors hover:border-zinc-900 hover:bg-zinc-900 hover:text-white group"
              >
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-zinc-900 group-hover:text-white" />
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 group-hover:text-zinc-400">
                    Email
                  </p>
                  <p className="mt-1 break-all text-base font-semibold text-zinc-900 group-hover:text-white">
                    harshadwakade1234@gmail.com
                  </p>
                </div>
              </a>
            </div>

            {/* Informational Callout */}
            <div className="mt-6 w-full max-w-2xl rounded-xl border border-zinc-200 bg-zinc-50 p-5 text-left text-sm leading-6 text-zinc-600">
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-zinc-900" />
                <div>
                  <span className="font-semibold text-zinc-900">
                    Best Way to Reach Out:
                  </span>{" "}
                  Call{" "}
                  <span className="font-medium text-zinc-900">
                    +91 94202 01240
                  </span>{" "}
                  for quick questions, or email{" "}
                  <span className="font-medium text-zinc-900">
                    harshadwakade1234@gmail.com
                  </span>{" "}
                  for detailed messages and feedback.
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => router.push("/footer/help/faqs")}
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-6 py-3 text-sm font-semibold text-zinc-900 transition-colors hover:border-zinc-900 hover:bg-zinc-900 hover:text-white cursor-pointer"
              >
                <HelpCircle className="h-4 w-4" /> Browse FAQs
              </button>
            </div>
          </div>

          <hr className="my-10 border-zinc-200" />

          {/* What You Can Reach Out About */}
          <h2 className="mb-8 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
            What You Can Reach Out For
          </h2>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-6">
              <h3 className="mb-2 text-lg font-semibold text-zinc-900">
                Order & Menu Inquiries
              </h3>
              <p className="text-sm leading-7 text-zinc-600 sm:text-base">
                Need help with an existing order, item availability, or special
                requests? Contact us directly and we will help sort it out
                promptly.
              </p>
            </div>

            <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-6">
              <h3 className="mb-2 text-lg font-semibold text-zinc-900">
                Feedback & Collaborations
              </h3>
              <p className="text-sm leading-7 text-zinc-600 sm:text-base">
                Have suggestions to improve the menu or platform experience, or
                want to discuss a partnership? Send an email anytime—every
                message is read personally.
              </p>
            </div>
          </div>

          {/* Quote Block */}
          <blockquote className="mt-12 rounded-xl border-l-4 border-zinc-900 bg-zinc-50 p-5 text-base italic leading-8 text-zinc-700 sm:p-8 sm:text-lg">
            Good conversations start with a simple hello. Reach out anytime—we’d
            love to hear from you.
          </blockquote>
        </div>
      </article>
    </main>
  );
}