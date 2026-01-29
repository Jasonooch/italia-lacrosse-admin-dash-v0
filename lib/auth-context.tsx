"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { useRouter, usePathname } from "next/navigation"

type User = {
  id: string
  email: string
  name?: string
}

type AuthContextType = {
  user: User | null
  token: string | null
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const PAYLOAD_URL = process.env.NEXT_PUBLIC_PAYLOAD_URL?.replace('/admin', '') || "https://italia-lacrosse-payload.jasonorlando14.workers.dev"

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    // Check for stored token on mount
    const storedToken = localStorage.getItem("payload_token")
    const storedUser = localStorage.getItem("payload_user")
    
    if (storedToken && storedUser) {
      setToken(storedToken)
      setUser(JSON.parse(storedUser))
    } else if (pathname !== "/login") {
      // Only redirect if not already on login page
      router.push("/login")
    }
    
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    try {
      console.log("[v0] Attempting login via proxy")
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      })

      console.log("[v0] Login response status:", response.status)

      if (!response.ok) {
        const errorData = await response.json()
        console.log("[v0] Login error response:", errorData)
        throw new Error(errorData.error || "Invalid credentials")
      }

      const data = await response.json()
      console.log("[v0] Login success data:", data)
      
      if (data.token && data.user) {
        setToken(data.token)
        setUser(data.user)
        localStorage.setItem("payload_token", data.token)
        localStorage.setItem("payload_user", JSON.stringify(data.user))
        console.log("[v0] Redirecting to dashboard...")
        router.push("/")
      } else {
        throw new Error("Login failed")
      }
    } catch (error) {
      console.error("[v0] Login error:", error)
      throw error
    }
  }

  const logout = () => {
    setUser(null)
    setToken(null)
    localStorage.removeItem("payload_token")
    localStorage.removeItem("payload_user")
    router.push("/login")
  }

  return (
    <AuthContext.Provider value={{ user, token, login, logout, isLoading }}>
      {isLoading ? null : children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
