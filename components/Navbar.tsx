"use client"

import Link from "next/link"
import Image from "next/image"
import { useAuth } from "@/context/AuthContext"

export default function Navbar() {
  const { user, logout, loading } = useAuth()

  return (
    <nav className="w-full border-b bg-white">
      <div className="flex items-center justify-between px-6 py-4">

        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 text-xl font-bold text-purple-800"
        >
          <Image
            src="/scholarships.png"
            alt="Scholarship Logo"
            width={50}
            height={50}
          />
          ScholarHub
        </Link>

        {/* Right side */}
        <div className="flex items-center gap-6">
          <Link href="/" className="text-gray-600 hover:text-purple-800">
            Home
          </Link>
          <Link href="/scholarships" className="text-gray-600 hover:text-purple-800">
            Scholarships
          </Link>
          <Link href="/about" className="text-gray-600 hover:text-purple-800">
            About
          </Link>
          <Link href="/contact" className="text-gray-600 hover:text-purple-800">
            Contact
          </Link>
          <Link href="/careers" className="text-gray-600 hover:text-purple-800">
            Careers
          </Link>

          {/* Auth section */}
          {!loading && (
            user ? (
              <div className="flex items-center gap-4">
                <Link
                  href="/profile"
                  className="font-medium text-purple-800 hover:underline"
                >
                  {user.username}
                </Link>

                {/* <button
                  onClick={logout}
                  className="rounded-md border border-purple-800 px-4 py-2 text-purple-800 hover:bg-purple-50"
                >
                  Logout
                </button> */}
              </div>
            ) : (
              <Link
                href="/login"
                className="rounded-md bg-purple-800 px-4 py-2 text-white hover:bg-purple-700"
              >
                Login
              </Link>
            )
          )}
        </div>
      </div>
    </nav>
  )
}