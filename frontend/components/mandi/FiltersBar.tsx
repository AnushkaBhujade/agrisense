'use client'

import { useEffect, useState } from "react"
import { useLocation } from "@/hooks/useLocation"

export default function FiltersBar({ onSearch }: any) {

  const [statesData, setStatesData] = useState<any[]>([])
  const [selectedState, setSelectedState] = useState("")
  const [districts, setDistricts] = useState<string[]>([])
  const [selectedDistrict, setSelectedDistrict] = useState("")
  const [commodity, setCommodity] = useState("")
  const [date, setDate] = useState("")

  const [coords, setCoords] = useState<any>(null)

  // 🔥 Location hook
  const { location } = useLocation(coords?.lat, coords?.lon)

  // ✅ Default today's date (ONLY UI, not sent)
  useEffect(() => {
    const today = new Date().toISOString().split("T")[0]
    setDate(today)
    console.log("📅 Default date set (UI only):", today)
  }, [])

  // ✅ Load states JSON
  useEffect(() => {
    fetch("/india-states-districts.json")
      .then(res => res.json())
      .then((data) => {
        console.log("📦 States JSON loaded:", data)
        setStatesData(data)
      })
  }, [])

  // ✅ Update districts when state changes
  useEffect(() => {
    const stateObj = statesData.find(s => s.state === selectedState)
    const dists = stateObj?.districts || []

    setDistricts(dists)

    console.log("🏙 Districts updated:", dists)
  }, [selectedState, statesData])

  // ✅ Handle location button
  const handleLocation = () => {
    console.log("📍 Fetching current location...")

    navigator.geolocation.getCurrentPosition((pos) => {
      console.log("📍 Coordinates:", pos.coords)

      setCoords({
        lat: pos.coords.latitude,
        lon: pos.coords.longitude
      })
    })
  }

  // ✅ Sync location → dropdown + auto fetch
  useEffect(() => {
    if (!location || statesData.length === 0) return

    console.log("🌍 Reverse geocode result:", location)

    // match state
    const matchedState = statesData.find(
      (s) => s.state.toLowerCase() === location.state.toLowerCase()
    )

    if (!matchedState) {
      console.log("❌ State not found:", location.state)
      return
    }

    console.log("✅ Matched state:", matchedState.state)
    setSelectedState(matchedState.state)

    // match district (fuzzy)
    const matchedDistrict = matchedState.districts.find(
      (d: string) =>
        location.district.toLowerCase().includes(d.toLowerCase())
    )

    if (matchedDistrict) {
      console.log("✅ Matched district:", matchedDistrict)
      setSelectedDistrict(matchedDistrict)
    } else {
      console.log("⚠ District fallback used")
      setSelectedDistrict(matchedState.districts[0])
    }

    // 🚀 AUTO FETCH (NO DATE SENT)
    setTimeout(() => {
      console.log("🚀 Auto fetching WITHOUT date...")
      onSearch({
        state: matchedState.state,
        district: matchedDistrict || matchedState.districts[0],
        commodity
      })
    }, 300)

  }, [location, statesData])

  // ✅ Auto trigger location on load
  useEffect(() => {
    handleLocation()
  }, [])

  // 🔥 Debug selection
  useEffect(() => {
    console.log("🎯 Current selected:", {
      selectedState,
      selectedDistrict
    })
  }, [selectedState, selectedDistrict])

  return (
    <div className="grid md:grid-cols-5 gap-3">

      {/* STATE */}
      <select
        value={selectedState}
        onChange={(e) => {
          console.log("🗺 State selected:", e.target.value)
          setSelectedState(e.target.value)
        }}
        className="bg-white/5 border border-green-500/30 p-2 rounded text-white"
      >
        <option value="">Select State</option>
        {statesData.map((s) => (
          <option key={s.state} value={s.state}>
            {s.state}
          </option>
        ))}
      </select>

      {/* DISTRICT */}
      <select
        value={selectedDistrict}
        onChange={(e) => {
          console.log("🏙 District selected:", e.target.value)
          setSelectedDistrict(e.target.value)
        }}
        className="bg-white/5 border border-green-500/30 p-2 rounded text-white"
      >
        <option value="">Select District</option>
        {districts.map((d) => (
          <option key={d} value={d}>
            {d}
          </option>
        ))}
      </select>

      {/* DATE (UI ONLY) */}
      <input
        type="date"
        value={date}
        onChange={(e) => {
          console.log("📅 Date changed (UI only):", e.target.value)
          setDate(e.target.value)
        }}
        className="bg-white/5 border border-green-500/30 p-2 rounded text-white opacity-70"
      />

      {/* COMMODITY */}
      <input
        placeholder="Commodity (optional)"
        value={commodity}
        onChange={(e) => {
          console.log("🌾 Commodity:", e.target.value)
          setCommodity(e.target.value)
        }}
        className="bg-white/5 border border-green-500/30 p-2 rounded text-white"
      />

      {/* BUTTONS */}
      <div className="flex gap-2">
        <button
          onClick={() => {
            console.log("🔍 Manual fetch WITHOUT date")
            onSearch({
              state: selectedState,
              district: selectedDistrict,
              commodity
            })
          }}
          className="bg-green-600 px-4 rounded text-white"
        >
          Fetch
        </button>

        <button
          onClick={handleLocation}
          className="bg-blue-600 px-3 rounded text-white"
        >
          📍
        </button>
      </div>
    </div>
  )
}
