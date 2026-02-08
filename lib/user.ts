const API = process.env.NEXT_PUBLIC_API_URL

export async function getMe() {
  const token = localStorage.getItem("token")

  if (!token) throw new Error("No token found")

  const res = await fetch(`${API}/auth/me`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  if (!res.ok) {
    throw new Error("Unauthorized")
  }

  const data = await res.json()

  return {
    id: data.id,
    username: data.username, // ✅ FIX
    email: data.email,
  }
}