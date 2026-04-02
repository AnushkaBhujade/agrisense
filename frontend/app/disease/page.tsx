'use client';

import React, { useState, useEffect } from 'react';
import {
  Upload, Camera, X, CheckCircle, AlertTriangle, Info,
  Leaf, Bug, Droplets, Sun, Wind, TrendingUp,
  Shield, AlertCircle, ChevronDown
} from 'lucide-react';
import Navbar from "@/components/Navbar";

// Import your disease details if available
// import diseaseDetails from './diseaseInfo.json';

export default function DiseaseDetectionPage() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [annotatedImage, setAnnotatedImage] = useState<string | null>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  const [finalResult, setFinalResult] = useState<{
    label: string;
    confidence: number;
    description: string;
  } | null>(null);

  const [isDragging, setIsDragging] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [loaderMessage, setLoaderMessage] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [selectedDisease, setSelectedDisease] = useState<number | null>(null);

  const loaderMessages = [
    "🔬 Examining leaf patterns...",
    "🌿 Consulting our plant health AI...",
    "🤖 Running disease detection algorithms...",
    "🧪 Analyzing symptoms and signs...",
    "📊 Processing image data...",
    "🎯 Identifying affected areas...",
    "🔍 Looking for disease markers...",
    "🌱 Almost there! Generating report...",
    "💚 Preparing your crop health analysis...",
    "✨ Finalizing diagnosis..."
  ];

  const diseaseInfo = {
    items: [
      {
        icon: Bug,
        name: "Leaf Blight",
        desc: "Brown spots with yellow halos on leaves",
        symptoms: "Water-soaked lesions, yellowing leaves, premature leaf drop",
        treatment: "Apply copper-based fungicides, remove infected leaves",
        prevention: "Ensure proper spacing, avoid overhead watering, crop rotation"
      },
      {
        icon: Droplets,
        name: "Bacterial Wilt",
        desc: "Wilting despite adequate water",
        symptoms: "Sudden wilting, vascular discoloration, bacterial ooze from stems",
        treatment: "Remove and destroy infected plants immediately",
        prevention: "Use disease-free seeds, control insect vectors, soil solarization"
      },
      {
        icon: AlertTriangle,
        name: "Rust Disease",
        desc: "Orange-brown pustules on leaves",
        symptoms: "Rusty colored spots, leaf yellowing, reduced plant vigor",
        treatment: "Apply sulfur or neem oil sprays, remove infected leaves",
        prevention: "Plant resistant varieties, improve air circulation, avoid wet foliage"
      },
      {
        icon: Leaf,
        name: "Mosaic Virus",
        desc: "Mottled yellow-green patterns",
        symptoms: "Distorted leaves, stunted growth, reduced yield",
        treatment: "No cure - remove infected plants to prevent spread",
        prevention: "Control aphids, use virus-free seeds, practice good sanitation"
      }
    ],
    tips: [
      "Upload a clear, well-lit image of the affected plant part",
      "Include close-up shots of leaves showing symptoms",
      "Avoid blurry or dark images for best results",
      "Multiple angles help improve accuracy"
    ]
  };

  // Animated loader rotation
  useEffect(() => {
    let interval: NodeJS.Timeout | undefined;
    if (isAnalyzing) {
      interval = setInterval(() => {
        setLoaderMessage(prev => (prev + 1) % loaderMessages.length);
      }, 2000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isAnalyzing]);

  /* ---------------- Upload Logic with Complete Cache Clear ---------------- */

  const clearAllStates = () => {
    setUploadedImage(null);
    setAnnotatedImage(null);
    setUploadedFile(null);
    setFinalResult(null);
    setShowResult(false);
    setError(null);
    setIsAnalyzing(false);
    setLoaderMessage(0);
  };

  const handleImageUpload = (file: File) => {
    // Clear everything before uploading new image
    clearAllStates();
    
    // Small delay to ensure state is cleared
    setTimeout(() => {
      setUploadedFile(file);
      const reader = new FileReader();
      reader.onload = e => setUploadedImage(e.target?.result as string);
      reader.readAsDataURL(file);
    }, 100);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      handleImageUpload(e.target.files[0]);
    }
    // Clear the input value to allow re-uploading the same file
    e.target.value = '';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files[0]) {
      handleImageUpload(e.dataTransfer.files[0]);
    }
  };

  /* ---------------- Backend Call ---------------- */

  const analyzeImage = async () => {
    if (!uploadedFile) return;

    setIsAnalyzing(true);
    setShowResult(false);
    setLoaderMessage(0);
    setError(null);
    setFinalResult(null);

    try {
      const formData = new FormData();
      formData.append("file", uploadedFile);

      const res = await fetch("http://localhost:8000/disease", {
        method: "POST",
        body: formData
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.detail || "Disease analysis failed");
      }

      const data = await res.json();

      // Minimum 3s loader for better UX
      await new Promise(resolve => setTimeout(resolve, 3000));

      setAnnotatedImage(`data:image/jpeg;base64,${data.image_base64}`);

      // Process results
      if (data.detections && data.detections.length > 0) {
        const top = data.detections[0];
        
        setFinalResult({
          label: top.disease || top.label,
          confidence: top.confidence || Math.round(top.confidence * 100),
          description: `Detected ${top.disease || 'disease'} with ${top.confidence}% confidence. Please consult agricultural experts for treatment recommendations.`
        });
      } else {
        setFinalResult({
          label: "Healthy Plant",
          confidence: 100,
          description: "No diseases detected! Your crop appears to be healthy. Continue regular monitoring and maintenance."
        });
      }

      setShowResult(true);

    } catch (err: any) {
      console.error("Analysis error:", err);
      setError(err.message || "Disease detection failed. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const removeImage = () => {
    clearAllStates();
  };

  /* ---------------- UI ---------------- */

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-950 via-green-900 to-green-950">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 py-6 md:py-8">
        <div className="grid lg:grid-cols-2 gap-6 md:gap-8">

          {/* LEFT: Upload & Results Section */}
          <div className="space-y-4 md:space-y-6">
            <div className="bg-white/5 rounded-2xl md:rounded-3xl p-4 md:p-8 border border-green-500/20">

              {!uploadedImage ? (
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  className={`relative border-4 border-dashed rounded-2xl md:rounded-3xl p-8 md:p-12 text-center cursor-pointer transition-all duration-300 ${
                    isDragging
                      ? 'border-green-500 bg-green-500/10 scale-105'
                      : 'border-green-500/30 hover:border-green-500/50'
                  }`}
                >
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileSelect}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                  <Upload className="mx-auto w-12 h-12 md:w-16 md:h-16 text-green-400" />
                  <p className="text-white mt-4 text-lg md:text-xl font-semibold">
                    {isDragging ? 'Drop your image here' : 'Upload Crop Image'}
                  </p>
                  <p className="text-green-300 mt-2 text-sm md:text-base">
                    Drag & drop or click to select
                  </p>
                  <p className="text-green-400/60 mt-2 text-xs md:text-sm">
                    Supports: JPG, PNG, JPEG
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="relative group">
                    <div className="relative overflow-hidden rounded-xl md:rounded-2xl border-2 border-green-500/30">
                      <img
                        src={annotatedImage || uploadedImage}
                        alt="Crop analysis"
                        className="w-full h-64 md:h-96 object-contain bg-black/30"
                      />
                      
                      <button
                        onClick={removeImage}
                        className="absolute top-2 right-2 md:top-4 md:right-4 bg-red-600 hover:bg-red-700 p-2 md:p-3 rounded-full text-white transition-all shadow-lg"
                        title="Remove image"
                      >
                        <X className="w-4 h-4 md:w-5 md:h-5" />
                      </button>

                      {annotatedImage && (
                        <div className="absolute top-2 left-2 md:top-4 md:left-4 bg-green-600 px-3 py-1 md:px-4 md:py-2 rounded-full text-white text-xs md:text-sm font-semibold shadow-lg flex items-center gap-2">
                          <CheckCircle className="w-3 h-3 md:w-4 md:h-4" />
                          Analyzed
                        </div>
                      )}
                    </div>

                    {!isAnalyzing && !showResult && (
                      <button
                        onClick={analyzeImage}
                        className="w-full mt-4 px-6 py-3 md:px-8 md:py-4 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white rounded-xl md:rounded-full font-semibold text-base md:text-lg shadow-lg transition-all flex items-center justify-center gap-2"
                      >
                        <Camera className="w-5 h-5" />
                        Analyze for Diseases
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* Loader with Animation */}
              {isAnalyzing && (
                <div className="mt-6 md:mt-8 text-center">
                  <div className="relative inline-block mb-4">
                    <div className="animate-spin rounded-full h-16 w-16 md:h-20 md:w-20 border-4 border-green-500 border-t-transparent"></div>
                    <div className="absolute inset-0 animate-ping rounded-full h-16 w-16 md:h-20 md:w-20 border-4 border-green-400 opacity-20"></div>
                  </div>
                  <p className="text-green-300 text-lg md:text-2xl font-medium animate-pulse">
                    {loaderMessages[loaderMessage]}
                  </p>
                  <div className="mt-4 flex justify-center gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                </div>
              )}

              {/* Error Message */}
              {error && (
                <div className="mt-6 p-4 bg-red-600/20 rounded-xl border border-red-500/30 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-lg font-bold text-red-300">Analysis Failed</h3>
                    <p className="text-red-200 text-sm mt-1">{error}</p>
                  </div>
                </div>
              )}

              {/* Results */}
              {showResult && finalResult && (
                <div className="mt-6 space-y-4">
                  <div className={`p-4 md:p-6 rounded-xl border ${
                    finalResult.label === "Healthy Plant"
                      ? 'bg-gradient-to-r from-green-600/20 to-emerald-600/20 border-green-500/30'
                      : 'bg-gradient-to-r from-red-600/20 to-orange-600/20 border-red-500/30'
                  }`}>
                    <div className="flex items-start gap-3 mb-3">
                      {finalResult.label === "Healthy Plant" ? (
                        <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0" />
                      ) : (
                        <AlertTriangle className="w-6 h-6 text-red-400 flex-shrink-0" />
                      )}
                      <div>
                        <h3 className="text-xl md:text-2xl font-bold text-white">
                          {finalResult.label}
                        </h3>
                        <p className={`mt-1 text-sm md:text-base ${
                          finalResult.label === "Healthy Plant" ? 'text-green-200' : 'text-red-200'
                        }`}>
                          Confidence: {finalResult.confidence}%
                        </p>
                        <p className="text-sm md:text-base text-white/80 mt-2">
                          {finalResult.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  {finalResult.label !== "Healthy Plant" && (
                    <div className="p-4 md:p-6 bg-blue-600/10 rounded-xl border border-blue-500/30">
                      <div className="flex items-start gap-3">
                        <Info className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                        <div className="text-sm md:text-base text-blue-200">
                          <p className="font-semibold mb-2">What to do next:</p>
                          <ul className="space-y-1 list-disc list-inside">
                            <li>Review the highlighted areas carefully</li>
                            <li>Consult with agricultural experts for treatment</li>
                            <li>Take preventive measures immediately</li>
                            <li>Monitor your crops regularly</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* RIGHT: Information Section */}
          <div className="space-y-4 md:space-y-6">
            
            {/* Disease Info Cards */}
            <div className="bg-white/5 rounded-2xl md:rounded-3xl p-4 md:p-6 border border-green-500/20">
              <h2 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <Bug className="w-6 h-6 text-green-400" />
                Common Crop Diseases
              </h2>
              <div className="space-y-3">
                {diseaseInfo.items.map((disease, idx) => {
                  const isExpanded = selectedDisease === idx;
                  return (
                    <div
                      key={idx}
                      className="bg-white/5 rounded-xl border border-green-500/20 hover:border-green-500/40 transition-all overflow-hidden"
                    >
                      <button
                        onClick={() => setSelectedDisease(isExpanded ? null : idx)}
                        className="w-full p-3 md:p-4 text-left"
                      >
                        <div className="flex items-start gap-3">
                          <div className="bg-green-600/20 p-2 rounded-lg flex-shrink-0">
                            <disease.icon className="w-5 h-5 text-green-400" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <h3 className="font-semibold text-white text-sm md:text-base">{disease.name}</h3>
                              <ChevronDown className={`w-4 h-4 text-green-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                            </div>
                            <p className="text-green-300 text-xs md:text-sm mt-1">{disease.desc}</p>
                          </div>
                        </div>
                      </button>
                      {isExpanded && (
                        <div className="px-4 pb-4 pt-2 border-t border-green-500/10 animate-slideDown">
                          <div className="space-y-2 text-xs md:text-sm text-green-200">
                            <p><strong className="text-green-300">Symptoms:</strong> {disease.symptoms}</p>
                            <p><strong className="text-green-300">Treatment:</strong> {disease.treatment}</p>
                            <p><strong className="text-green-300">Prevention:</strong> {disease.prevention}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Tips Section */}
            <div className="bg-white/5 rounded-2xl md:rounded-3xl p-4 md:p-6 border border-green-500/20">
              <h2 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <Info className="w-6 h-6 text-blue-400" />
                Tips for Best Results
              </h2>
              <div className="space-y-2">
                {diseaseInfo.tips.map((tip, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-green-200">
                    <div className="w-1.5 h-1.5 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-sm md:text-base">{tip}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats/Features */}
            <div className="grid grid-cols-2 gap-3 md:gap-4">
              <div className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 rounded-xl md:rounded-2xl p-3 md:p-4 border border-green-500/30">
                <Shield className="w-6 h-6 md:w-8 md:h-8 text-green-400 mb-2" />
                <p className="text-xl md:text-2xl font-bold text-white">99%</p>
                <p className="text-green-300 text-xs md:text-sm">Accuracy</p>
              </div>
              <div className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 rounded-xl md:rounded-2xl p-3 md:p-4 border border-blue-500/30">
                <TrendingUp className="w-6 h-6 md:w-8 md:h-8 text-blue-400 mb-2" />
                <p className="text-xl md:text-2xl font-bold text-white">Fast</p>
                <p className="text-blue-300 text-xs md:text-sm">AI Analysis</p>
              </div>
            </div>

          </div>
        </div>
      </main>

      <style jsx>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            max-height: 0;
          }
          to {
            opacity: 1;
            max-height: 500px;
          }
        }

        .animate-slideDown {
          animation: slideDown 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}