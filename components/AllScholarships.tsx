"use client"

import { useEffect, useState } from "react"

type Scholarship = {
  id: number
  title: string
  award: string
  eligibility: string
  deadline: string
  official_link: string
}

type Pagination = {
  page: number
  total_pages: number
}

type Props = {
  searchQuery: string
}

export default function AllScholarships({ searchQuery }: Props) {
  const [scholarships, setScholarships] = useState<Scholarship[]>([])
  const [page, setPage] = useState(1)
  const [pagination, setPagination] = useState<Pagination | null>(null)

  useEffect(() => {
    async function fetchScholarships() {
      const res = await fetch(
        `http://localhost:8080/scholarships?page=${page}&limit=9`
      )
      const json = await res.json()

      setScholarships(json.data)
      setPagination(json.pagination)
    }

    fetchScholarships()
  }, [page])

  const filtered = scholarships.filter((s) =>
    `${s.title} ${s.award} ${s.eligibility}`
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
  )

  return (
    <section className="w-full bg-purple-800 py-16 text-white">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="mb-8 text-3xl font-bold">
          All Scholarships
        </h2>

        {/* Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((s) => (
            <div
              key={s.id}
              className="rounded-xl bg-purple-900 p-6 shadow-md transition hover:bg-purple-700"
            >
              <h3 className="text-lg font-semibold">{s.title}</h3>

              <p className="mt-2 text-sm text-purple-200">
                Award: <span className="font-medium">{s.award}</span>
              </p>

              <p className="mt-1 text-sm text-purple-200">
                Eligibility: {s.eligibility}
              </p>

              <p className="mt-3 text-sm font-medium text-red-300">
                Deadline: {new Date(s.deadline).toDateString()}
              </p>

              <a
                href={s.official_link}
                target="_blank"
                className="mt-4 inline-block font-semibold text-white hover:underline"
              >
                Apply →
              </a>
            </div>
          ))}
        </div>

        {/* Pagination */}
        {pagination && (
          <div className="mt-12 flex items-center justify-center gap-3">
            <button
              disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
              className="rounded-md bg-purple-700 px-4 py-2 disabled:opacity-40"
            >
              Prev
            </button>

            <span className="text-purple-200">
              Page {pagination.page} of {pagination.total_pages}
            </span>

            <button
              disabled={page === pagination.total_pages}
              onClick={() => setPage((p) => p + 1)}
              className="rounded-md bg-purple-700 px-4 py-2 disabled:opacity-40"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </section>
  )
}