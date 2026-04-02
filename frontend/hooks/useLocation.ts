"use client"

import { useEffect, useState } from "react"

export function useLocation(lat: number, lon: number) {
  const [location, setLocation] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!lat || !lon) {
      setLoading(false)
      return
    }

    const fetchLocation = async () => {
      try {
        setLoading(true)
        setError(null)

        const res = await fetch("http://localhost:8000/location/reverse-geocode", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            accept: "application/json",
          },
          body: JSON.stringify({
            latitude: lat,
            longitude: lon,
          }),
        })

        if (!res.ok) throw new Error("Failed to fetch location")

        const data = await res.json()
        setLocation(data.location)
      } catch (err: any) {
        console.error("Location error:", err)
        setError(err.message || "Failed to fetch location")
      } finally {
        setLoading(false)
      }
    }

    fetchLocation()
  }, [lat, lon])

  return { location, loading, error }
}