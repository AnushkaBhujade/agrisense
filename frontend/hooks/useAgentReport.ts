"use client"

import { useState } from "react"

export function useAgentReport() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const getReport = async (payload: any) => {
    try {
      setLoading(true)
      setError(null)

      const res = await fetch("http://localhost:8000/api/agent/report", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          accept: "application/json",
        },
        body: JSON.stringify(payload),
      })

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}))
        throw new Error(errorData.detail || `API Error: ${res.status}`)
      }

      const data = await res.json()
      return data

    } catch (err: any) {
      const errorMsg = err.message || "Failed to generate report"
      setError(errorMsg)
      console.error("Agent API error:", err)
      return null
    } finally {
      setLoading(false)
    }
  }

  return { getReport, loading, error }
}