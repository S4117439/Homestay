import { Link } from "react-router-dom";

export default function Knowledge() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* TOP NAV BAR (same as Home) */}
      <header className="bg-purple-600 text-white">
        <div className="max-w-5xl mx-auto flex items-center justify-between px-4 py-3">
          {/* Logo / title */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center font-bold">
              H
            </div>
            <span className="font-semibold tracking-wide uppercase text-sm">
              Homestay Exchange
            </span>
          </div>

          {/* Desktop nav */}
          <nav className="hidden sm:flex items-center gap-6 text-sm text-purple-100">
            <Link to="/browse" className="hover:text-white">
              Browse Tasks
            </Link>
            <Link to="/safeguarding" className="hover:text-white">
              Safeguarding
            </Link>
            <Link to="/knowledge" className="hover:text-white">
              Knowledge Hub
            </Link>
            <Link to="/help" className="hover:text-white">
              Get Help
            </Link>
          </nav>

          {/* Mobile menu icon – just visual, no logic yet */}
          <button className="sm:hidden w-8 h-8 flex flex-col justify-center gap-1.5">
            <span className="h-[2px] w-full bg-white rounded"></span>
            <span className="h-[2px] w-full bg-white rounded"></span>
            <span className="h-[2px] w-full bg-white rounded"></span>
          </button>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="max-w-5xl mx-auto px-4 py-10 space-y-8">
        {/* Page title */}
        <section className="text-center">
          <p className="text-xs font-semibold tracking-[0.25em] text-purple-600 mb-3">
            RESOURCES & GUIDANCE
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold mb-3">
            Knowledge Hub
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Resources, guidance, and answers to help you navigate the platform
            as a student or host.
          </p>
        </section>

        {/* Resource cards */}
        <section className="grid gap-5">
          {/* Card 1 */}
          <article className="bg-white rounded-3xl border border-slate-100 shadow-sm px-6 py-5 flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-purple-50 flex items-center justify-center">
              <span className="text-purple-600 text-lg">📘</span>
            </div>
            <div>
              <h2 className="text-lg font-semibold mb-1">Homestay Rights</h2>
              <p className="text-gray-600 text-sm">
                Understand your rights and responsibilities as a host or
                student, including what&apos;s expected day-to-day.
              </p>
            </div>
          </article>

          {/* Card 2 */}
          <article className="bg-white rounded-3xl border border-slate-100 shadow-sm px-6 py-5 flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-purple-50 flex items-center justify-center">
              <span className="text-purple-600 text-lg">📄</span>
            </div>
            <div>
              <h2 className="text-lg font-semibold mb-1">Housing Resources</h2>
              <p className="text-gray-600 text-sm">
                Access to housing support services, local advice, and links to
                specialist organisations if extra help is needed.
              </p>
            </div>
          </article>

          {/* Card 3 */}
          <article className="bg-white rounded-3xl border border-slate-100 shadow-sm px-6 py-5 flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-purple-50 flex items-center justify-center">
              <span className="text-purple-600 text-lg">⚖️</span>
            </div>
            <div>
              <h2 className="text-lg font-semibold mb-1">Legal Guidance</h2>
              <p className="text-gray-600 text-sm">
                Plain-language information on tenancy agreements, boundaries,
                and what to do if something goes wrong.
              </p>
            </div>
          </article>

          {/* Card 4 */}
          <article className="bg-white rounded-3xl border border-slate-100 shadow-sm px-6 py-5 flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-purple-50 flex items-center justify-center">
              <span className="text-purple-600 text-lg">❓</span>
            </div>
            <div>
              <h2 className="text-lg font-semibold mb-1">FAQs</h2>
              <p className="text-gray-600 text-sm">
                Quick answers to common questions about matching, verification,
                payments, safeguarding, and support.
              </p>
            </div>
          </article>
        </section>
      </main>
    </div>
  );
}
