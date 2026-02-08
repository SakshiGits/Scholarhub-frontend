"use client"

import { useState } from "react"

type Props = {
  onSearch: (query: string) => void
}

export default function Search({ onSearch }: Props) {
  const [query, setQuery] = useState("")

  return (
    <section className="w-full py-10">
      <div className="mx-auto max-w-4xl px-6">
        <input
          type="text"
          placeholder="Search scholarships by title, award, eligibility..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            onSearch(e.target.value)
          }}
          className="w-full rounded-xl border border-gray-300 bg-white
    px-6 py-4 text-lg shadow-sm
    text-purple-600 placeholder-gray-400
    focus:border-purple-600 focus:outline-none focus:ring-2 focus:ring-purple-200"
        />
      </div>
    </section>
  )
}