// app/info/page.tsx

"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Navbar from "@/components/Navbar"
import teamData from "./team.json"

export default function InfoPage() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const authStatus = sessionStorage.getItem("isAuthenticated")
    if (authStatus === "true") {
      setIsAuthenticated(true)
    } else {
      router.push("/login")
    }
    setLoading(false)
  }, [router])


  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-950 via-green-900 to-green-950 flex items-center justify-center">
        <div className="text-center">
          <svg className="animate-spin h-12 w-12 text-green-400 mx-auto mb-4" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          <p className="text-green-300">Loading...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-950 via-green-900 to-green-950">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-green-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }}></div>
      </div>

      <Navbar />

      {/* Main Content */}
      <main className="relative max-w-7xl mx-auto px-4 py-8 space-y-8">
        {/* Page Header */}
        <div className="text-center mb-12 animate-fadeIn">
          <div className="text-6xl mb-4">ℹ️</div>
          <h2 className="text-4xl font-bold text-white mb-3">Project Information</h2>
          <p className="text-green-300 text-lg">Meet the team behind AgriSense</p>
        </div>

        {/* Project Details */}
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-green-500/20 animate-slideUp">
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
            <span className="text-3xl">🎯</span>
            Project Details
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-green-950/50 rounded-xl p-5 border border-green-500/10">
              <p className="text-green-400 text-sm mb-2">Project Title</p>
              <p className="text-white font-semibold text-lg">{teamData.projectInfo.title}</p>
            </div>
            <div className="bg-green-950/50 rounded-xl p-5 border border-green-500/10">
              <p className="text-green-400 text-sm mb-2">Department</p>
              <p className="text-white font-semibold text-lg">{teamData.projectInfo.department}</p>
            </div>
            <div className="bg-green-950/50 rounded-xl p-5 border border-green-500/10">
              <p className="text-green-400 text-sm mb-2">College</p>
              <p className="text-white font-semibold text-lg">{teamData.projectInfo.college}</p>
            </div>
            <div className="bg-green-950/50 rounded-xl p-5 border border-green-500/10">
              <p className="text-green-400 text-sm mb-2">Academic Year</p>
              <p className="text-white font-semibold text-lg">{teamData.projectInfo.year}</p>
            </div>
          </div>
        </div>

        {/* Project Guide */}
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-green-500/20 animate-slideUp" style={{ animationDelay: "0.1s" }}>
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
            <span className="text-3xl">👨‍🏫</span>
            Project Guide
          </h3>
          <div className="bg-gradient-to-br from-green-900/50 to-emerald-900/30 rounded-2xl p-6 border border-green-500/30 hover:border-green-500/50 transition-all hover:scale-[1.02] transform duration-300">
            <div className="flex flex-col md:flex-row items-center gap-6">
              {/* Avatar */}
              <div className="relative">
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 p-1">
                  <div className="w-full h-full rounded-full bg-green-950 flex items-center justify-center text-5xl">
                    👨‍🏫
                  </div>
                </div>
                <div className="absolute -bottom-2 -right-2 bg-green-500 text-white text-xs px-3 py-1 rounded-full font-semibold">
                  Guide
                </div>
              </div>

              {/* Details */}
              <div className="flex-1 text-center md:text-left">
                <h4 className="text-2xl font-bold text-white mb-2">{teamData.guide.name}</h4>
                <p className="text-green-300 text-lg mb-3">{teamData.guide.designation}</p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 justify-center md:justify-start text-white/70">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
                    </svg>
                    <span className="text-sm">{teamData.guide.department}</span>
                  </div>
                  <div className="flex items-center gap-2 justify-center md:justify-start text-white/70">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                    </svg>
                    <span className="text-sm">{teamData.guide.email}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Team Members */}
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-green-500/20 animate-slideUp" style={{ animationDelay: "0.2s" }}>
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
            <span className="text-3xl">👥</span>
            Team Members
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {teamData.students.map((student, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-green-900/50 to-emerald-900/30 rounded-2xl p-6 border border-green-500/30 hover:border-green-500/50 transition-all hover:scale-[1.02] transform duration-300"
              >
                <div className="flex items-start gap-4">
                  {/* Avatar */}
                  <div className="relative flex-shrink-0">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 p-1">
                      <div className="w-full h-full rounded-full bg-green-950 flex items-center justify-center text-3xl">
                        👤
                      </div>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xl font-bold text-white mb-1 truncate">{student.name}</h4>
                    <p className="text-green-400 text-sm mb-3">{student.role}</p>
                    
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-white/70">
                        <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                        </svg>
                        <span className="truncate">{student.rollNo}</span>
                      </div>
                      
                      <div className="flex items-center gap-2 text-white/70">
                        <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
                        </svg>
                        <span className="truncate text-xs">{student.department}</span>
                      </div>
                      
                      <div className="flex items-center gap-2 text-white/70">
                        <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                          <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                        </svg>
                        <span className="truncate text-xs">{student.email}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* About Project */}
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-green-500/20 animate-slideUp" style={{ animationDelay: "0.3s" }}>
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
            <span className="text-3xl">📖</span>
            About the Project
          </h3>
          <div className="space-y-4 text-green-200 leading-relaxed">
            <p>
              AgriSense is an innovative Smart Agriculture Intelligence System designed to revolutionize farming practices through the integration of cutting-edge technologies like IoT, AI/ML, and real-time data analytics.
            </p>
            <p>
              Our platform provides farmers with real-time soil monitoring, AI-powered disease detection, and intelligent crop recommendations based on soil parameters. By leveraging modern web technologies and machine learning algorithms, we aim to increase agricultural productivity while promoting sustainable farming practices.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              <div className="bg-green-950/50 rounded-xl p-4 border border-green-500/10">
                <div className="text-3xl mb-2">🌱</div>
                <h4 className="text-white font-semibold mb-1">IoT Integration</h4>
                <p className="text-green-300 text-sm">Real-time sensor data collection and monitoring</p>
              </div>
              <div className="bg-green-950/50 rounded-xl p-4 border border-green-500/10">
                <div className="text-3xl mb-2">🤖</div>
                <h4 className="text-white font-semibold mb-1">AI-Powered</h4>
                <p className="text-green-300 text-sm">Machine learning models for predictions and insights</p>
              </div>
              <div className="bg-green-950/50 rounded-xl p-4 border border-green-500/10">
                <div className="text-3xl mb-2">📱</div>
                <h4 className="text-white font-semibold mb-1">User-Friendly</h4>
                <p className="text-green-300 text-sm">Intuitive interface for farmers and stakeholders</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out;
        }

        .animate-slideUp {
          animation: slideUp 0.6s ease-out;
        }
      `}</style>
    </div>
  )
}