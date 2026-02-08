'use client'

import { useEffect, useState } from 'react'

type Scholarship = {
  id: number
  title: string
  award: string
  eligibility: string
  deadline: string
  official_link: string
}

export default function ScholarshipsPage() {
  const [data, setData] = useState<Scholarship[]>([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const limit = 10

  useEffect(() => {
    fetchScholarships()
  }, [page])

  async function fetchScholarships() {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/scholarships?page=${page}&limit=${limit}`
    )

    const json = await res.json()
    setData(json.data)
    setTotalPages(json.pagination.total_pages)
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Scholarships</h1>

      <div className="space-y-4">
        {data.map(s => (
          <div key={s.id} className="border p-4 rounded">
            <h2 className="font-semibold">{s.title}</h2>
            <p>{s.award}</p>
            <p>Deadline: {s.deadline}</p>
            <p>Eligiblity: {s.eligibility}</p>
            <a href={s.official_link} className="text-blue-600">
              Official Link
            </a>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex gap-4 mt-6">
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="px-4 py-2 border rounded disabled:opacity-50"
        >
          Prev
        </button>

        <span>
          Page {page} of {totalPages}
        </span>

        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
          className="px-4 py-2 border rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  )
}