import { Briefcase } from "lucide-react";

export default function CareersPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-50 px-4 py-12 text-zinc-900 sm:px-6 lg:px-8">
      <section className="w-full max-w-4xl">
        <div className="rounded-2xl border border-zinc-200 bg-white p-8 text-center shadow-sm sm:p-12 lg:p-16">
          <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-900 text-white">
            <Briefcase className="h-5 w-5" />
          </div>

          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
            Careers
          </p>

          <h2 className="mt-3 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
            No Open Positions
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-zinc-600">
            Thank you for your interest in joining our journey. At the moment,
            we are not actively hiring for any roles. As an independently
            developed project, we are currently focused on improving the platform
            and delivering the best possible experience for our users.
          </p>

          <p className="mx-auto mt-4 max-w-2xl leading-8 text-zinc-600">
            While there are no career opportunities available right now, we
            truly appreciate your interest. Future opportunities will be
            announced on this page as the platform continues to grow.
          </p>

          <div className="mt-10 rounded-xl border border-zinc-200 bg-zinc-50 p-6 text-left sm:p-7">
            <h3 className="text-base font-semibold text-zinc-900 sm:text-lg">
              Stay Connected
            </h3>

            <p className="mt-2 text-sm leading-7 text-zinc-600 sm:text-base">
              Follow our updates and check back in the future for new career
              opportunities. We look forward to welcoming talented individuals
              when the time is right.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}