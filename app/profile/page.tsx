"use client"

import { useAuth } from "@/context/AuthContext"
import { useRouter } from "next/navigation"

export default function ProfilePage() {
  const { user, logout, loading } = useAuth()
  const router = useRouter()

  if (loading) {
    return <p className="text-center mt-10">Loading...</p>
  }

  if (!user) {
    router.push("/login")
    return null
  }

  const handleLogout = () => {
    logout()
    router.push("/login")
  }

  return (
    <div className="max-w-md mx-auto mt-20 space-y-6">
      <h1 className="text-2xl font-bold text-purple-800">Profile</h1>

      <div className="space-y-2">
        <p>
          <span className="font-semibold">Username:</span> {user.username}
        </p>
        <p>
          <span className="font-semibold">Email:</span> {user.email}
        </p>
      </div>

      <button
        onClick={handleLogout}
        className="w-full rounded-md border border-red-500 px-4 py-2 text-red-600 hover:bg-red-50"
      >
        Logout
      </button>
    </div>
  )
}