"use client"

export default function DataSourceSelector({
  fetchFromSatellite,
  fetching,
  resetForm,
  inputMode
}: any) {
  return (
    <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-emerald-500/20 space-y-4">

      <h3 className="text-lg font-bold text-white flex items-center gap-2">
        <span className="text-2xl">🛰️</span>
        Data Input Method
      </h3>

      <div className="grid md:grid-cols-2 gap-4">
        {/* SATELLITE BUTTON */}
        <button
          onClick={fetchFromSatellite}
          disabled={fetching}
          className="group relative overflow-hidden rounded-xl p-6 bg-gradient-to-br from-blue-600/20 to-indigo-600/20 border border-blue-500/30 hover:from-blue-600/30 hover:to-indigo-600/30 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-blue-500/0 to-blue-500/0 group-hover:from-blue-500/10 group-hover:via-blue-500/20 group-hover:to-blue-500/0 transition-all duration-500"></div>

          <div className="relative space-y-2">
            <div className="text-3xl">🛰️</div>
            <div className="font-semibold text-white">
              {fetching ? "📡 Fetching..." : "Fetch from Satellite"}
            </div>
            <p className="text-emerald-200 text-sm">
              Live weather, soil, and location data
            </p>
          </div>
        </button>

        {/* MANUAL BUTTON */}
        <button
          onClick={resetForm}
          className="group relative overflow-hidden rounded-xl p-6 bg-gradient-to-br from-emerald-600/20 to-teal-600/20 border border-emerald-500/30 hover:from-emerald-600/30 hover:to-teal-600/30 transition-all duration-300"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/0 via-emerald-500/0 to-emerald-500/0 group-hover:from-emerald-500/10 group-hover:via-emerald-500/20 group-hover:to-emerald-500/0 transition-all duration-500"></div>

          <div className="relative space-y-2">
            <div className="text-3xl">✍️</div>
            <div className="font-semibold text-white">
              Manual Entry
            </div>
            <p className="text-emerald-200 text-sm">
              Enter soil & climate data manually
            </p>
          </div>
        </button>
      </div>

      {/* INPUT MODE INDICATOR */}
      {inputMode === "sensor" && (
        <div className="mt-4 p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg flex items-center gap-2">
          <span className="text-xl">✅</span>
          <p className="text-blue-200 text-sm">
            Satellite data loaded successfully. Edit fields below as needed.
          </p>
        </div>
      )}

      {inputMode === "manual" && (
        <div className="mt-4 p-3 bg-amber-500/10 border border-amber-500/30 rounded-lg flex items-center gap-2">
          <span className="text-xl">✏️</span>
          <p className="text-amber-200 text-sm">
            Manual entry mode. Fill in all parameters for accurate recommendations.
          </p>
        </div>
      )}

    </div>
  )
}