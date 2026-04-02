'use client';

import React, { useState } from 'react';
import { Send, Phone, Mail, ChevronDown, Bug, MessageCircle, AlertCircle, CheckCircle } from 'lucide-react';
import Navbar from "@/components/Navbar";

export default function ContactPage() {
  const [activeTab, setActiveTab] = useState('message');
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const faqs = [
    {
      q: "How accurate is the disease detection?",
      a: "Our AI model achieves 94% accuracy in detecting crop diseases across 40+ common plant diseases using advanced computer vision and deep learning."
    },
    {
      q: "Which crop diseases can the app detect?",
      a: "We detect diseases in major crops including rice blast, wheat rust, tomato blight, potato late blight, corn leaf blight, and many more across vegetables and fruits."
    },
    {
      q: "How do I take a good photo for detection?",
      a: "Ensure good lighting, focus on the affected area, include the whole leaf if possible, and avoid shadows. Multiple angles help improve accuracy."
    },
    {
      q: "Is there a cost for disease detection?",
      a: "Basic detection is free with 10 scans/month. Premium plans offer unlimited scans, expert consultation, and treatment tracking starting at $9.99/month."
    },
    {
      q: "Can I get expert advice on treatments?",
      a: "Yes! Premium users get access to agronomist consultations. Free users receive AI-generated treatment recommendations based on detected diseases."
    },
    {
      q: "Does the app work offline?",
      a: "Yes, you can download the AI model for offline detection. Treatment guides are also available offline once downloaded."
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitSuccess(false), 3000);
    }, 2000);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'High': return 'text-red-400 bg-red-500/20';
      case 'Medium': return 'text-yellow-400 bg-yellow-500/20';
      case 'Low': return 'text-green-400 bg-green-500/20';
      default: return 'text-gray-400 bg-gray-500/20';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-950 via-green-900 to-green-950">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-green-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }}></div>
      </div>

      <Navbar />

      {/* Main Content */}
      <main className="relative max-w-6xl mx-auto px-4 py-8">
        {/* Page Title */}
        <div className="text-center mb-12 animate-fadeIn">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full mb-6 shadow-2xl animate-bounce-slow">
            <Bug className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Get in Touch</h2>
          <p className="text-green-300 text-xl">We're here to help protect your crops</p>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-4 justify-center flex-wrap mb-10">
          {[
            { id: 'message', icon: MessageCircle, label: 'Message Us' },
            { id: 'contact', icon: Phone, label: 'Contact Info' },
            { id: 'faq', icon: AlertCircle, label: 'FAQs' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-3 px-8 py-4 rounded-2xl font-semibold transition-all duration-300 transform ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-2xl scale-110 border border-green-500/50'
                  : 'bg-white/5 text-green-300 hover:bg-white/10 shadow-lg hover:scale-105 border border-green-500/20'
              }`}
            >
              <tab.icon className="w-6 h-6" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="space-y-8">
          {/* Message Form */}
          {activeTab === 'message' && (
            <div className="bg-white/5 backdrop-blur-sm rounded-3xl shadow-2xl p-8 md:p-12 border border-green-500/20 animate-slideUp">
              <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-4">
                <div className="p-3 bg-gradient-to-br from-green-600 to-emerald-600 rounded-2xl">
                  <MessageCircle className="w-8 h-8 text-white" />
                </div>
                Send us a Message
              </h3>
              
              {submitSuccess && (
                <div className="mb-6 p-4 bg-green-500/20 border-2 border-green-500/50 rounded-2xl flex items-center gap-3 animate-slideIn">
                  <CheckCircle className="w-6 h-6 text-green-400" />
                  <span className="text-green-300 font-medium">Message sent successfully! We'll respond within 24 hours.</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-green-200 font-semibold mb-3 text-lg">Your Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-6 py-4 bg-white/10 border-2 border-green-500/30 rounded-2xl text-white placeholder-green-300/50 focus:border-green-500 focus:ring-4 focus:ring-green-500/20 outline-none transition-all"
                    placeholder="John Farmer"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-green-200 font-semibold mb-3 text-lg">Email Address</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-6 py-4 bg-white/10 border-2 border-green-500/30 rounded-2xl text-white placeholder-green-300/50 focus:border-green-500 focus:ring-4 focus:ring-green-500/20 outline-none transition-all"
                    placeholder="john@example.com"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-green-200 font-semibold mb-3 text-lg">Your Message</label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full px-6 py-4 bg-white/10 border-2 border-green-500/30 rounded-2xl text-white placeholder-green-300/50 focus:border-green-500 focus:ring-4 focus:ring-green-500/20 outline-none transition-all min-h-[180px] resize-none"
                    placeholder="Describe the crop disease issue or question..."
                    required
                  />
                </div>
                
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white font-bold py-5 rounded-2xl transition-all duration-300 flex items-center justify-center gap-3 shadow-xl hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {isSubmitting ? (
                    <div className="w-7 h-7 border-4 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send className="w-6 h-6" />
                      <span className="text-lg">Send Message</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          )}

          {/* Contact Info */}
          {activeTab === 'contact' && (
            <div className="space-y-6 animate-slideUp">
              {[
                {
                  icon: Phone,
                  title: 'Phone Support',
                  info: '+1 (555) 789-0123',
                  subinfo: 'Mon-Sat, 8AM-8PM',
                  gradient: 'from-blue-600 to-blue-700'
                },
                {
                  icon: Mail,
                  title: 'Email Support',
                  info: 'support@cropdisease.ai',
                  subinfo: 'Response within 12 hours',
                  gradient: 'from-purple-600 to-purple-700'
                },
                {
                  icon: MessageCircle,
                  title: 'Live Chat',
                  info: 'Available in App',
                  subinfo: 'Instant expert assistance',
                  gradient: 'from-green-600 to-emerald-600'
                }
              ].map((contact, idx) => (
                <div
                  key={idx}
                  className="bg-white/5 backdrop-blur-sm rounded-3xl shadow-xl p-8 transform transition-all duration-500 hover:scale-105 hover:shadow-2xl border border-green-500/20 cursor-pointer group"
                  style={{ animationDelay: `${idx * 150}ms` }}
                >
                  <div className="flex items-start gap-6">
                    <div className={`bg-gradient-to-br ${contact.gradient} p-5 rounded-2xl shadow-lg transform transition-all duration-300 group-hover:scale-110 group-hover:rotate-6`}>
                      <contact.icon className="w-10 h-10 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-green-300 transition-colors">{contact.title}</h3>
                      <p className="text-xl text-green-300 font-semibold mb-1">{contact.info}</p>
                      <p className="text-green-400/70 flex items-center gap-2">
                        <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                        {contact.subinfo}
                      </p>
                    </div>
                  </div>
                </div>
              ))}

              {/* Emergency Contact Card */}
              <div className="bg-gradient-to-r from-red-600/30 to-orange-600/30 rounded-3xl shadow-2xl p-8 text-white transform hover:scale-105 transition-all duration-300 border border-red-500/30">
                <div className="flex items-center gap-4 mb-4">
                  <AlertCircle className="w-12 h-12 animate-pulse text-red-300" />
                  <h3 className="text-2xl font-bold">Urgent Disease Outbreak?</h3>
                </div>
                <p className="text-lg mb-4 text-red-100">For critical crop disease emergencies affecting large areas</p>
                <p className="text-2xl font-bold text-red-200">📞 Emergency Hotline: +1 (555) 911-CROP</p>
              </div>
            </div>
          )}

          {/* FAQs */}
          {activeTab === 'faq' && (
            <div className="bg-white/5 backdrop-blur-sm rounded-3xl shadow-2xl p-8 md:p-12 border border-green-500/20 animate-slideUp">
              <h3 className="text-3xl font-bold text-white mb-10 flex items-center gap-4">
                <div className="p-3 bg-gradient-to-br from-green-600 to-emerald-600 rounded-2xl">
                  <AlertCircle className="w-8 h-8 text-white" />
                </div>
                Frequently Asked Questions
              </h3>
              <div className="space-y-5">
                {faqs.map((faq, idx) => (
                  <div
                    key={idx}
                    className="border-2 border-green-500/20 rounded-2xl overflow-hidden transition-all duration-300 hover:border-green-500/40 hover:shadow-lg bg-green-950/30"
                  >
                    <button
                      onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                      className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-green-500/10 transition-all duration-300 group"
                    >
                      <span className="font-bold text-white text-lg pr-4 group-hover:text-green-300 transition-colors">{faq.q}</span>
                      <ChevronDown
                        className={`w-7 h-7 text-green-400 transition-all duration-300 flex-shrink-0 ${
                          openFaq === idx ? 'rotate-180 scale-110' : 'group-hover:scale-110'
                        }`}
                      />
                    </button>
                    <div
                      className={`transition-all duration-500 ease-in-out ${
                        openFaq === idx ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
                      } overflow-hidden`}
                    >
                      <p className="px-8 pb-6 text-green-200 leading-relaxed text-base border-t-2 border-green-500/10 pt-4">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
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

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes bounce-slow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out;
        }

        .animate-slideUp {
          animation: slideUp 0.6s ease-out;
        }

        .animate-slideIn {
          animation: slideIn 0.5s ease-out;
        }

        .animate-bounce-slow {
          animation: bounce-slow 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}