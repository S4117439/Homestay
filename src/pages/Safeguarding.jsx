// src/pages/Safeguarding.jsx

export default function Safeguarding() {
  return (
    <div className="bg-slate-50 min-h-screen py-10">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* PAGE TITLE CARD */}
        <section className="bg-white shadow-md rounded-2xl p-6 border border-gray-200">
          <h1 className="text-2xl font-bold mb-2">Safeguarding</h1>
          <p className="text-gray-600">
            Our priority is to keep students and hosts safe through clear policies,
            background checks, and fast response if something doesn&apos;t feel right.
          </p>
        </section>

        {/* COMMITMENTS CARD */}
        <section className="bg-white shadow-md rounded-2xl p-6 border border-gray-200">
          <h2 className="text-xl font-semibold mb-4">Our safeguarding commitments</h2>
          <ul className="space-y-2 text-gray-700">
            <li>• Enhanced checks for all hosts before a match is confirmed.</li>
            <li>• Clear reporting routes on every page via the &quot;Get Help&quot; button.</li>
            <li>• All concerns reviewed by the admin team within 24 hours.</li>
            <li>• We follow university and local safeguarding guidance.</li>
            <li>• Information is handled confidentially and shared only when necessary to keep someone safe.</li>
          </ul>
        </section>

        {/* IF YOU'RE WORRIED CARD */}
        <section className="bg-white shadow-md rounded-2xl p-6 border border-gray-200">
          <h2 className="text-xl font-semibold mb-4">
            If you&apos;re worried or feel unsafe
          </h2>
          <p className="text-gray-600 mb-4">
            If something doesn&apos;t feel right, we want to hear from you straight away.
          </p>
          <ul className="space-y-2 text-gray-700">
            <li>• Use the &quot;Report a Problem&quot; button to contact the admin team.</li>
            <li>• For urgent danger, contact emergency services first, then inform us.</li>
            <li>• You can also speak to your university support or a trusted staff member.</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
