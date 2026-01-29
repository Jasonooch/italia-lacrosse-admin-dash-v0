const PAYLOAD_URL = process.env.NEXT_PUBLIC_PAYLOAD_URL?.replace('/admin', '') || "https://italia-lacrosse-payload.jasonorlando14.workers.dev"

export async function fetchFromPayload(endpoint: string, token?: string) {
  const headers: HeadersInit = {
    "Content-Type": "application/json",
  }

  if (token) {
    headers["Authorization"] = `JWT ${token}`
  }

  const response = await fetch(`${PAYLOAD_URL}/api/${endpoint}`, {
    headers,
  })

  if (!response.ok) {
    throw new Error(`Payload API error: ${response.statusText}`)
  }

  return response.json()
}

export async function createInPayload(endpoint: string, data: any, token: string) {
  const response = await fetch(`${PAYLOAD_URL}/api/${endpoint}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `JWT ${token}`,
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    throw new Error(`Payload API error: ${response.statusText}`)
  }

  return response.json()
}

export async function updateInPayload(endpoint: string, id: string, data: any, token: string) {
  const response = await fetch(`${PAYLOAD_URL}/api/${endpoint}/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `JWT ${token}`,
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    throw new Error(`Payload API error: ${response.statusText}`)
  }

  return response.json()
}

export async function deleteFromPayload(endpoint: string, id: string, token: string) {
  const response = await fetch(`${PAYLOAD_URL}/api/${endpoint}/${id}`, {
    method: "DELETE",
    headers: {
      "Authorization": `JWT ${token}`,
    },
  })

  if (!response.ok) {
    throw new Error(`Payload API error: ${response.statusText}`)
  }

  return response.json()
}
