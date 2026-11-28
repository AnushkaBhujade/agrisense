"use client"

import { useState } from "react"
import ReactMarkdown from "react-markdown"

export default function DetailedReport({ report }: any) {
  const [downloading, setDownloading] = useState(false)

  if (!report) return null

  const downloadPDF = async () => {
    try {
      setDownloading(true)

      // Dynamically import html2pdf
      const html2pdf = (await import("html2pdf.js")).default

      const element = document.getElementById("report-content")
      if (!element) {
        alert("Report content not found")
        return
      }

      const opt = {
        margin: 10,
        filename: `crop-recommendation-${Date.now()}.pdf`,
        image: { type: "jpeg" as const, quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { orientation: "portrait" as const, unit: "mm" as const, format: "a4" as const }
      }

      html2pdf().set(opt).from(element).save()
    } catch (err) {
      console.error("PDF download error:", err)
      alert("Failed to download PDF. Please try again.")
    } finally {
      setDownloading(false)
    }
  }

  return (
    <div className="bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-emerald-500/20">

      {/* HEADER WITH DOWNLOAD */}
      <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 border-b border-emerald-500/20 p-6 flex items-center justify-between">
        <h2 className="text-2xl md:text-3xl font-bold text-white flex items-center gap-3">
          <span>🧠</span>
          Expert Analysis Report
        </h2>
        <button
          onClick={downloadPDF}
          disabled={downloading}
          className="flex items-center gap-2 px-4 py-2 bg-emerald-600/20 hover:bg-emerald-600/40 border border-emerald-500/30 rounded-lg text-emerald-300 font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span>{downloading ? "⏳" : "📥"}</span>
          {downloading ? "Generating..." : "Download PDF"}
        </button>
      </div>

      {/* REPORT CONTENT */}
      <div id="report-content" className="p-8 space-y-6 bg-white/2">

        <div className="prose prose-invert max-w-none">
          <ReactMarkdown
            components={{
              h1: ({ node, ...props }) => (
                <h1 className="text-3xl font-bold text-emerald-300 mt-6 mb-4 pb-2 border-b border-emerald-500/30" {...props} />
              ),
              h2: ({ node, ...props }) => (
                <h2 className="text-2xl font-bold text-emerald-200 mt-6 mb-3" {...props} />
              ),
              h3: ({ node, ...props }) => (
                <h3 className="text-xl font-semibold text-yellow-300 mt-4 mb-2" {...props} />
              ),
              h4: ({ node, ...props }) => (
                <h4 className="text-lg font-semibold text-teal-300 mt-3 mb-2" {...props} />
              ),
              p: ({ node, ...props }) => (
                <p className="text-white/90 leading-relaxed mb-4" {...props} />
              ),
              ul: ({ node, ...props }) => (
                <ul className="list-none space-y-2 mb-4 pl-0" {...props} />
              ),
              ol: ({ node, ...props }) => (
                <ol className="list-decimal list-inside space-y-2 mb-4" {...props} />
              ),
              li: ({ node, ...props }) => (
                <li className="text-white/90 ml-4 mb-2 flex items-start gap-2" {...props}>
                  <span className="text-emerald-400 mt-1">→</span>
                  <span>{props.children}</span>
                </li>
              ),
              strong: ({ node, ...props }) => (
                <strong className="text-emerald-300 font-bold" {...props} />
              ),
              em: ({ node, ...props }) => (
                <em className="text-teal-200 italic" {...props} />
              ),
              code: ({ node, inline, ...props }: any) => (
                inline ? (
                  <code className="bg-white/10 px-2 py-1 rounded text-emerald-300 font-mono text-sm" {...props} />
                ) : (
                  <code className="block bg-white/10 p-4 rounded-lg text-emerald-300 font-mono text-sm overflow-auto mb-4" {...props} />
                )
              ),
              blockquote: ({ node, ...props }) => (
                <blockquote className="border-l-4 border-emerald-500 pl-4 italic text-emerald-100 my-4 py-2" {...props} />
              ),
              table: ({ node, ...props }) => (
                <div className="overflow-x-auto mb-4">
                  <table className="w-full border-collapse" {...props} />
                </div>
              ),
              thead: ({ node, ...props }) => (
                <thead className="bg-emerald-600/20 border-b border-emerald-500/30" {...props} />
              ),
              th: ({ node, ...props }) => (
                <th className="text-emerald-300 font-semibold p-3 text-left border border-emerald-500/20" {...props} />
              ),
              td: ({ node, ...props }) => (
                <td className="text-white/90 p-3 border border-emerald-500/20" {...props} />
              ),
              a: ({ node, ...props }: any) => (
                <a className="text-emerald-400 hover:text-emerald-300 underline" {...props} />
              ),
            }}
          >
            {report}
          </ReactMarkdown>
        </div>

        {/* FOOTER */}
        <div className="mt-8 pt-6 border-t border-emerald-500/20 text-emerald-200 text-xs opacity-60">
          <p>📋 Report generated by AI-powered Crop Advisor System</p>
          <p>⏰ Generated on: {new Date().toLocaleString()}</p>
          <p>✅ This report is for informational purposes and should be validated with local agricultural experts.</p>
        </div>

      </div>

    </div>
  )
}