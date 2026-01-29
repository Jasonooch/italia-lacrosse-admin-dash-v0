import { NextRequest, NextResponse } from "next/server"

const PAYLOAD_URL = process.env.NEXT_PUBLIC_PAYLOAD_URL?.replace('/admin', '') || "https://italia-lacrosse-payload.jasonorlando14.workers.dev"

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params
    const authHeader = request.headers.get("authorization")
    
    if (!authHeader) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      )
    }

    const token = authHeader.replace("Bearer ", "")

    console.log("[v0] Deleting contact:", id)

    const response = await fetch(`${PAYLOAD_URL}/api/contacts/${id}`, {
      method: "DELETE",
      headers: {
        "Authorization": `JWT ${token}`,
      },
    })

    console.log("[v0] Delete response status:", response.status)

    if (!response.ok) {
      const errorData = await response.json()
      console.log("[v0] Delete error:", errorData)
      
      // Handle Payload CMS error format
      const errorMessage = errorData.errors?.[0]?.message || errorData.message || "Failed to delete contact"
      
      return NextResponse.json(
        { error: errorMessage },
        { status: response.status }
      )
    }

    const data = await response.json()
    console.log("[v0] Contact deleted successfully")

    return NextResponse.json(data)
  } catch (error) {
    console.error("[v0] Delete error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
