"use client"

type Scheme = {
  icon: string
  name: string
  shortDesc: string
  tag: string
  tagColor: string
  url: string
}

const SCHEMES: Scheme[] = [
  {
    icon: "🌾",
    name: "PM-KISAN",
    shortDesc: "₹6,000/year direct income support to farmer families in three equal installments",
    tag: "Income Support",
    tagColor: "bg-green-500/20 text-green-300 border-green-500/30",
    url: "https://pmkisan.gov.in/",
  },
  {
    icon: "🛡️",
    name: "PM Fasal Bima Yojana",
    shortDesc: "Crop insurance covering losses from natural calamities, pests & diseases",
    tag: "Insurance",
    tagColor: "bg-blue-500/20 text-blue-300 border-blue-500/30",
    url: "https://pmfby.gov.in/",
  },
  {
    icon: "💧",
    name: "PM Krishi Sinchai Yojana",
    shortDesc: "Har Khet Ko Pani — irrigation to every field with efficient water use",
    tag: "Irrigation",
    tagColor: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30",
    url: "https://pmksy.gov.in/",
  },
  {
    icon: "🧪",
    name: "Soil Health Card Scheme",
    shortDesc: "Free soil testing & nutrient recommendations to improve crop yield",
    tag: "Soil Health",
    tagColor: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
    url: "https://soilhealth.dac.gov.in/",
  },
  {
    icon: "🏦",
    name: "Kisan Credit Card",
    shortDesc: "Short-term credit for seeds, fertilizers & farm expenses at low interest",
    tag: "Credit",
    tagColor: "bg-orange-500/20 text-orange-300 border-orange-500/30",
    url: "https://www.nabard.org/content1.aspx?id=572",
  },
  {
    icon: "📦",
    name: "e-NAM Portal",
    shortDesc: "Online agricultural market linking farmers to buyers across India",
    tag: "Market Access",
    tagColor: "bg-purple-500/20 text-purple-300 border-purple-500/30",
    url: "https://enam.gov.in/web/",
  },
]

export default function GovernmentSchemes() {
  return (
    <div className="group relative bg-gradient-to-br from-green-600/30 to-emerald-600/30 hover:from-green-600/40 hover:to-emerald-600/40 rounded-3xl p-8 border-2 border-green-500/40 hover:border-green-400/60 text-left transition-all duration-500 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-green-400/10 rounded-full blur-3xl group-hover:bg-green-400/20 transition-all duration-500 pointer-events-none"></div>

      {/* Header */}
      <div className="relative mb-6">
        <div className="text-5xl mb-4">🏛️</div>
        <h3 className="text-3xl font-bold text-white mb-2">Govt. Schemes</h3>
        <p className="text-green-200 text-base">Click any scheme to visit the official portal</p>
      </div>

      {/* Schemes Grid */}
      <div className="relative grid grid-cols-1 gap-3">
        {SCHEMES.map((scheme, idx) => (
          <a
            key={idx}
            href={scheme.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 bg-green-950/60 hover:bg-green-900/60 rounded-xl p-3 border border-green-500/20 hover:border-green-400/40 transition-all duration-300 hover:scale-[1.02] transform group/item"
          >
            <span className="text-2xl flex-shrink-0 group-hover/item:scale-110 transition-transform duration-300">
              {scheme.icon}
            </span>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap mb-0.5">
                <span className="text-white font-semibold text-sm">{scheme.name}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full border ${scheme.tagColor} flex-shrink-0`}>
                  {scheme.tag}
                </span>
              </div>
              <p className="text-green-200/70 text-xs leading-snug line-clamp-2">{scheme.shortDesc}</p>
            </div>

            <svg
              className="w-4 h-4 text-green-400 flex-shrink-0 group-hover/item:translate-x-1 transition-transform duration-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
        ))}
      </div>
    </div>
  )
}