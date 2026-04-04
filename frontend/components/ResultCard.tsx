"use client"

import { useState } from "react"

export default function ResultCard({ result, location, onDetailedAnalysis, loading }: any) {
  // 🎯 NEW: State for Expert Preferences
  const [language, setLanguage] = useState("English")
  const [budget, setBudget] = useState("")
  const [userNote, setUserNote] = useState("")

  if (!result) return null

  const rec = result.crop_recommendation
  const fert = result.fertilizer_analysis
  const cost = result.economic_estimation

  const mainCrop = rec.recommended_crop
  const confidence = rec.top_3_suggestions?.[0]?.confidence || 0

  const getConfidenceLabel = (c: number) => {
    if (c > 0.75) return "High"
    if (c > 0.5) return "Medium"
    return "Low"
  }

  const getConfidenceColor = (c: number) => {
    if (c > 0.75) return "from-green-500/20 border-green-500/30"
    if (c > 0.5) return "from-yellow-500/20 border-yellow-500/30"
    return "from-orange-500/20 border-orange-500/30"
  }

  const getEmojiForCrop = (crop: string) => {
    const map: any = {
      rice: "🍚", wheat: "🌾", maize: "🌽", cotton: "🤍", banana: "🍌",
      mango: "🥭", coconut: "🥥", grapes: "🍇", pigeonpeas: "🫘",
      sugarcane: "🌾", tomato: "🍅", potato: "🥔", onion: "🧅", chilli: "🌶️"
    }
    return map[crop?.toLowerCase()] || "🌾"
  }

  return (
    <div className="space-y-4">
      {/* 🌱 MAIN CROP RECOMMENDATION CARD */}
      <div className={`bg-gradient-to-br ${getConfidenceColor(confidence)} rounded-2xl p-8 border transition-all`}>
        <div className="text-center">
          <div className="text-7xl mb-3">{getEmojiForCrop(mainCrop)}</div>
          <h1 className="text-4xl font-bold text-white capitalize mb-1">{mainCrop}</h1>

          <div className="flex items-center justify-center gap-3 mt-4 mb-6">
            <div className="px-4 py-2 bg-white/10 rounded-full border border-emerald-500/30">
              <p className="text-sm text-emerald-300">Confidence Score</p>
              <p className="text-xl font-bold text-white">{(confidence * 100).toFixed(1)}%</p>
            </div>
            <div className="px-4 py-2 bg-white/10 rounded-full border border-emerald-500/30">
              <p className="text-sm text-emerald-300">Assessment Level</p>
              <p className="text-xl font-bold text-white">{getConfidenceLabel(confidence)}</p>
            </div>
          </div>

          {confidence < 0.5 && (
            <div className="bg-orange-500/20 border border-orange-500/40 rounded-lg p-3">
              <p className="text-orange-300 text-sm font-medium">
                ⚠️ Low confidence prediction. Consider exploring alternative crops below.
              </p>
            </div>
          )}
        </div>

        {/* TOP 3 ALTERNATIVES */}
        <div className="mt-8">
          <p className="text-gray-400 text-sm font-medium mb-3">Alternative Crops</p>
          <div className="grid md:grid-cols-3 gap-3">
            {rec.top_3_suggestions?.map((c: any, i: number) => (
              <div
                key={i}
                className={`p-4 rounded-lg border transition ${
                  i === 0
                    ? "bg-emerald-500/15 border-emerald-500/40"
                    : "bg-white/5 border-emerald-500/20 hover:bg-white/10"
                }`}
              >
                <p className="text-white font-semibold capitalize text-sm">{c.crop}</p>
                <div className="mt-2 flex items-baseline gap-1">
                  <p className="text-xs text-gray-400">Confidence:</p>
                  <p className="text-lg font-bold text-emerald-300">{(c.confidence * 100).toFixed(1)}%</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 🌿 FERTILIZER SECTION */}
      <div className="bg-white/5 rounded-2xl p-6 border border-emerald-500/20 space-y-6">
        {/* Nutrient Requirements */}
        <div>
          <h4 className="text-white font-semibold mb-4 flex items-center gap-2">
            <span className="text-emerald-300">📊</span>
            Nutrient Requirements (per hectare)
          </h4>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-emerald-500/10 rounded-lg p-4 border border-emerald-500/20">
              <p className="text-gray-400 text-sm font-medium mb-2">Nitrogen (N)</p>
              <p className="text-3xl font-bold text-emerald-300">{fert.nutrient_deficit_ha.N}</p>
              <p className="text-xs text-gray-500 mt-1">kg/hectare</p>
            </div>
            <div className="bg-blue-500/10 rounded-lg p-4 border border-blue-500/20">
              <p className="text-gray-400 text-sm font-medium mb-2">Phosphorus (P)</p>
              <p className="text-3xl font-bold text-blue-300">{fert.nutrient_deficit_ha.P}</p>
              <p className="text-xs text-gray-500 mt-1">kg/hectare</p>
            </div>
            <div className="bg-purple-500/10 rounded-lg p-4 border border-purple-500/20">
              <p className="text-gray-400 text-sm font-medium mb-2">Potassium (K)</p>
              <p className="text-3xl font-bold text-purple-300">{fert.nutrient_deficit_ha.K}</p>
              <p className="text-xs text-gray-500 mt-1">kg/hectare</p>
            </div>
          </div>
        </div>

        {/* Fertilizer Recommendations */}
        <div>
          <h4 className="text-white font-semibold mb-4 flex items-center gap-2">
            <span className="text-emerald-300">💊</span>
            Recommended Fertilizers
          </h4>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-emerald-500/20">
              <div>
                <p className="text-white font-semibold">Urea</p>
                <p className="text-gray-400 text-xs">Nitrogen source</p>
              </div>
              <p className="text-2xl font-bold text-emerald-300">{fert.recommended_fertilizers.Urea_kg} kg</p>
            </div>
            <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-blue-500/20">
              <div>
                <p className="text-white font-semibold">DAP (Diammonium Phosphate)</p>
                <p className="text-gray-400 text-xs">Phosphorus source</p>
              </div>
              <p className="text-2xl font-bold text-blue-300">{fert.recommended_fertilizers.DAP_kg} kg</p>
            </div>
            <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-purple-500/20">
              <div>
                <p className="text-white font-semibold">MOP (Muriate of Potash)</p>
                <p className="text-gray-400 text-xs">Potassium source</p>
              </div>
              <p className="text-2xl font-bold text-purple-300">{fert.recommended_fertilizers.MOP_kg} kg</p>
            </div>
          </div>
        </div>

        {/* Application Schedule */}
        <div>
          <h4 className="text-white font-semibold mb-4 flex items-center gap-2">
            <span className="text-emerald-300">📅</span>
            Application Schedule
          </h4>
          <div className="space-y-3">
            <div className="p-4 bg-white/5 rounded-lg border border-emerald-500/20">
              <p className="text-white font-semibold mb-2">Basal Dose</p>
              <p className="text-gray-300 text-sm">{fert.application_schedule?.basal_dose}</p>
            </div>
            <div className="p-4 bg-white/5 rounded-lg border border-emerald-500/20">
              <p className="text-white font-semibold mb-2">Top Dressing</p>
              <p className="text-gray-300 text-sm">{fert.application_schedule?.top_dressing}</p>
            </div>
          </div>
        </div>

        {/* Soil Health Note */}
        {fert.application_schedule?.soil_health_note && (
          <div className="bg-yellow-500/15 border border-yellow-500/30 rounded-lg p-4">
            <p className="text-yellow-200 text-sm font-medium flex items-start gap-2">
              <span className="text-lg mt-0.5">⚠️</span>
              <span>{fert.application_schedule.soil_health_note}</span>
            </p>
          </div>
        )}
      </div>

      {/* 💰 COST ESTIMATION SECTION */}
      <div className="bg-white/5 rounded-2xl p-6 border border-emerald-500/20">
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-emerald-500/20">
            <div>
              <p className="text-gray-400 text-sm">Fertilizer Cost</p>
              <p className="text-white font-medium">Materials & Application</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-emerald-300">₹{cost.fertilizer_cost.toLocaleString("en-IN")}</p>
              <p className="text-xs text-gray-500 mt-1">per hectare</p>
            </div>
          </div>

          <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-blue-500/20">
            <div>
              <p className="text-gray-400 text-sm">Planting Cost</p>
              <p className="text-white font-medium">Seeds & Labor</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-blue-300">₹{cost.planting_cost.toLocaleString("en-IN")}</p>
              <p className="text-xs text-gray-500 mt-1">per hectare</p>
            </div>
          </div>

          <div className="flex items-center justify-between p-5 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-lg border border-green-500/40 mt-6">
            <div>
              <p className="text-gray-300 text-sm">Total Estimated Cost</p>
              <p className="text-white font-bold text-lg">For 1 Hectare</p>
            </div>
            <div className="text-right">
              <p className="text-4xl font-bold text-green-400">₹{cost.total_estimated_cost_ha.toLocaleString("en-IN")}</p>
            </div>
          </div>
        </div>
      </div>

      {/* 🎯 NEW: EXPERT PREFERENCES SECTION */}
      <div className="bg-white/5 rounded-2xl p-6 border border-purple-500/30 space-y-4 shadow-[0_0_15px_rgba(168,85,247,0.1)]">
        <h4 className="text-white font-semibold flex items-center gap-2">
          <span className="text-purple-400">⚙️</span>
          Ask the Expert Advisor
        </h4>
        
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="text-gray-400 text-sm mb-1 block">Response Language</label>
            <select 
              value={language} 
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full p-2.5 bg-black/20 text-white rounded-lg border border-purple-500/20 focus:border-purple-400 focus:outline-none"
            >
              <option value="English">English</option>
              <option value="Hindi">Hindi</option>
              <option value="Marathi">Marathi</option>
              <option value="Telugu">Telugu</option>
              <option value="Tamil">Tamil</option>
            </select>
          </div>
          <div>
            <label className="text-gray-400 text-sm mb-1 block">Budget Constraint (₹) - Optional</label>
            <input 
              type="number" 
              placeholder="e.g., 10000"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="w-full p-2.5 bg-black/20 text-white rounded-lg border border-purple-500/20 focus:border-purple-400 focus:outline-none"
            />
          </div>
        </div>
        
        <div>
          <label className="text-gray-400 text-sm mb-1 block">Any specific questions? (Optional)</label>
          <textarea 
            placeholder="e.g., Can I use organic manure to reduce DAP cost? Are there subsidies for drip irrigation?"
            value={userNote}
            onChange={(e) => setUserNote(e.target.value)}
            rows={2}
            className="w-full p-2.5 bg-black/20 text-white rounded-lg border border-purple-500/20 focus:border-purple-400 focus:outline-none resize-none"
          />
        </div>
      </div>

      {/* 🧠 EXPERT ANALYSIS BUTTON */}
      <button
        onClick={() =>
          onDetailedAnalysis({
            language,
            budget: budget ? Number(budget) : undefined,
            userNote
          })
        }
        disabled={loading}
        className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 py-5 rounded-xl text-white font-bold text-lg transition-all active:scale-95 shadow-lg shadow-purple-900/50"
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <span className="animate-spin">⏳</span>
            Consulting Expert...
          </span>
        ) : (
          <span>🧠 Get Personalized AI Advisory</span>
        )}
      </button>

      {/* DATA SOURCES & DISCLAIMER */}
      <div className="bg-white/5 rounded-xl p-4 border border-gray-700/50 space-y-3">
        <div className="space-y-2">
          <p className="text-white font-semibold text-sm flex items-center gap-2">
            <span>📚</span>
            Data Sources
          </p>
          <p className="text-gray-400 text-xs leading-relaxed">
            Calculations based on: <span className="text-gray-300 font-medium">ICAR Guidelines</span> • <span className="text-gray-300 font-medium">MANAGE Handbook</span> • <span className="text-gray-300 font-medium">Govt. Mandi Portals</span>
          </p>
        </div>
        <div className="border-t border-gray-700/50 pt-2">
          <p className="text-gray-500 text-xs italic">
            {result.disclaimer || "This is a decision support estimate based on official government guidelines. Actual field results may vary."}
          </p>
        </div>
      </div>
    </div>
  )
}
