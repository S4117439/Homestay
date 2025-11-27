export default function Help() {
  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8">

      {/* Top Purple Bar */}
      <div className="bg-purple-600 text-white text-xl font-bold px-4 py-4 rounded-md shadow-md mb-8">
        HOMESTAY
      </div>

      {/* Report System Card */}
      <section className="bg-white rounded-2xl shadow-md p-6 border border-gray-200 mb-8">
        <div className="flex justify-center mb-3">
          <div className="bg-purple-100 text-purple-600 w-12 h-12 rounded-full flex items-center justify-center text-2xl font-bold">
            !
          </div>
        </div>

        <h2 className="text-2xl font-bold text-center mb-2">Report System</h2>
        <p className="text-center text-gray-600">
          "Get Help" button available on every page for immediate admin assistance.
        </p>
      </section>

            {/* LEGAL COMPLIANCE CARD */}
      <section className="bg-white rounded-2xl shadow-md p-6 border border-gray-200 mb-8">
        <h2 className="text-2xl font-bold mb-4">Legal Compliance</h2>

        <ul className="space-y-2 text-gray-700">
          <li className="flex gap-2">
            <span className="text-purple-500 mt-[1px]">✔</span>
            <span>Equality Act compliance guidance</span>
          </li>
          <li className="flex gap-2">
            <span className="text-purple-500 mt-[1px]">✔</span>
            <span>Dispute resolution procedures</span>
          </li>
          <li className="flex gap-2">
            <span className="text-purple-500 mt-[1px]">✔</span>
            <span>Housing rights information</span>
          </li>
          <li className="flex gap-2">
            <span className="text-purple-500 mt-[1px]">✔</span>
            <span>Safeguarding responsibilities</span>
          </li>
          <li className="flex gap-2">
            <span className="text-purple-500 mt-[1px]">✔</span>
            <span>Data protection (GDPR compliant)</span>
          </li>
        </ul>
      </section>

      {/* NEED HELP CARD */}
      <section className="bg-white rounded-2xl shadow-md p-6 border border-gray-200 mb-8">
        <h2 className="text-2xl font-bold mb-2">Need Help?</h2>
        <p className="text-gray-600 mb-4">
          Our admin team is here to help with any concerns.
        </p>

        <div className="border border-purple-200 rounded-2xl p-4 flex flex-col gap-3">
          <div className="flex items-center gap-2 text-purple-600 font-semibold">
            <span className="text-xl">📞</span>
            <span>24/7 Support</span>
          </div>

          <button className="mt-1 w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2.5 rounded-full">
            Report a Problem
          </button>

          <p className="text-xs text-gray-500 text-center mt-1">
            All reports are confidential and reviewed within 24 hours.
          </p>
        </div>
      </section>

      {/* KNOWLEDGE HUB HEADER */}
      <section className="mb-4">
        <h2 className="text-3xl font-bold mb-2">Knowledge Hub</h2>
        <p className="text-gray-600">
          Resources, guidance, and answers to help you navigate the platform.
        </p>
      </section>

      {/* FIRST KNOWLEDGE HUB CARD (Homestay Rights) */}
      <section className="bg-white rounded-2xl shadow-md p-6 border border-gray-200 mb-4 flex gap-4 items-start">
        <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
          <span className="text-purple-600 text-xl">📘</span>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-1">Homestay Rights</h3>
          <p className="text-gray-600 text-sm">
            Understand your rights and responsibilities as a host or student.
          </p>
        </div>
      </section>
      {/* Housing Resources */}
      <section className="bg-white rounded-2xl shadow-md p-6 border border-gray-200 mb-4 flex gap-4 items-start">
        <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
          <span className="text-purple-600 text-xl">📄</span>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-1">Housing Resources</h3>
          <p className="text-gray-600 text-sm">
            Access to housing support services and local resources.
          </p>
        </div>
      </section>

      {/* Legal Guidance */}
      <section className="bg-white rounded-2xl shadow-md p-6 border border-gray-200 mb-4 flex gap-4 items-start">
        <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
          <span className="text-purple-600 text-xl">⚖️</span>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-1">Legal Guidance</h3>
          <p className="text-gray-600 text-sm">
            Information on tenancy agreements and legal protections.
          </p>
        </div>
      </section>

      {/* FAQs HUB CARD */}
      <section className="bg-white rounded-2xl shadow-md p-6 border border-gray-200 mb-8 flex gap-4 items-start">
        <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
          <span className="text-purple-600 text-xl">❓</span>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-1">FAQs</h3>
          <p className="text-gray-600 text-sm">
            Answers to common questions about the homestay exchange.
          </p>
        </div>
      </section>
            {/* FAQ SECTION */}
      <section className="mb-8">
        <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>

        <div className="bg-white rounded-2xl shadow-md border border-gray-200 divide-y">
          {/* Question 1 */}
          <details className="group p-4">
            <summary className="flex justify-between items-center cursor-pointer list-none">
              <span className="font-medium text-gray-900">
                How does the matching process work?
              </span>
              <span className="text-gray-400 group-open:rotate-180 transition-transform">
                ▼
              </span>
            </summary>
            <p className="mt-2 text-gray-600 text-sm">
              Students and hosts complete a short profile. Our team reviews preferences,
              support needs, and home setup to suggest safe, compatible matches.
            </p>
          </details>

          {/* Question 2 */}
          <details className="group p-4">
            <summary className="flex justify-between items-center cursor-pointer list-none">
              <span className="font-medium text-gray-900">
                What verification is required?
              </span>
              <span className="text-gray-400 group-open:rotate-180 transition-transform">
                ▼
              </span>
            </summary>
            <p className="mt-2 text-gray-600 text-sm">
              We verify ID, basic background information, and emergency contacts for
              both students and hosts before any stay is confirmed.
            </p>
          </details>

          {/* Question 3 */}
          <details className="group p-4">
            <summary className="flex justify-between items-center cursor-pointer list-none">
              <span className="font-medium text-gray-900">
                Is there a cost to use the platform?
              </span>
              <span className="text-gray-400 group-open:rotate-180 transition-transform">
                ▼
              </span>
            </summary>
            <p className="mt-2 text-gray-600 text-sm">
              Students may contribute a small support fee or light household help. Any
              charges are clearly shown before a match is confirmed.
            </p>
          </details>

          {/* Question 4 */}
          <details className="group p-4">
            <summary className="flex justify-between items-center cursor-pointer list-none">
              <span className="font-medium text-gray-900">
                What if there's a problem or dispute?
              </span>
              <span className="text-gray-400 group-open:rotate-180 transition-transform">
                ▼
              </span>
            </summary>
            <p className="mt-2 text-gray-600 text-sm">
              You can use the Get Help button or contact our admin team. We review each
              report and can mediate, adjust tasks, or end a placement if needed.
            </p>
          </details>

          {/* Question 5 */}
          <details className="group p-4">
            <summary className="flex justify-between items-center cursor-pointer list-none">
              <span className="font-medium text-gray-900">
                How does the monthly feedback system work?
              </span>
              <span className="text-gray-400 group-open:rotate-180 transition-transform">
                ▼
              </span>
            </summary>
            <p className="mt-2 text-gray-600 text-sm">
              Both hosts and students are invited to share quick feedback each month so
              we can check wellbeing and pick up any issues early.
            </p>
          </details>

          {/* Question 6 */}
          <details className="group p-4">
            <summary className="flex justify-between items-center cursor-pointer list-none">
              <span className="font-medium text-gray-900">
                Can admin create profiles for hosts?
              </span>
              <span className="text-gray-400 group-open:rotate-180 transition-transform">
                ▼
              </span>
            </summary>
            <p className="mt-2 text-gray-600 text-sm">
              Yes. Our admin team can help hosts who have limited digital access by
              setting up or updating their profile on their behalf.
            </p>
          </details>
        </div>
      </section>

         </div>
  );
}
