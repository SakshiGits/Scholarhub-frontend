const API = process.env.NEXT_PUBLIC_API_URL

export async function register(
  username: string,
  email: string,
  password: string
) {
  const res = await fetch(`${API}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, email, password }),
  })

  const data = await res.json()
  if (!res.ok) throw new Error(data.error)
  return data
}

export async function login(email: string, password: string) {
  const res = await fetch(`${API}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  })

  const data = await res.json()
  if (!res.ok) throw new Error(data.error)

  // store token
  localStorage.setItem("token", data.token)
  return data
}