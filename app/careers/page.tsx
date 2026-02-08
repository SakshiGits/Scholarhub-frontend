export default function CareersPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-purple-800 text-white py-20">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h1 className="text-4xl font-bold mb-4">Careers at ScholarHub</h1>
          <p className="text-lg text-purple-100">
            Join us in building tools that unlock opportunities for students
            worldwide.
          </p>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-purple-800 mb-8 text-center">
            Why Work With Us
          </h2>

          <div className="grid md:grid-cols-4 gap-6">
            <div className="rounded-xl border p-6 text-center">
              <div className="text-3xl mb-3">🌍</div>
              <h3 className="font-semibold mb-2">Real Impact</h3>
              <p className="text-gray-600 text-sm">
                Help students discover life-changing opportunities.
              </p>
            </div>

            <div className="rounded-xl border p-6 text-center">
              <div className="text-3xl mb-3">🚀</div>
              <h3 className="font-semibold mb-2">Fast Growth</h3>
              <p className="text-gray-600 text-sm">
                Learn, experiment, and grow with modern tech.
              </p>
            </div>

            <div className="rounded-xl border p-6 text-center">
              <div className="text-3xl mb-3">🤝</div>
              <h3 className="font-semibold mb-2">Collaborative</h3>
              <p className="text-gray-600 text-sm">
                Work in a supportive, inclusive environment.
              </p>
            </div>

            <div className="rounded-xl border p-6 text-center">
              <div className="text-3xl mb-3">💡</div>
              <h3 className="font-semibold mb-2">Ownership</h3>
              <p className="text-gray-600 text-sm">
                Your ideas matter from day one.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Open Roles */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-purple-800 mb-10 text-center">
            Open Roles
          </h2>

          <div className="space-y-6">
            {/* Role 1 */}
            <div className="bg-white border rounded-xl p-6 hover:shadow-md transition">
              <h3 className="text-lg font-semibold">Frontend Developer</h3>
              <p className="text-gray-600 mt-2">
                Build clean, accessible user interfaces using Next.js and
                Tailwind CSS.
              </p>
              <p className="text-sm text-gray-500 mt-2">
                Skills: React, Next.js, Tailwind, UX
              </p>
            </div>

            {/* Role 2 */}
            <div className="bg-white border rounded-xl p-6 hover:shadow-md transition">
              <h3 className="text-lg font-semibold">Backend Developer</h3>
              <p className="text-gray-600 mt-2">
                Design secure APIs and scalable systems using Go and PostgreSQL.
              </p>
              <p className="text-sm text-gray-500 mt-2">
                Skills: Go, REST APIs, PostgreSQL, Auth
              </p>
            </div>

            {/* Role 3 */}
            <div className="bg-white border rounded-xl p-6 hover:shadow-md transition">
              <h3 className="text-lg font-semibold">Content & Research Intern</h3>
              <p className="text-gray-600 mt-2">
                Research scholarships and ensure accurate, up-to-date
                information.
              </p>
              <p className="text-sm text-gray-500 mt-2">
                Skills: Research, Writing, Attention to detail
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-bold text-purple-800 mb-4">
            Want to Work With Us?
          </h2>
          <p className="text-gray-600 mb-6">
            Even if you don’t see a role that fits, we’d love to hear from you.
          </p>
          <a
            href="mailto:Sakshishaw2004@gmail.com"
            className="inline-block rounded-md bg-purple-800 px-6 py-3 text-white hover:bg-purple-700"
          >
            Send Your Resume
          </a>
        </div>
      </section>
    </div>
  )
}