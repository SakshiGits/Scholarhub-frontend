"use client"

import { useState } from "react"
import Intro from "@/components/Intro"
import LiveScholarships from "@/components/LiveScholarships"
import SearchBar from "@/components/Search"
import AllScholarships from "@/components/AllScholarships"

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <main className="w-full">
      <Intro />
      <LiveScholarships />
      <SearchBar onSearch={setSearchQuery} />
      <AllScholarships searchQuery={searchQuery} />
    </main>
  )
}