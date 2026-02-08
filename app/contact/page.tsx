import Link from "next/link"

export default function ContactPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-purple-800 text-white py-20">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
          <p className="text-lg text-purple-100">
            We’d love to hear from you. Reach out anytime.
          </p>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6 grid md:grid-cols-3 gap-8">

          {/* Email */}
          <div className="rounded-xl border p-6 text-center hover:shadow-md transition">
            <div className="text-3xl mb-3">📧</div>
            <h3 className="font-semibold text-lg text-purple-800 mb-2">
              Email
            </h3>
            <a
              href="mailto:Sakshishaw2004@gmail.com"
              className="text-gray-600 hover:text-purple-800"
            >
              Sakshishaw2004@gmail.com
            </a>
          </div>

          {/* Phone */}
          <div className="rounded-xl border p-6 text-center hover:shadow-md transition">
            <div className="text-3xl mb-3">📞</div>
            <h3 className="font-semibold text-lg text-purple-800 mb-2">
              Phone
            </h3>
            <a
              href="tel:9832172953"
              className="text-gray-600 hover:text-purple-800"
            >
              +91 98321 72953
            </a>
          </div>

          {/* GitHub */}
          <div className="rounded-xl border p-6 text-center hover:shadow-md transition">
            <div className="text-3xl mb-3">💻</div>
            <h3 className="font-semibold text-lg text-purple-800 mb-2">
              GitHub
            </h3>
            <Link
              href="https://github.com/SakshiGits"
              target="_blank"
              className="text-gray-600 hover:text-purple-800"
            >
              github.com/SakshiGits
            </Link>
          </div>

        </div>
      </section>

      {/* Footer Message */}
      <section className="pb-16">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="text-gray-600">
            Whether you have a question, feedback, or collaboration idea —
            don’t hesitate to reach out. ScholarHub is built for students, and
            your voice matters 💜
          </p>
        </div>
      </section>
    </div>
  )
}