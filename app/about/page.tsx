export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-purple-800 text-white py-20">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h1 className="text-4xl font-bold mb-4">About ScholarHub</h1>
          <p className="text-lg text-purple-100">
            Making education accessible by connecting students with the right
            scholarships, effortlessly.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-2xl font-bold text-purple-800 mb-4">
              Our Mission
            </h2>
            <p className="text-gray-600 leading-relaxed">
              At <span className="font-semibold">ScholarHub</span>, our mission
              is simple: to remove financial barriers from education. We believe
              every student deserves access to opportunities, regardless of
              background.
            </p>
            <p className="text-gray-600 leading-relaxed mt-4">
              We curate and organize scholarships from trusted sources so you
              can focus on what truly matters — your future.
            </p>
          </div>

          <div className="bg-purple-50 rounded-xl p-8 shadow-sm">
            <h3 className="text-xl font-semibold text-purple-800 mb-3">
              What We Believe
            </h3>
            <ul className="space-y-3 text-gray-700">
              <li>🎓 Education should be accessible</li>
              <li>💡 Opportunity should be transparent</li>
              <li>🌍 Talent exists everywhere</li>
              <li>🚀 Students deserve better tools</li>
            </ul>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-bold text-purple-800 mb-10">
            How ScholarHub Works
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="font-semibold text-lg mb-2">🔍 Discover</h3>
              <p className="text-gray-600">
                Browse verified scholarships tailored to different goals,
                fields, and deadlines.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="font-semibold text-lg mb-2">❤️ Save</h3>
              <p className="text-gray-600">
                Create an account and save scholarships you care about.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="font-semibold text-lg mb-2">📅 Apply</h3>
              <p className="text-gray-600">
                Stay organized with deadlines and official application links.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-bold text-purple-800 mb-4">
            Our Vision
          </h2>
          <p className="text-gray-600 leading-relaxed">
            We envision a future where no student misses an opportunity due to
            lack of information. ScholarHub aims to become the most trusted
            platform for discovering scholarships worldwide.
          </p>
        </div>
      </section>
    </div>
  )
}