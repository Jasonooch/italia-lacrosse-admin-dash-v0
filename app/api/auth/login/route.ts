import { NextResponse } from "next/server"

const PAYLOAD_URL = "https://italia-lacrosse-payload.jasonorlando14.workers.dev"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { email, password } = body

    console.log("[v0] Proxying login request to Payload CMS")

    const response = await fetch(`${PAYLOAD_URL}/api/users/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    })

    const data = await response.json()

    console.log("[v0] Payload response status:", response.status)

    if (!response.ok) {
      return NextResponse.json(
        { error: data.errors?.[0]?.message || "Invalid credentials" },
        { status: response.status }
      )
    }

    return NextResponse.json(data)
  } catch (error) {
    console.error("[v0] Login proxy error:", error)
    return NextResponse.json(
      { error: "Authentication failed" },
      { status: 500 }
    )
  }
}
