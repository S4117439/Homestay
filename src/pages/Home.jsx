import { Link } from "react-router-dom";
import { useState } from "react";

export default function Home() {
  const [showStudentModal, setShowStudentModal] = useState(false);
  const [showHostModal, setShowHostModal] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* TOP PURPLE NAV BAR */}
      <header className="bg-purple-600 text-white">
        <div className="max-w-5xl mx-auto flex items-center justify-between px-4 py-3">
          {/* Logo / title */}
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-white/20 flex items-center justify-center font-bold">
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

          {/* Mobile menu icon placeholder */}
          <button className="sm:hidden h-8 w-8 flex flex-col justify-center gap-1.5">
            <span className="h-[2px] w-full bg-white rounded" />
            <span className="h-[2px] w-full bg-white rounded" />
            <span className="h-[2px] w-full bg-white rounded" />
          </button>
        </div>
      </header>

      {/* HERO SECTION WITH OVERLAY */}
      <section className="relative">
        {/* Background image */}
        <div className="h-[360px] w-full bg-[url('https://images.pexels.com/photos/1181376/pexels-photo-1181376.jpeg?auto=compress&cs=tinysrgb&w=1600')] bg-cover bg-center" />
        {/* Purple gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-purple-700/90 to-purple-500/90" />

        {/* Hero content */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="max-w-3xl mx-auto px-4 text-center text-white">
            <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight mb-4">
              Intergenerational Living Made
              <br className="hidden sm:block" /> Simple
            </h1>
            <p className="text-sm sm:text-base text-purple-100 max-w-2xl mx-auto mb-8">
              Connect students with older hosts for meaningful exchanges. Students
              help with daily tasks in exchange for affordable accommodation.
            </p>

            {/* Hero buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              {/* Student -> open modal */}
              <button
                onClick={() => setShowStudentModal(true)}
                className="px-8 py-3 rounded-full bg-white text-purple-700 font-semibold shadow-lg hover:bg-purple-50 transition"
              >
                I&apos;m a Student
              </button>

              {/* Host -> open modal */}
              <button
                onClick={() => setShowHostModal(true)}
                className="px-8 py-3 rounded-full border border-purple-200 text-white font-semibold bg-purple-500/40 hover:bg-purple-500/60 transition"
              >
                I&apos;m a Host or Carer
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <main className="max-w-5xl mx-auto px-4 py-10">
        {/* Top label */}
        <p className="text-center text-xs font-semibold tracking-[0.25em] text-purple-600 mb-4">
          SAFE, SUPPORTIVE HOMESTAYS
        </p>

        {/* Main heading */}
        <section className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight mb-4">
            Affordable stays for students.
            <br />
            Everyday support for hosts.
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Our platform connects students who need low-cost or free accommodation with
            older or vulnerable people who would value a bit of extra help with everyday
            tasks – in a safe, supported way.
          </p>
        </section>

        {/* HOW IT WORKS CARD */}
        <section className="bg-white rounded-3xl shadow-md border border-slate-100 px-6 py-8 sm:px-10 sm:py-8 max-w-4xl mx-auto mb-10">
          <h2 className="text-xl sm:text-2xl font-semibold text-center mb-4">
            How it works
          </h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto mb-6">
            Clear expectations, light support, and a safe, stable home environment for
            everyone involved.
          </p>
          <ul className="list-disc text-gray-700 space-y-2 max-w-2xl mx-auto pl-5">
            <li>Students offer light support, not professional care.</li>
            <li>Hosts provide a safe, stable home environment.</li>
            <li>
              Clear expectations and house rules are agreed upfront with admin support.
            </li>
            <li>
              Our team can step in if something doesn&apos;t feel right or concerns are
              raised.
            </li>
          </ul>
        </section>

        {/* STATS STRIP */}
        <section className="max-w-4xl mx-auto mb-16 grid gap-6 sm:grid-cols-3">
          <div className="bg-white/90 rounded-3xl shadow-md border border-slate-100 px-6 py-5 text-center">
            <p className="text-3xl font-semibold text-purple-600 mb-1">2,500+</p>
            <p className="text-gray-600 text-sm">Successful matches</p>
          </div>

          <div className="bg-white/90 rounded-3xl shadow-md border border-slate-100 px-6 py-5 text-center">
            <p className="text-3xl font-semibold text-purple-600 mb-1">800+</p>
            <p className="text-gray-600 text-sm">Verified hosts</p>
          </div>

          <div className="bg-white/90 rounded-3xl shadow-md border border-slate-100 px-6 py-5 text-center">
            <p className="text-3xl font-semibold text-purple-600 mb-1">100%</p>
            <p className="text-gray-600 text-sm">Admin-facilitated support</p>
          </div>
        </section>

        {/* HOW IT WORKS – IMAGE CARDS */}
        <section className="max-w-6xl mx-auto mb-20 px-4">
          <h2 className="text-3xl font-semibold text-center mb-2">How It Works</h2>
          <p className="text-center text-gray-600 mb-10">
            Safe, admin-facilitated matching for intergenerational living.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Comfortable Living Spaces */}
            <article className="relative overflow-hidden rounded-3xl shadow-md bg-gradient-to-tr from-purple-700 via-purple-500 to-fuchsia-500 text-white h-64 flex items-end p-8">
              <div>
                <h3 className="text-xl font-semibold mb-2">Comfortable Living Spaces</h3>
                <p className="text-sm text-white/90 max-w-md">
                  Stay in a warm, welcoming home with your own room and clear expectations
                  agreed with hosts and admin.
                </p>
              </div>
            </article>

            {/* Meaningful Connections */}
            <article className="relative overflow-hidden rounded-3xl shadow-md bg-gradient-to-tr from-indigo-700 via-purple-500 to-pink-500 text-white h-64 flex items-end p-8">
              <div>
                <h3 className="text-xl font-semibold mb-2">Meaningful Connections</h3>
                <p className="text-sm text-white/90 max-w-md">
                  Build genuine relationships with older hosts while providing light
                  support and companionship.
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* FOR STUDENTS */}
        <section className="bg-slate-50 py-16">
          <div className="max-w-6xl mx-auto px-4">
            <h3 className="text-2xl sm:text-3xl font-semibold text-center mb-2">
              For Students
            </h3>
            <p className="text-center text-gray-600 mb-10 max-w-2xl mx-auto">
              A clear, step-by-step process to apply securely and move into a safe,
              supportive homestay.
            </p>

            <div className="grid gap-6 md:grid-cols-4">
              {/* 1. Browse Tasks */}
              <div className="rounded-3xl border border-purple-200 bg-white shadow-sm p-6 flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-full bg-purple-600 text-white flex items-center justify-center text-sm font-semibold mb-4">
                  1
                </div>
                <h4 className="font-semibold mb-2">Browse Tasks</h4>
                <p className="text-sm text-gray-600">
                  Search help requests in your area by task type and location.
                </p>
              </div>

              {/* 2. Apply Securely */}
              <div className="rounded-3xl border border-purple-200 bg-white shadow-sm p-6 flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-full bg-purple-600 text-white flex items-center justify-center text-sm font-semibold mb-4">
                  2
                </div>
                <h4 className="font-semibold mb-2">Apply Securely</h4>
                <p className="text-sm text-gray-600">
                  Submit your application with verified ID and university details.
                </p>
              </div>

              {/* 3. Admin Facilitation */}
              <div className="rounded-3xl border border-purple-200 bg-white shadow-sm p-6 flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-full bg-purple-600 text-white flex items-center justify-center text-sm font-semibold mb-4">
                  3
                </div>
                <h4 className="font-semibold mb-2">Admin Facilitation</h4>
                <p className="text-sm text-gray-600">
                  Our admin team reviews matches and facilitates all introductions.
                </p>
              </div>

              {/* 4. Start Helping */}
              <div className="rounded-3xl border border-purple-200 bg-white shadow-sm p-6 flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-full bg-purple-600 text-white flex items-center justify-center text-sm font-semibold mb-4">
                  4
                </div>
                <h4 className="font-semibold mb-2">Start Helping</h4>
                <p className="text-sm text-gray-600">
                  Move in, help with agreed tasks, and submit monthly check-ins.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FOR HOSTS */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-4">
            <h3 className="text-2xl sm:text-3xl font-semibold text-center mb-2">
              For Hosts
            </h3>
            <p className="text-center text-gray-600 mb-10 max-w-2xl mx-auto">
              Clear steps to list your home, be verified, and welcome a student safely.
            </p>

            <div className="grid gap-6 md:grid-cols-4">
              {/* 1. Post Tasks */}
              <div className="rounded-3xl border border-blue-200 bg-white shadow-sm p-6 flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-semibold mb-4">
                  1
                </div>
                <h4 className="font-semibold mb-2">Post Tasks</h4>
                <p className="text-sm text-gray-600">
                  Share the light help you need, like shopping, cooking, or tech support.
                </p>
              </div>

              {/* 2. Verification */}
              <div className="rounded-3xl border border-blue-200 bg-white shadow-sm p-6 flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-semibold mb-4">
                  2
                </div>
                <h4 className="font-semibold mb-2">Verification</h4>
                <p className="text-sm text-gray-600">
                  Upload required documents. Admin completes safety and background checks.
                </p>
              </div>

              {/* 3. Review Applications */}
              <div className="rounded-3xl border border-blue-200 bg-white shadow-sm p-6 flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-semibold mb-4">
                  3
                </div>
                <h4 className="font-semibold mb-2">Review Applications</h4>
                <p className="text-sm text-gray-600">
                  View matched student profiles and choose who feels right for your home.
                </p>
              </div>

              {/* 4. Rate & Review */}
              <div className="rounded-3xl border border-blue-200 bg-white shadow-sm p-6 flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-semibold mb-4">
                  4
                </div>
                <h4 className="font-semibold mb-2">Rate &amp; Review</h4>
                <p className="text-sm text-gray-600">
                  Leave monthly feedback to support the student recognition system.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* BROWSE HELP REQUESTS */}
        <section className="bg-slate-50 py-16">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-semibold text-center mb-2">
              Browse Help Requests
            </h2>
            <p className="text-center text-gray-600 mb-10 max-w-2xl mx-auto">
              Find opportunities to help while securing affordable accommodation.
            </p>

            {/* Simple search + filter bar (static for now) */}
            <div className="flex flex-col gap-4 md:flex-row md:items-center mb-8">
              <input
                type="text"
                placeholder="Search by location or task (e.g., Cambridge, shopping, companionship)"
                className="flex-1 rounded-full border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <select className="w-full md:w-44 rounded-full border border-slate-200 px-3 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500">
                <option>All categories</option>
                <option>Shopping</option>
                <option>Companionship</option>
                <option>Household support</option>
              </select>
            </div>

            {/* Example cards */}
            <div className="grid gap-6 md:grid-cols-2">
              {/* Card 1 */}
              <article className="rounded-3xl border border-purple-200 bg-white shadow-sm p-6 flex flex-col gap-3">
                <div className="flex items-center gap-3 text-xs font-semibold">
                  <span className="inline-flex items-center rounded-full bg-purple-100 px-3 py-1 text-purple-700">
                    Shopping
                  </span>
                  <span className="inline-flex items-center rounded-full bg-emerald-100 px-3 py-1 text-emerald-700">
                    Verified
                  </span>
                </div>
                <h3 className="text-lg font-semibold">Weekly Shopping Assistance</h3>
                <p className="text-sm text-gray-600">
                  Looking for a student to accompany me to the supermarket once a week
                  and help with bags.
                </p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>📍 Cambridge</li>
                  <li>🕒 2–3 hours per week</li>
                  <li>🏠 Private room with shared bathroom</li>
                </ul>
                <button className="mt-3 rounded-full bg-purple-600 px-4 py-2 text-sm font-medium text-white hover:bg-purple-700">
                  Request facilitation
                </button>
              </article>

              {/* Card 2 */}
              <article className="rounded-3xl border border-purple-200 bg-white shadow-sm p-6 flex flex-col gap-3">
                <div className="flex items-center gap-3 text-xs font-semibold">
                  <span className="inline-flex items-center rounded-full bg-pink-100 px-3 py-1 text-pink-700">
                    Companionship
                  </span>
                  <span className="inline-flex items-center rounded-full bg-emerald-100 px-3 py-1 text-emerald-700">
                    Verified
                  </span>
                </div>
                <h3 className="text-lg font-semibold">
                  Companionship &amp; Light Chores
                </h3>
                <p className="text-sm text-gray-600">
                  Evening company, light tidying, and the occasional cup of tea.
                </p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>📍 London</li>
                  <li>🕒 5–7 hours per week</li>
                  <li>🏠 Furnished room with ensuite</li>
                </ul>
                <button className="mt-3 rounded-full bg-purple-600 px-4 py-2 text-sm font-medium text-white hover:bg-purple-700">
                  Request facilitation
                </button>
              </article>
            </div>
          </div>
        </section>

        {/* STUDENT RECOGNITION SYSTEM */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-semibold text-center mb-2">
              Student Recognition System
            </h2>
            <p className="text-center text-gray-600 mb-10 max-w-2xl mx-auto">
              Build your reputation through consistent, quality help and earn badges
              for future placements.
            </p>

            <div className="grid gap-6 md:grid-cols-3">
              {/* Bronze */}
              <article className="rounded-3xl bg-amber-50 border border-amber-200 p-6 text-center shadow-sm">
                <div className="text-4xl mb-2">🥉</div>
                <h3 className="font-semibold mb-2">Bronze Tier</h3>
                <p className="text-sm text-gray-600 mb-4">
                  2 consecutive months of 4–5 star feedback.
                </p>
                <button className="rounded-full bg-amber-500 px-4 py-2 text-sm font-medium text-white hover:bg-amber-600">
                  Recognition badge
                </button>
              </article>

              {/* Silver */}
              <article className="rounded-3xl bg-slate-50 border border-slate-200 p-6 text-center shadow-sm">
                <div className="text-4xl mb-2">🥈</div>
                <h3 className="font-semibold mb-2">Silver Tier</h3>
                <p className="text-sm text-gray-600 mb-4">
                  4 consecutive months of strong, reliable support.
                </p>
                <button className="rounded-full bg-slate-700 px-4 py-2 text-sm font-medium text-white hover:bg-slate-900">
                  Recognition badge
                </button>
              </article>

              {/* Gold */}
              <article className="rounded-3xl bg-yellow-50 border border-yellow-200 p-6 text-center shadow-sm">
                <div className="text-4xl mb-2">🥇</div>
                <h3 className="font-semibold mb-2">Gold Tier</h3>
                <p className="text-sm text-gray-600 mb-4">
                  6+ months of excellent feedback and contributions.
                </p>
                <button className="rounded-full bg-yellow-500 px-4 py-2 text-sm font-medium text-white hover:bg-yellow-600">
                  Recognition badge
                </button>
              </article>
            </div>
          </div>
        </section>

        {/* STUDY SPACES & BENEFITS */}
        <section className="bg-slate-50 py-16">
          <div className="max-w-6xl mx-auto px-4 space-y-10">
            {/* Image-style cards */}
            <div className="grid gap-6 md:grid-cols-2">
              <article className="rounded-3xl overflow-hidden shadow-md bg-slate-900/80 text-white h-64 flex items-end p-8">
                <div>
                  <h3 className="text-xl font-semibold mb-2">Private Study Space</h3>
                  <p className="text-sm text-white/90 max-w-md">
                    Focus on your studies in a quiet, comfortable environment with
                    stable Wi-Fi and space to work.
                  </p>
                </div>
              </article>

              <article className="rounded-3xl overflow-hidden shadow-md bg-slate-800/80 text-white h-64 flex items-end p-8">
                <div>
                  <h3 className="text-xl font-semibold mb-2">Cozy Bedrooms</h3>
                  <p className="text-sm text-white/90 max-w-md">
                    Move into a fully furnished, welcoming bedroom curated for comfort
                    and safety.
                  </p>
                </div>
              </article>
            </div>

            {/* Monthly Feedback + Benefits */}
            <div className="grid gap-6 md:grid-cols-2">
              <article className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm">
                <h3 className="text-lg font-semibold mb-2">Monthly Feedback</h3>
                <p className="text-sm text-gray-600 mb-3">
                  Hosts and students complete a short monthly check-in to confirm
                  everything is on track.
                </p>
                <ul className="list-disc pl-5 text-sm text-gray-600 space-y-1">
                  <li>Capture issues early before they escalate.</li>
                  <li>Support fair, transparent recognition for students.</li>
                  <li>Give admins a clear view of placements.</li>
                </ul>
              </article>

              <article className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm">
                <h3 className="text-lg font-semibold mb-2">Benefits for Everyone</h3>
                <ul className="list-disc pl-5 text-sm text-gray-600 space-y-1">
                  <li>Lower accommodation costs for students.</li>
                  <li>Practical, day-to-day support for older hosts.</li>
                  <li>Reduced loneliness and stronger community ties.</li>
                  <li>Extra reassurance from admin-facilitated matching.</li>
                </ul>
              </article>
            </div>
          </div>
        </section>
      </main>

      {/* STUDENT REGISTRATION MODAL */}
      {showStudentModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <div className="w-full max-w-2xl rounded-2xl bg-white shadow-2xl">
            {/* Header */}
            <div className="flex items-start justify-between border-b px-6 py-4">
              <div>
                <h2 className="text-lg font-semibold">
                  Student Registration - Step 1 of 3
                </h2>
                <p className="text-sm text-gray-500">
                  Create your account to start finding affordable housing.
                </p>
              </div>
              <button
                onClick={() => setShowStudentModal(false)}
                className="rounded-full p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
                aria-label="Close"
              >
                ×
              </button>
            </div>

            {/* Form body */}
            <div className="px-6 py-6 space-y-4">
              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-100"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="student@university.edu"
                  className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-100"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">
                  University
                </label>
                <input
                  type="text"
                  placeholder="Your university name"
                  className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-100"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">
                  Password
                </label>
                <input
                  type="password"
                  placeholder="Create a secure password"
                  className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-100"
                />
              </div>
            </div>

            {/* Footer / button */}
            <div className="border-t px-6 py-4">
              <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-purple-600 py-3 text-sm font-semibold text-white hover:bg-purple-700">
                Continue
                <span className="text-lg leading-none">→</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* HOST REGISTRATION MODAL */}
      {showHostModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <div className="w-full max-w-2xl rounded-2xl bg-white shadow-2xl">
            {/* Header */}
            <div className="flex items-start justify-between border-b px-6 py-4">
              <div>
                <h2 className="text-lg font-semibold">
                  Host Registration - Step 1 of 3
                </h2>
                <p className="text-sm text-gray-500">
                  Register to offer affordable accommodation to students.
                </p>
              </div>
              <button
                onClick={() => setShowHostModal(false)}
                className="rounded-full p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
                aria-label="Close"
              >
                ×
              </button>
            </div>

            {/* Form body */}
            <div className="px-6 py-6 space-y-4">
              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-100"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="your.email@example.com"
                  className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-100"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">
                  Phone Number
                </label>
                <input
                  type="tel"
                  placeholder="Your contact number"
                  className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-100"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">
                  Password
                </label>
                <input
                  type="password"
                  placeholder="Create a secure password"
                  className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-100"
                />
              </div>
            </div>

            {/* Footer / button */}
            <div className="border-t px-6 py-4">
              <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-purple-600 py-3 text-sm font-semibold text-white hover:bg-purple-700">
                Continue
                <span className="text-lg leading-none">→</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
