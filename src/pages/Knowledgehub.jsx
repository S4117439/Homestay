export default function KnowledgeHub() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 px-4 py-10">
      
      {/* Page heading */}
      <section className="max-w-3xl mx-auto mb-10 text-center">
        <h1 className="text-3xl font-bold">Knowledge Hub</h1>
        <p className="text-gray-600 mt-2">
          Resources, guidance, and answers to help you navigate the platform.
        </p>
      </section>

      {/* 4 Resource Cards */}
      <section className="max-w-3xl mx-auto space-y-6">
        
        {/* Card 1: Homestay Rights */}
        <div className="bg-white p-6 rounded-2xl shadow-md border">
          <div className="w-12 h-12 mx-auto rounded-full bg-purple-100 flex items-center justify-center mb-3">
            <span className="text-purple-600 text-xl">📘</span>
          </div>
          <h3 className="text-lg font-semibold text-center">Homestay Rights</h3>
          <p className="text-gray-600 text-center mt-1">
            Understand your rights and responsibilities as a host or student.
          </p>
        </div>

        {/* Card 2: Housing Resources */}
        <div className="bg-white p-6 rounded-2xl shadow-md border">
          <div className="w-12 h-12 mx-auto rounded-full bg-purple-100 flex items-center justify-center mb-3">
            <span className="text-purple-600 text-xl">📄</span>
          </div>
          <h3 className="text-lg font-semibold text-center">Housing Resources</h3>
          <p className="text-gray-600 text-center mt-1">
            Access helpful housing support services and local resources.
          </p>
        </div>

        {/* Card 3: Legal Guidance */}
        <div className="bg-white p-6 rounded-2xl shadow-md border">
          <div className="w-12 h-12 mx-auto rounded-full bg-purple-100 flex items-center justify-center mb-3">
            <span className="text-purple-600 text-xl">⚖️</span>
          </div>
          <h3 className="text-lg font-semibold text-center">Legal Guidance</h3>
          <p className="text-gray-600 text-center mt-1">
            Information on tenancy agreements and legal protections.
          </p>
        </div>

        {/* Card 4: FAQs */}
        <div className="bg-white p-6 rounded-2xl shadow-md border">
          <div className="w-12 h-12 mx-auto rounded-full bg-purple-100 flex items-center justify-center mb-3">
            <span className="text-purple-600 text-xl">❓</span>
          </div>
          <h3 className="text-lg font-semibold text-center">FAQs</h3>
          <p className="text-gray-600 text-center mt-1">
            Common questions about the homestay exchange.
          </p>
        </div>

      </section>

      {/* FAQ ACCORDION */}
      <section className="max-w-3xl mx-auto mt-12">
        <h2 className="text-2xl font-semibold mb-4">
          Frequently Asked Questions
        </h2>

        <div className="space-y-2">
          {[
            "How does the matching process work?",
            "What verification is required?",
            "Is there a cost to use the platform?",
            "What if there's a problem or dispute?",
            "How does the monthly feedback system work?",
            "Can admin create profiles for hosts?",
          ].map((question, index) => (
            <details
              key={index}
              className="bg-white rounded-xl border p-4 cursor-pointer shadow-sm"
            >
              <summary className="font-medium text-slate-800">
                {question}
              </summary>
              <p className="text-gray-600 mt-2">
                Placeholder answer. You can replace these with your real FAQ text later.
              </p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
