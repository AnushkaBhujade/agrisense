"use client"

import { useState } from "react"

export function useRecommendation() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const getRecommendation = async (data: any) => {
    setLoading(true)
    setError(null)

    try {
      const res = await fetch("http://127.0.0.1:8000/api/recommendations/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      })

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}))
        throw new Error(errorData.detail || `API Error: ${res.status}`)
      }

      const json = await res.json()
      return json

    } catch (err: any) {
      const errorMsg = err.message || "Failed to fetch recommendation"
      setError(errorMsg)
      console.error("Fetch error:", err)
      return null
    } finally {
      setLoading(false)
    }
  }

  return { getRecommendation, loading, error }
}