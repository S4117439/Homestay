export default function Onboarding() {
  return (
    <div className="min-h-screen bg-white flex justify-center items-start py-10 px-4">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-md border border-slate-200 p-8">
        
        {/* Title */}
        <h1 className="text-2xl font-bold text-center mb-1">
          Host Registration – Step 1 of 3
        </h1>
        <p className="text-center text-gray-500 mb-8">
          Register to offer affordable accommodation to students
        </p>

        {/* Form */}
        <form className="space-y-6">

          {/* Full Name */}
          <div>
            <label className="block font-semibold mb-1">Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block font-semibold mb-1">Email Address</label>
            <input
              type="email"
              placeholder="your.email@example.com"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          {/* Phone Number */}
          <div>
            <label className="block font-semibold mb-1">Phone Number</label>
            <input
              type="text"
              placeholder="Your contact number"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block font-semibold mb-1">Password</label>
            <input
              type="password"
              placeholder="Create a secure password"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          {/* Continue button */}
          <button
            type="submit"
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-lg transition"
          >
            Continue →
          </button>

        </form>
      </div>
    </div>
  );
}
