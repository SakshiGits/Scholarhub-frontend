"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

type Scholarship = {
  id: number
  title: string
  award: string
  eligibility: string
  deadline: string
  official_link: string
}

export default function LiveScholarships() {
  const [scholarships, setScholarships] = useState<Scholarship[]>([])
  const sliderRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    async function fetchLiveScholarships() {
      const res = await fetch("http://localhost:8080/scholarships")
      const json = await res.json()

      const today = new Date()

      const live = json.data.filter((s: Scholarship) => {
        return new Date(s.deadline) >= today
      })

      setScholarships(live)
    }

    fetchLiveScholarships()
  }, [])

  const scroll = (direction: "left" | "right") => {
    if (!sliderRef.current) return

    const width = sliderRef.current.clientWidth

    sliderRef.current.scrollBy({
      left: direction === "left" ? -width : width,
      behavior: "smooth",
    })
  }

  return (

    <section className="relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] w-screen overflow-hidden ">
      {/* Arrows */}
      <button
        onClick={() => scroll("left")}
        className="absolute left-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/40 p-3 text-white backdrop-blur hover:bg-black/60"
      >
        ←
      </button>

      <button
        onClick={() => scroll("right")}
        className="absolute right-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/40 p-3 text-white backdrop-blur hover:bg-black/60"
      >
        →
      </button>

      {/* Slider */}
      <div
        ref={sliderRef}
        className="flex w-full snap-x snap-mandatory overflow-x-scroll scroll-smooth bg-purple-800"
      >
        {scholarships.map((s, index) => (
          <div
            key={s.id}
            className="relative h-[90vh] min-w-full snap-start"
            style={{
              backgroundImage: `url(/live/pic${(index % 4) + 1}.png)`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/50" />

            {/* Content */}
            <div className="relative z-10 flex h-full max-w-3xl flex-col justify-center px-10 text-white">
              <span className="mb-3 w-fit rounded-full bg-red-500/90 px-4 py-1 text-sm font-semibold">
                🔴 Live Scholarship
              </span>

              <h2 className="text-4xl font-bold">{s.title}</h2>

              <p className="mt-4 text-lg">
                Award: <span className="font-semibold">{s.award}</span>
              </p>

              <p className="mt-2 text-sm text-gray-200">
                Eligibility: {s.eligibility}
              </p>

              <p className="mt-4 text-sm font-medium text-red-300">
                Deadline: {new Date(s.deadline).toDateString()}
              </p>

              <a
                href={s.official_link}
                target="_blank"
                className="mt-6 w-fit rounded-md bg-purple-800 px-6 py-3 font-semibold hover:bg-purple-700"
              >
                Apply Now →
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}