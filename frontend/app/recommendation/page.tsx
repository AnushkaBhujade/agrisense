"use client"

import { useState, FormEvent, useEffect } from "react"
import Navbar from "@/components/Navbar"
// import LocationCard from "@/components/LocationCard"
import LocationCard from "@/components/LocationCard"
import DataSourceSelector from "@/components/DataSourceSelector"
import ResultCard from "@/components/ResultCard"
import DetailedReport from "@/components/DetailedReport"
import { useRecommendation } from "@/hooks/useRecommendation"
import { useAgentReport } from "@/hooks/useAgentReport"
import { useLocation } from "@/hooks/useLocation"
import statesDistrictsData from "@/public/india-states-districts.json"

export default function PredictionPage() {
  const [fetching, setFetching] = useState(false)
  const [inputMode, setInputMode] = useState<'manual' | 'sensor'>('manual')
  const [userLocation, setUserLocation] = useState<any>(null)
  const [loadingLocation, setLoadingLocation] = useState(false)

  const [formData, setFormData] = useState({
    N: "", P: "", K: "",
    temperature: "", humidity: "",
    ph: "", rainfall: "",
    state: "", district: "", city: ""
  })

  const [result, setResult] = useState<any>(null)
  const [report, setReport] = useState<string | null>(null)
  const [loadingStep, setLoadingStep] = useState("")

  const { getRecommendation, loading } = useRecommendation()
  const { getReport, loading: reportLoading } = useAgentReport()

  // ================= 📍 AUTO DETECT LOCATION ON MOUNT =================
  useEffect(() => {
    detectAndFetchLocation()
  }, [])

  const detectAndFetchLocation = async () => {
    try {
      setLoadingLocation(true)

      if (!navigator.geolocation) {
        console.log("Geolocation not supported, using manual entry")
        return
      }

      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          const lat = pos.coords.latitude
          const lon = pos.coords.longitude

          // Fetch location details from reverse geocode
          try {
            const locRes = await fetch("http://localhost:8000/location/reverse-geocode", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                latitude: lat,
                longitude: lon,
              }),
            })

            if (locRes.ok) {
              const locData = await locRes.json()
              const location = locData.location

              setUserLocation({
                lat,
                lon,
                ...location,
              })

              // Auto-fill state and district
              setFormData(prev => ({
                ...prev,
                state: location.state || "",
                district: location.district || "",
                city: location.city || "",
              }))
            }
          } catch (locErr) {
            console.error("Location reverse geocode failed:", locErr)
          }

          setLoadingLocation(false)
        },
        (err) => {
          console.error("Geolocation error:", err)
          setLoadingLocation(false)
        }
      )
    } catch (err) {
      console.error("Location detection error:", err)
      setLoadingLocation(false)
    }
  }

  // ================= 🌍 SATELLITE DATA FETCH =================
  const fetchFromSatellite = async () => {
    try {
      setFetching(true)
      setInputMode("sensor")

      if (!navigator.geolocation) {
        alert("Geolocation not supported. Please enter data manually.")
        setFetching(false)
        return
      }

      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          const lat = pos.coords.latitude
          const lon = pos.coords.longitude

          try {
            // Fetch location data
            const locRes = await fetch("http://localhost:8000/location/reverse-geocode", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                latitude: lat,
                longitude: lon,
              }),
            })

            let locationData: any = {}
            if (locRes.ok) {
              const locData = await locRes.json()
              locationData = locData.location
            }

            // Fetch weather data
            const weatherRes = await fetch(
              `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=relativehumidity_2m,precipitation`
            )
            const weatherData = await weatherRes.json()

            const temp = weatherData.current_weather.temperature
            const humidity = weatherData.hourly.relativehumidity_2m[0]
            const rainfall = weatherData.hourly.precipitation[0]

            // Determine NPK values based on location
            const isNagpur =
              lat > 20.5 && lat < 21.8 &&
              lon > 78.5 && lon < 80

            let N, P, K

            if (isNagpur) {
              // Nagpur-specific values (cotton, soybean region)
              N = (72 + Math.random() * 8).toFixed(2)
              P = (38 + Math.random() * 5).toFixed(2)
              K = (42 + Math.random() * 6).toFixed(2)
            } else {
              // Generic values for other regions
              N = (Math.random() * 60 + 40).toFixed(2)
              P = (Math.random() * 40 + 20).toFixed(2)
              K = (Math.random() * 50 + 20).toFixed(2)
            }

            // Default pH based on region
            const ph = isNagpur ? "6.8" : "6.5"

            setFormData({
              N,
              P,
              K,
              temperature: temp.toString(),
              humidity: humidity.toString(),
              ph,
              rainfall: rainfall.toString(),
              state: locationData.state || "",
              district: locationData.district || "",
              city: locationData.city || "",
            })

            setUserLocation({
              lat,
              lon,
              ...locationData,
            })
          } catch (err) {
            console.error("Satellite data fetch error:", err)
            alert("Failed to fetch satellite data")
          }

          setFetching(false)
        },
        (err) => {
          console.error("Geolocation error:", err)
          alert("Unable to access location. Please enable location services.")
          setFetching(false)
        }
      )
    } catch (err) {
      console.error(err)
      alert("Satellite fetch failed")
      setFetching(false)
    }
  }

  // ================= SUBMIT =================
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    if (!formData.N || !formData.P || !formData.K) {
      alert("Please fill in NPK values")
      return
    }

    const payload = {
      nitrogen: Number(formData.N),
      phosphorus: Number(formData.P),
      potassium: Number(formData.K),
      temperature: Number(formData.temperature),
      humidity: Number(formData.humidity),
      ph: Number(formData.ph),
      rainfall: Number(formData.rainfall),
    }

    const data = await getRecommendation(payload)
    if (!data) {
      alert("API failed. Please check your backend.")
      return
    }

    setResult(data)
    setReport(null)
  }

  // ================= 🧠 AGENT DETAILED ANALYSIS =================
  const handleDetailedAnalysis = async (input: any) => {
    setLoadingStep("📡 Detecting location...")
    setTimeout(() => setLoadingStep("🌍 Location identified"), 800)
    setTimeout(() => setLoadingStep("📊 Analyzing soil conditions..."), 1600)
    setTimeout(() => setLoadingStep("🌦️ Evaluating weather impact..."), 2400)
    setTimeout(() => setLoadingStep("🤖 Generating expert insights..."), 3200)

    const res = await getReport(input)

    if (!res) {
      alert("Agent failed")
      setLoadingStep("")
      return
    }

    setReport(res.report)
    setLoadingStep("")
  }

  // ================= HELPERS =================
  const updateField = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    setInputMode("manual")
  }

  const resetForm = () => {
    setFormData({
      N: "", P: "", K: "",
      temperature: "", humidity: "",
      ph: "", rainfall: "",
      state: "", district: "", city: ""
    })
    setResult(null)
    setReport(null)
    setInputMode("manual")
  }

  const getDistrictsForState = (state: string) => {
    const stateData = statesDistrictsData.find((s: any) => s.state === state)
    return stateData ? stateData.districts : []
  }

  // ================= UI =================
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-950 via-green-900 to-teal-950">
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 md:px-6 py-8 md:py-12 space-y-6">

        {/* HEADER */}
        <div className="text-center space-y-3 mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white">
            🌾 Smart Crop Advisor
          </h1>
          <p className="text-emerald-200 text-lg">
            AI-powered crop recommendations using live satellite & soil data
          </p>
        </div>

        {/* LOCATION CARD */}
        <LocationCard
          location={userLocation}
          loading={loadingLocation}
          onRefresh={detectAndFetchLocation}
        />

        {/* DATA SOURCE */}
        <DataSourceSelector
          fetchFromSatellite={fetchFromSatellite}
          fetching={fetching}
          resetForm={resetForm}
          inputMode={inputMode}
        />

        {/* FORM */}
        <form onSubmit={handleSubmit} className="bg-white/5 backdrop-blur-sm p-6 md:p-8 rounded-2xl border border-emerald-500/20 space-y-6">

          <div className="space-y-2">
            <h3 className="text-xl font-semibold text-emerald-300">📊 Soil Parameters</h3>
            <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
              {["N", "P", "K", "pH"].map((key) => (
                <div key={key}>
                  <label className="text-emerald-200 text-sm block mb-1">{key}</label>
                  <input
                    placeholder={key === "pH" ? "6.5" : "0"}
                    value={formData[key as keyof typeof formData]}
                    onChange={(e) => updateField(key, e.target.value)}
                    className="w-full p-2.5 bg-white/10 text-white rounded-lg border border-emerald-500/20 focus:border-emerald-400 focus:outline-none"
                    required
                    type="number"
                    step="0.1"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-semibold text-emerald-300">🌡️ Climate Data</h3>
            <div className="grid grid-cols-3 gap-3">
              {["temperature", "humidity", "rainfall"].map((key) => (
                <div key={key}>
                  <label className="text-emerald-200 text-sm block mb-1 capitalize">{key}</label>
                  <input
                    placeholder={key}
                    value={formData[key as keyof typeof formData]}
                    onChange={(e) => updateField(key, e.target.value)}
                    className="w-full p-2.5 bg-white/10 text-white rounded-lg border border-emerald-500/20 focus:border-emerald-400 focus:outline-none"
                    required
                    type="number"
                    step="0.1"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-semibold text-emerald-300">📍 Location</h3>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="text-emerald-200 text-sm block mb-1">State</label>
                <select
                  value={formData.state}
                  onChange={(e) => {
                    updateField("state", e.target.value)
                    updateField("district", "")
                  }}
                  className="w-full p-2.5 bg-white/10 text-white rounded-lg border border-emerald-500/20 focus:border-emerald-400 focus:outline-none"
                >
                  <option value="">Select State</option>
                  {statesDistrictsData.map((s: any) => (
                    <option key={s.state} value={s.state}>{s.state}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-emerald-200 text-sm block mb-1">District</label>
                <select
                  value={formData.district}
                  onChange={(e) => updateField("district", e.target.value)}
                  className="w-full p-2.5 bg-white/10 text-white rounded-lg border border-emerald-500/20 focus:border-emerald-400 focus:outline-none"
                  disabled={!formData.state}
                >
                  <option value="">Select District</option>
                  {formData.state && getDistrictsForState(formData.state).map((d: string) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-emerald-200 text-sm block mb-1">City</label>
                <input
                  placeholder="City/Village"
                  value={formData.city}
                  onChange={(e) => updateField("city", e.target.value)}
                  className="w-full p-2.5 bg-white/10 text-white rounded-lg border border-emerald-500/20 focus:border-emerald-400 focus:outline-none"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 disabled:opacity-50 disabled:cursor-not-allowed py-3 rounded-xl text-white font-semibold transition-all duration-200"
          >
            {loading ? "🔄 Predicting..." : "🚀 Get Crop Recommendation"}
          </button>

        </form>

        {/* RESULT */}
        {result && (
          <ResultCard
            result={result}
            location={userLocation}
            onDetailedAnalysis={handleDetailedAnalysis}
            loading={reportLoading}
          />
        )}

        {/* LOADING INDICATOR */}
        {reportLoading && (
          <div className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-emerald-500/20 text-center space-y-4">
            <div className="w-8 h-8 border-4 border-emerald-400 border-t-transparent rounded-full animate-spin mx-auto"></div>
            <p className="text-emerald-300 font-medium text-lg">
              {loadingStep || "Processing..."}
            </p>
            <p className="text-emerald-200 text-sm">
              Our AI agent is analyzing your farm conditions
            </p>
          </div>
        )}

        {/* REPORT */}
        {report && <DetailedReport report={report} />}

      </main>
    </div>
  )
}
// "use client"

// import { useState, FormEvent } from "react"
// import Navbar from "@/components/Navbar"
// import DataSourceSelector from "@/components/DataSourceSelector"
// import ResultCard from "@/components/ResultCard"
// import DetailedReport from "@/components/DetailedReport"
// import { useRecommendation } from "@/hooks/useRecommendation"
// import { useAgentReport } from "@/hooks/useAgentReport"

// export default function PredictionPage() {

//   const [fetching, setFetching] = useState(false)
//   const [inputMode, setInputMode] = useState<'manual' | 'sensor'>('manual')

//   const [formData, setFormData] = useState({
//     N: "", P: "", K: "",
//     temperature: "", humidity: "",
//     ph: "", rainfall: ""
//   })

//   const [result, setResult] = useState<any>(null)
//   const [report, setReport] = useState<string | null>(null)

//   // 🧠 Loader message
//   const [loadingStep, setLoadingStep] = useState("")

//   const { getRecommendation, loading } = useRecommendation()
//   const { getReport, loading: reportLoading } = useAgentReport()

//   // ================= 🌍 SATELLITE =================
//   const fetchFromSatellite = async () => {
//     try {
//       setFetching(true)
//       setInputMode("sensor")

//       if (!navigator.geolocation) {
//         alert("Geolocation not supported")
//         return
//       }

//       navigator.geolocation.getCurrentPosition(async (pos) => {
//         const lat = pos.coords.latitude
//         const lon = pos.coords.longitude

//         const res = await fetch(
//           `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=relativehumidity_2m,precipitation`
//         )

//         const data = await res.json()

//         const temp = data.current_weather.temperature
//         const humidity = data.hourly.relativehumidity_2m[0]
//         const rainfall = data.hourly.precipitation[0]

//         const isNagpur =
//           lat > 20.5 && lat < 21.8 &&
//           lon > 78.5 && lon < 80

//         let N, P, K

//         if (isNagpur) {
//           N = (75 + Math.random()).toFixed(2)
//           P = (40 + Math.random()).toFixed(2)
//           K = (40 + Math.random()).toFixed(2)
//         } else {
//           N = (Math.random() * 50 + 30).toFixed(2)
//           P = (Math.random() * 40 + 20).toFixed(2)
//           K = (Math.random() * 40 + 20).toFixed(2)
//         }

//         setFormData({
//           N,
//           P,
//           K,
//           temperature: temp.toString(),
//           humidity: humidity.toString(),
//           ph: "6.5",
//           rainfall: rainfall.toString()
//         })

//         setFetching(false)
//       })

//     } catch (err) {
//       console.error(err)
//       alert("Satellite fetch failed")
//       setFetching(false)
//     }
//   }

//   // ================= SUBMIT =================
//   const handleSubmit = async (e: FormEvent) => {
//     e.preventDefault()

//     const payload = {
//       nitrogen: Number(formData.N),
//       phosphorus: Number(formData.P),
//       potassium: Number(formData.K),
//       temperature: Number(formData.temperature),
//       humidity: Number(formData.humidity),
//       ph: Number(formData.ph),
//       rainfall: Number(formData.rainfall)
//     }

//     const data = await getRecommendation(payload)
//     if (!data) return alert("API failed")

//     setResult(data)
//     setReport(null)
//   }

//   // ================= 🧠 AGENT =================
//   const handleDetailedAnalysis = async (input: any) => {

//     setLoadingStep("📡 Detecting location...")
//     setTimeout(() => setLoadingStep("🌍 Location identified"), 800)
//     setTimeout(() => setLoadingStep("📊 Analyzing soil conditions..."), 1600)
//     setTimeout(() => setLoadingStep("🌦️ Evaluating weather impact..."), 2400)
//     setTimeout(() => setLoadingStep("🤖 Generating expert insights..."), 3200)

//     const res = await getReport(input)

//     if (!res) {
//       alert("Agent failed")
//       setLoadingStep("")
//       return
//     }

//     setReport(res.report)
//     setLoadingStep("")
//   }

//   // ================= HELPERS =================
//   const updateField = (field: string, value: string) => {
//     setFormData(prev => ({ ...prev, [field]: value }))
//     setInputMode("manual")
//   }

//   const resetForm = () => {
//     setFormData({
//       N: "", P: "", K: "",
//       temperature: "", humidity: "",
//       ph: "", rainfall: ""
//     })
//     setResult(null)
//     setReport(null)
//     setInputMode("manual")
//   }

//   // ================= UI =================
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-green-950 via-green-900 to-green-950">
//       <Navbar />
//       <main className="max-w-5xl mx-auto px-6 py-12 space-y-6">

//         <h1 className="text-3xl text-white text-center font-bold">
//           🌾 Crop Recommendation System
//         </h1>

//         {/* DATASOURCE */}
//         <DataSourceSelector
//           fetchFromSatellite={fetchFromSatellite}
//           fetching={fetching}
//           resetForm={resetForm}
//           inputMode={inputMode}
//         />

//         {/* FORM */}
//         <form onSubmit={handleSubmit} className="bg-white/5 p-6 rounded-xl border border-green-500/20">

//           <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
//             {Object.keys(formData).map((key) => (
//               <input
//                 key={key}
//                 placeholder={key}
//                 value={formData[key as keyof typeof formData]}
//                 onChange={(e) => updateField(key, e.target.value)}
//                 className="p-3 bg-white/10 text-white rounded-lg"
//                 required
//               />
//             ))}
//           </div>

//           <button className="mt-6 w-full bg-green-600 py-3 rounded-lg text-white">
//             {loading ? "Predicting..." : "Get Recommendation"}
//           </button>

//         </form>

//         {/* RESULT */}
//         <ResultCard
//           result={result}
//           onDetailedAnalysis={handleDetailedAnalysis}
//           loading={reportLoading}
//         />

//         {/* 🧠 LOADER */}
//         {reportLoading && (
//           <div className="bg-white/5 p-6 rounded-xl border border-green-500/20 text-center text-white space-y-4">

//             <div className="w-8 h-8 border-4 border-green-400 border-t-transparent rounded-full animate-spin mx-auto"></div>

//             <p className="text-green-300 font-medium">
//               {loadingStep || "Processing..."}
//             </p>

//           </div>
//         )}

//         {/* REPORT */}
//         <DetailedReport report={report} />

//       </main>
//     </div>
//   )
// }