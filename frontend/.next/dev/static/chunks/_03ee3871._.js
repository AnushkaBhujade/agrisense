(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/app/disease/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>DiseaseDetectionPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$upload$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Upload$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/upload.js [app-client] (ecmascript) <export default as Upload>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$camera$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Camera$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/camera.js [app-client] (ecmascript) <export default as Camera>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
function DiseaseDetectionPage() {
    _s();
    const [uploadedImage, setUploadedImage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [annotatedImage, setAnnotatedImage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [uploadedFile, setUploadedFile] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isDragging, setIsDragging] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isAnalyzing, setIsAnalyzing] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showResult, setShowResult] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [loaderMessage, setLoaderMessage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [selectedDisease, setSelectedDisease] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const loaderMessages = [
        "🔬 Examining those suspicious spots...",
        "🌿 Consulting our plant doctor AI...",
        "🤖 Running 47 different disease algorithms...",
        "🧪 Testing for fungal conspiracies...",
        "📊 Crunching pixels like a salad...",
        "🎯 Zeroing in on the culprit...",
        "🔍 Looking for tiny troublemakers...",
        "🌱 Almost there! Plants can't hide from us...",
        "💚 Your crop's health report is loading...",
        "✨ Finalizing the diagnosis..."
    ];
    /* ---------------- LOADER ROTATION ---------------- */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DiseaseDetectionPage.useEffect": ()=>{
            let interval;
            if (isAnalyzing) {
                interval = setInterval({
                    "DiseaseDetectionPage.useEffect": ()=>{
                        setLoaderMessage({
                            "DiseaseDetectionPage.useEffect": (prev)=>(prev + 1) % loaderMessages.length
                        }["DiseaseDetectionPage.useEffect"]);
                    }
                }["DiseaseDetectionPage.useEffect"], 2000);
            }
            return ({
                "DiseaseDetectionPage.useEffect": ()=>interval && clearInterval(interval)
            })["DiseaseDetectionPage.useEffect"];
        }
    }["DiseaseDetectionPage.useEffect"], [
        isAnalyzing
    ]);
    /* ---------------- FILE HANDLING ---------------- */ const handleImageUpload = (file)=>{
        setUploadedFile(file);
        setShowResult(false);
        setAnnotatedImage(null);
        const reader = new FileReader();
        reader.onload = (e)=>{
            setUploadedImage(e.target?.result);
        };
        reader.readAsDataURL(file);
    };
    const handleFileSelect = (e)=>{
        if (e.target.files?.[0]) handleImageUpload(e.target.files[0]);
    };
    const handleDragOver = (e)=>{
        e.preventDefault();
        setIsDragging(true);
    };
    const handleDragLeave = ()=>setIsDragging(false);
    const handleDrop = (e)=>{
        e.preventDefault();
        setIsDragging(false);
        if (e.dataTransfer.files[0]) {
            handleImageUpload(e.dataTransfer.files[0]);
        }
    };
    /* ---------------- BACKEND CALL ---------------- */ const analyzeImage = async ()=>{
        if (!uploadedFile) return;
        setIsAnalyzing(true);
        setShowResult(false);
        setLoaderMessage(0);
        try {
            const formData = new FormData();
            formData.append("file", uploadedFile);
            const res = await fetch("http://localhost:8000/disease", {
                method: "POST",
                body: formData
            });
            if (!res.ok) throw new Error("Backend error");
            const data = await res.json();
            setAnnotatedImage(`data:image/jpeg;base64,${data.image_base64}`);
            setShowResult(true);
        } catch (err) {
            console.error(err);
            alert("Disease detection failed");
        } finally{
            setIsAnalyzing(false);
        }
    };
    const removeImage = ()=>{
        setUploadedImage(null);
        setAnnotatedImage(null);
        setUploadedFile(null);
        setIsAnalyzing(false);
        setShowResult(false);
    };
    /* ---------------- UI ---------------- */ return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-gradient-to-br from-green-950 via-green-900 to-green-950",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
            className: "relative max-w-7xl mx-auto px-4 py-8",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid lg:grid-cols-2 gap-8",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-6",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "bg-white/5 rounded-3xl p-8 border border-green-500/20",
                            children: [
                                !uploadedImage ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    onDragOver: handleDragOver,
                                    onDragLeave: handleDragLeave,
                                    onDrop: handleDrop,
                                    className: `relative border-4 border-dashed rounded-3xl p-12 text-center cursor-pointer ${isDragging ? 'border-green-500 bg-green-500/10' : 'border-green-500/30'}`,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            type: "file",
                                            accept: "image/*",
                                            onChange: handleFileSelect,
                                            className: "absolute inset-0 opacity-0 cursor-pointer"
                                        }, void 0, false, {
                                            fileName: "[project]/app/disease/page.tsx",
                                            lineNumber: 142,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$upload$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Upload$3e$__["Upload"], {
                                            className: "mx-auto w-16 h-16 text-green-400"
                                        }, void 0, false, {
                                            fileName: "[project]/app/disease/page.tsx",
                                            lineNumber: 148,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-white mt-4 text-xl",
                                            children: "Drop or select image"
                                        }, void 0, false, {
                                            fileName: "[project]/app/disease/page.tsx",
                                            lineNumber: 149,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/disease/page.tsx",
                                    lineNumber: 132,
                                    columnNumber: 17
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "relative group",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                            src: annotatedImage || uploadedImage,
                                            className: "w-full h-96 object-cover rounded-2xl border-2 border-green-500/30"
                                        }, void 0, false, {
                                            fileName: "[project]/app/disease/page.tsx",
                                            lineNumber: 153,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: removeImage,
                                            className: "absolute top-4 right-4 bg-red-600 p-3 rounded-full text-white",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {}, void 0, false, {
                                                fileName: "[project]/app/disease/page.tsx",
                                                lineNumber: 162,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/app/disease/page.tsx",
                                            lineNumber: 158,
                                            columnNumber: 19
                                        }, this),
                                        !isAnalyzing && !showResult && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: analyzeImage,
                                            className: "absolute bottom-4 left-1/2 -translate-x-1/2 px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-full",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$camera$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Camera$3e$__["Camera"], {
                                                    className: "inline mr-2"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/disease/page.tsx",
                                                    lineNumber: 170,
                                                    columnNumber: 23
                                                }, this),
                                                "Analyze Image"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/disease/page.tsx",
                                            lineNumber: 166,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/disease/page.tsx",
                                    lineNumber: 152,
                                    columnNumber: 17
                                }, this),
                                isAnalyzing && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-8 text-center text-green-300 text-2xl",
                                    children: loaderMessages[loaderMessage]
                                }, void 0, false, {
                                    fileName: "[project]/app/disease/page.tsx",
                                    lineNumber: 179,
                                    columnNumber: 17
                                }, this),
                                showResult && !isAnalyzing && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-8 p-6 bg-red-600/20 rounded-xl border border-red-500/30",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "text-2xl font-bold text-white",
                                            children: "Disease Detected"
                                        }, void 0, false, {
                                            fileName: "[project]/app/disease/page.tsx",
                                            lineNumber: 187,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-green-200",
                                            children: "Annotated image shown above"
                                        }, void 0, false, {
                                            fileName: "[project]/app/disease/page.tsx",
                                            lineNumber: 188,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/disease/page.tsx",
                                    lineNumber: 186,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/disease/page.tsx",
                            lineNumber: 129,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/disease/page.tsx",
                        lineNumber: 128,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-green-200"
                    }, void 0, false, {
                        fileName: "[project]/app/disease/page.tsx",
                        lineNumber: 198,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/disease/page.tsx",
                lineNumber: 125,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/app/disease/page.tsx",
            lineNumber: 123,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/app/disease/page.tsx",
        lineNumber: 121,
        columnNumber: 5
    }, this);
} // 'use client';
 // import React, { useState, useEffect } from 'react';
 // import { Upload, Camera, X, CheckCircle, AlertTriangle, Info, Leaf, Bug, Droplets, Sun, Wind, TrendingUp, Shield } from 'lucide-react';
 // export default function DiseaseDetectionPage() {
 //   const [uploadedImage, setUploadedImage] = useState<string | null>(null);
 //   const [isDragging, setIsDragging] = useState(false);
 //   const [isAnalyzing, setIsAnalyzing] = useState(false);
 //   const [showResult, setShowResult] = useState(false);
 //   const [loaderMessage, setLoaderMessage] = useState(0);
 //   const [selectedDisease, setSelectedDisease] = useState<number | null>(null);
 //   const loaderMessages = [
 //     "🔬 Examining those suspicious spots...",
 //     "🌿 Consulting our plant doctor AI...",
 //     "🤖 Running 47 different disease algorithms...",
 //     "🧪 Testing for fungal conspiracies...",
 //     "📊 Crunching pixels like a salad...",
 //     "🎯 Zeroing in on the culprit...",
 //     "🔍 Looking for tiny troublemakers...",
 //     "🌱 Almost there! Plants can't hide from us...",
 //     "💚 Your crop's health report is loading...",
 //     "✨ Finalizing the diagnosis..."
 //   ];
 //   const diseaseInfo = [
 //     {
 //       name: "Tomato Late Blight",
 //       severity: "High",
 //       icon: Bug,
 //       color: "red",
 //       description: "A devastating disease caused by Phytophthora infestans that can destroy entire tomato crops within days.",
 //       symptoms: ["Dark brown spots on leaves", "White fungal growth on undersides", "Rotting fruits", "Rapid leaf death"],
 //       causes: ["High humidity", "Cool temperatures (15-20°C)", "Poor air circulation", "Infected plant debris"],
 //       treatment: ["Remove infected plants immediately", "Apply copper-based fungicides", "Improve air circulation", "Use resistant varieties"],
 //       prevention: ["Plant resistant varieties", "Space plants properly", "Water in morning", "Remove plant debris"]
 //     },
 //     {
 //       name: "Wheat Rust",
 //       severity: "Medium",
 //       icon: Wind,
 //       color: "orange",
 //       description: "A fungal disease that appears as orange-brown pustules on wheat leaves and stems, reducing yield significantly.",
 //       symptoms: ["Orange-brown pustules on leaves", "Yellow halos around spots", "Premature leaf death", "Reduced grain quality"],
 //       causes: ["Wind-borne spores", "Moderate temperatures", "High humidity", "Dense planting"],
 //       treatment: ["Apply fungicides early", "Remove volunteer wheat", "Use resistant varieties", "Monitor regularly"],
 //       prevention: ["Crop rotation", "Early planting", "Resistant cultivars", "Remove crop residue"]
 //     },
 //     {
 //       name: "Rice Blast",
 //       severity: "High",
 //       icon: Droplets,
 //       color: "purple",
 //       description: "One of the most destructive rice diseases worldwide, caused by Magnaporthe oryzae fungus.",
 //       symptoms: ["Diamond-shaped lesions", "Gray-white centers", "Brown margins", "Leaf and neck infection"],
 //       causes: ["High nitrogen fertilization", "Prolonged leaf wetness", "Dense planting", "Susceptible varieties"],
 //       treatment: ["Fungicide application", "Adjust nitrogen levels", "Drain fields periodically", "Remove infected plants"],
 //       prevention: ["Use resistant varieties", "Balanced fertilization", "Proper water management", "Seed treatment"]
 //     },
 //     {
 //       name: "Corn Leaf Blight",
 //       severity: "Medium",
 //       icon: Leaf,
 //       color: "yellow",
 //       description: "Fungal disease causing elongated lesions on corn leaves, reducing photosynthesis and yield.",
 //       symptoms: ["Long tan lesions on leaves", "Gray-green wavy margins", "Lower leaves affected first", "Reduced ear development"],
 //       causes: ["Warm humid weather", "Infected crop residue", "Overhead irrigation", "Susceptible hybrids"],
 //       treatment: ["Apply foliar fungicides", "Remove infected debris", "Improve drainage", "Use resistant hybrids"],
 //       prevention: ["Crop rotation (2-3 years)", "Till crop residue", "Plant resistant hybrids", "Avoid overhead irrigation"]
 //     },
 //     {
 //       name: "Potato Early Blight",
 //       severity: "Low",
 //       icon: Sun,
 //       color: "green",
 //       description: "A common fungal disease affecting potatoes, characterized by concentric ring patterns on leaves.",
 //       symptoms: ["Target-like spots on leaves", "Yellow halos", "Stem lesions", "Tuber infections"],
 //       causes: ["Stressed plants", "Poor nutrition", "Water stress", "Warm temperatures"],
 //       treatment: ["Regular fungicide sprays", "Remove infected foliage", "Ensure adequate nutrition", "Proper irrigation"],
 //       prevention: ["Crop rotation", "Adequate fertilization", "Resistant varieties", "Proper spacing"]
 //     },
 //     {
 //       name: "Powdery Mildew",
 //       severity: "Low",
 //       icon: Shield,
 //       color: "blue",
 //       description: "A widespread fungal disease creating white powdery coating on leaves of many crops.",
 //       symptoms: ["White powdery coating", "Distorted leaves", "Stunted growth", "Reduced yield"],
 //       causes: ["Moderate temperatures", "High humidity", "Poor air flow", "Shaded conditions"],
 //       treatment: ["Sulfur or neem oil sprays", "Improve air circulation", "Remove infected parts", "Bicarbonate solutions"],
 //       prevention: ["Resistant varieties", "Proper spacing", "Avoid overhead watering", "Prune for airflow"]
 //     }
 //   ];
 //   useEffect(() => {
 //     let interval: NodeJS.Timeout;
 //     if (isAnalyzing) {
 //       interval = setInterval(() => {
 //         setLoaderMessage((prev) => (prev + 1) % loaderMessages.length);
 //       }, 2000);
 //     }
 //     return () => clearInterval(interval);
 //   }, [isAnalyzing]);
 //   const handleDragOver = (e: React.DragEvent) => {
 //     e.preventDefault();
 //     setIsDragging(true);
 //   };
 //   const handleDragLeave = () => {
 //     setIsDragging(false);
 //   };
 //   const handleDrop = (e: React.DragEvent) => {
 //     e.preventDefault();
 //     setIsDragging(false);
 //     const file = e.dataTransfer.files[0];
 //     if (file && file.type.startsWith('image/')) {
 //       handleImageUpload(file);
 //     }
 //   };
 //   const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
 //     const file = e.target.files?.[0];
 //     if (file) {
 //       handleImageUpload(file);
 //     }
 //   };
 //   const handleImageUpload = (file: File) => {
 //     const reader = new FileReader();
 //     reader.onload = (e) => {
 //       setUploadedImage(e.target?.result as string);
 //       analyzeImage();
 //     };
 //     reader.readAsDataURL(file);
 //   };
 //   const analyzeImage = () => {
 //     setIsAnalyzing(true);
 //     setShowResult(false);
 //     setLoaderMessage(0);
 //     setTimeout(() => {
 //       setIsAnalyzing(false);
 //       setShowResult(true);
 //     }, 5000);
 //   };
 //   const removeImage = () => {
 //     setUploadedImage(null);
 //     setShowResult(false);
 //     setIsAnalyzing(false);
 //   };
 //   const getSeverityColor = (severity: string) => {
 //     switch (severity) {
 //       case 'High': return 'text-red-400 bg-red-500/20';
 //       case 'Medium': return 'text-yellow-400 bg-yellow-500/20';
 //       case 'Low': return 'text-green-400 bg-green-500/20';
 //       default: return 'text-gray-400 bg-gray-500/20';
 //     }
 //   };
 //   const getColorClasses = (color: string) => {
 //     const colors: { [key: string]: string } = {
 //       red: 'from-red-600 to-red-700',
 //       orange: 'from-orange-600 to-orange-700',
 //       purple: 'from-purple-600 to-purple-700',
 //       yellow: 'from-yellow-600 to-yellow-700',
 //       green: 'from-green-600 to-green-700',
 //       blue: 'from-blue-600 to-blue-700'
 //     };
 //     return colors[color] || 'from-gray-600 to-gray-700';
 //   };
 //   return (
 //     <div className="min-h-screen bg-gradient-to-br from-green-950 via-green-900 to-green-950">
 //       {/* Animated Background */}
 //       <div className="absolute inset-0 overflow-hidden pointer-events-none">
 //         <div className="absolute top-20 left-10 w-72 h-72 bg-green-500/5 rounded-full blur-3xl animate-pulse"></div>
 //         <div className="absolute bottom-20 right-10 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }}></div>
 //       </div>
 //       {/* Header */}
 //       <header className="sticky top-0 z-50 bg-green-950/80 backdrop-blur-lg border-b border-green-500/20">
 //         <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
 //           <div className="flex items-center gap-3">
 //             <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
 //               <svg className="w-6 h-6 text-white" viewBox="0 0 100 100" fill="none">
 //                 <path d="M50 80 Q50 60 35 50 Q20 40 25 25" stroke="currentColor" strokeWidth="4" />
 //                 <path d="M50 80 Q50 60 65 50 Q80 40 75 25" stroke="currentColor" strokeWidth="4" />
 //                 <circle cx="50" cy="82" r="8" fill="currentColor" />
 //               </svg>
 //             </div>
 //             <h1 className="text-2xl font-bold text-white">AgriSense</h1>
 //           </div>
 //         </div>
 //       </header>
 //       {/* Main Content */}
 //       <main className="relative max-w-7xl mx-auto px-4 py-8">
 //         {/* Page Title */}
 //         <div className="text-center mb-12 animate-fadeIn">
 //           <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full mb-6 shadow-2xl animate-bounce-slow">
 //             <Camera className="w-10 h-10 text-white" />
 //           </div>
 //           <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">AI Disease Detection</h2>
 //           <p className="text-green-300 text-xl max-w-2xl mx-auto">
 //             Upload a photo of your crop and let our AI identify diseases instantly with 94% accuracy
 //           </p>
 //         </div>
 //         <div className="grid lg:grid-cols-2 gap-8">
 //           {/* Upload Section */}
 //           <div className="space-y-6">
 //             <div className="bg-white/5 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-green-500/20">
 //               <h3 className="text-2xl font-semibold text-white mb-6 flex items-center gap-3">
 //                 <Upload className="w-7 h-7 text-green-400" />
 //                 Upload Crop Image
 //               </h3>
 //               {!uploadedImage ? (
 //                 <div
 //                   onDragOver={handleDragOver}
 //                   onDragLeave={handleDragLeave}
 //                   onDrop={handleDrop}
 //                   className={`relative border-4 border-dashed rounded-3xl p-12 text-center transition-all duration-300 cursor-pointer group ${
 //                     isDragging
 //                       ? 'border-green-500 bg-green-500/10 scale-105'
 //                       : 'border-green-500/30 hover:border-green-500/60 hover:bg-green-500/5'
 //                   }`}
 //                 >
 //                   <input
 //                     type="file"
 //                     accept="image/*"
 //                     onChange={handleFileSelect}
 //                     className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
 //                   />
 //                   <div className="space-y-4">
 //                     <div className="mx-auto w-24 h-24 bg-gradient-to-br from-green-600 to-emerald-600 rounded-full flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
 //                       <Upload className="w-12 h-12 text-white animate-bounce" />
 //                     </div>
 //                     <div>
 //                       <p className="text-2xl font-bold text-white mb-2">
 //                         Drop your image here
 //                       </p>
 //                       <p className="text-green-300 mb-4">or click to browse</p>
 //                       <div className="inline-flex items-center gap-2 text-sm text-green-400/70">
 //                         <Camera className="w-4 h-4" />
 //                         <span>Supports: JPG, PNG, WEBP (Max 10MB)</span>
 //                       </div>
 //                     </div>
 //                   </div>
 //                 </div>
 //               ) : (
 //                 <div className="relative group">
 //                   <img
 //                     src={uploadedImage}
 //                     alt="Uploaded crop"
 //                     className="w-full h-96 object-cover rounded-2xl shadow-lg border-2 border-green-500/30"
 //                   />
 //                   <button
 //                     onClick={removeImage}
 //                     className="absolute top-4 right-4 p-3 bg-red-600 hover:bg-red-700 text-white rounded-full shadow-lg transform hover:scale-110 transition-all duration-300"
 //                   >
 //                     <X className="w-6 h-6" />
 //                   </button>
 //                   {!isAnalyzing && !showResult && (
 //                     <button
 //                       onClick={analyzeImage}
 //                       className="absolute bottom-4 left-1/2 transform -translate-x-1/2 px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white font-bold rounded-full shadow-2xl hover:scale-110 transition-all duration-300 flex items-center gap-3"
 //                     >
 //                       <Camera className="w-6 h-6" />
 //                       Analyze Image
 //                     </button>
 //                   )}
 //                 </div>
 //               )}
 //               {/* Loader */}
 //               {isAnalyzing && (
 //                 <div className="mt-8 p-8 bg-gradient-to-r from-green-600/20 to-emerald-600/20 rounded-2xl border-2 border-green-500/30">
 //                   <div className="flex flex-col items-center gap-6">
 //                     <div className="relative">
 //                       <div className="w-24 h-24 border-8 border-green-500/30 border-t-green-400 rounded-full animate-spin"></div>
 //                       <div className="absolute inset-0 flex items-center justify-center">
 //                         <Bug className="w-10 h-10 text-green-400 animate-bounce" />
 //                       </div>
 //                     </div>
 //                     <div className="text-center">
 //                       <p className="text-2xl font-bold text-green-200 mb-2 animate-fadeIn">
 //                         {loaderMessages[loaderMessage]}
 //                       </p>
 //                       <div className="flex gap-2 justify-center mt-4">
 //                         {[0, 1, 2].map((i) => (
 //                           <div
 //                             key={i}
 //                             className="w-3 h-3 bg-green-400 rounded-full animate-bounce"
 //                             style={{ animationDelay: `${i * 0.15}s` }}
 //                           ></div>
 //                         ))}
 //                       </div>
 //                     </div>
 //                   </div>
 //                 </div>
 //               )}
 //               {/* Detection Result */}
 //               {showResult && !isAnalyzing && (
 //                 <div className="mt-8 p-8 bg-gradient-to-br from-red-600/20 to-orange-600/20 rounded-2xl border-2 border-red-500/30 animate-slideIn">
 //                   <div className="flex items-start gap-4 mb-6">
 //                     <div className="p-4 bg-red-600 rounded-2xl">
 //                       <AlertTriangle className="w-8 h-8 text-white" />
 //                     </div>
 //                     <div className="flex-1">
 //                       <h4 className="text-2xl font-bold text-red-200 mb-2">Disease Detected!</h4>
 //                       <p className="text-3xl font-extrabold text-white mb-2">Tomato Late Blight</p>
 //                       <span className="inline-block px-4 py-2 bg-red-500/30 text-red-200 rounded-full font-semibold text-sm border border-red-500/50">
 //                         Confidence: 94.7%
 //                       </span>
 //                     </div>
 //                   </div>
 //                   <div className="space-y-3">
 //                     <div className="flex items-center gap-3 p-4 bg-green-950/50 rounded-xl border border-green-500/20">
 //                       <CheckCircle className="w-6 h-6 text-green-400" />
 //                       <span className="text-green-200 font-medium">Immediate action required</span>
 //                     </div>
 //                     <div className="flex items-center gap-3 p-4 bg-green-950/50 rounded-xl border border-green-500/20">
 //                       <Info className="w-6 h-6 text-blue-400" />
 //                       <span className="text-green-200 font-medium">Scroll down for detailed treatment plan</span>
 //                     </div>
 //                   </div>
 //                 </div>
 //               )}
 //             </div>
 //             {/* Quick Tips */}
 //             <div className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 rounded-3xl shadow-2xl p-8 border border-blue-500/30">
 //               <h4 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
 //                 <Camera className="w-7 h-7 text-blue-300" />
 //                 Tips for Best Results
 //               </h4>
 //               <ul className="space-y-3">
 //                 {[
 //                   "Take photos in good natural lighting",
 //                   "Focus on the affected area of the plant",
 //                   "Include the entire leaf if possible",
 //                   "Capture multiple angles for accuracy",
 //                   "Avoid shadows and blurry images"
 //                 ].map((tip, idx) => (
 //                   <li key={idx} className="flex items-start gap-3 text-blue-100">
 //                     <CheckCircle className="w-5 h-5 mt-0.5 flex-shrink-0 text-blue-300" />
 //                     <span>{tip}</span>
 //                   </li>
 //                 ))}
 //               </ul>
 //             </div>
 //           </div>
 //           {/* Disease Information Section */}
 //           <div className="space-y-6">
 //             <div className="bg-white/5 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-green-500/20">
 //               <h3 className="text-2xl font-semibold text-white mb-6 flex items-center gap-3">
 //                 <Bug className="w-7 h-7 text-red-400" />
 //                 Common Crop Diseases
 //               </h3>
 //               <div className="space-y-4 max-h-[800px] overflow-y-auto pr-2 custom-scrollbar">
 //                 {diseaseInfo.map((disease, idx) => (
 //                   <div
 //                     key={idx}
 //                     className="border-2 border-green-500/20 rounded-2xl overflow-hidden hover:border-green-500/40 transition-all duration-300 hover:shadow-lg bg-green-950/30 cursor-pointer"
 //                     onClick={() => setSelectedDisease(selectedDisease === idx ? null : idx)}
 //                   >
 //                     <div className="p-6 hover:bg-green-500/5 transition-all duration-300">
 //                       <div className="flex items-center justify-between mb-3">
 //                         <div className="flex items-center gap-4">
 //                           <div className={`p-3 bg-gradient-to-br ${getColorClasses(disease.color)} rounded-xl shadow-lg transform hover:scale-110 transition-transform duration-300`}>
 //                             <disease.icon className="w-7 h-7 text-white" />
 //                           </div>
 //                           <div>
 //                             <h4 className="text-xl font-bold text-white">{disease.name}</h4>
 //                             <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold mt-1 border ${getSeverityColor(disease.severity)}`}>
 //                               {disease.severity} Severity
 //                             </span>
 //                           </div>
 //                         </div>
 //                         <Info className={`w-6 h-6 text-green-400 transition-transform duration-300 ${selectedDisease === idx ? 'rotate-180' : ''}`} />
 //                       </div>
 //                       <p className="text-green-200 leading-relaxed">{disease.description}</p>
 //                     </div>
 //                     {/* Expanded Details */}
 //                     <div className={`transition-all duration-500 overflow-hidden ${selectedDisease === idx ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'}`}>
 //                       <div className="p-6 bg-green-950/50 border-t-2 border-green-500/10 space-y-6">
 //                         {/* Symptoms */}
 //                         <div>
 //                           <h5 className="font-bold text-lg text-white mb-3 flex items-center gap-2">
 //                             <AlertTriangle className="w-5 h-5 text-orange-400" />
 //                             Symptoms
 //                           </h5>
 //                           <ul className="grid grid-cols-1 gap-2">
 //                             {disease.symptoms.map((symptom, i) => (
 //                               <li key={i} className="flex items-start gap-2 text-green-200">
 //                                 <span className="text-orange-400 mt-1">•</span>
 //                                 <span>{symptom}</span>
 //                               </li>
 //                             ))}
 //                           </ul>
 //                         </div>
 //                         {/* Causes */}
 //                         <div>
 //                           <h5 className="font-bold text-lg text-white mb-3 flex items-center gap-2">
 //                             <TrendingUp className="w-5 h-5 text-red-400" />
 //                             Causes
 //                           </h5>
 //                           <ul className="grid grid-cols-1 gap-2">
 //                             {disease.causes.map((cause, i) => (
 //                               <li key={i} className="flex items-start gap-2 text-green-200">
 //                                 <span className="text-red-400 mt-1">•</span>
 //                                 <span>{cause}</span>
 //                               </li>
 //                             ))}
 //                           </ul>
 //                         </div>
 //                         {/* Treatment */}
 //                         <div>
 //                           <h5 className="font-bold text-lg text-white mb-3 flex items-center gap-2">
 //                             <Shield className="w-5 h-5 text-blue-400" />
 //                             Treatment
 //                           </h5>
 //                           <ul className="grid grid-cols-1 gap-2">
 //                             {disease.treatment.map((treat, i) => (
 //                               <li key={i} className="flex items-start gap-2 text-green-200">
 //                                 <CheckCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
 //                                 <span>{treat}</span>
 //                               </li>
 //                             ))}
 //                           </ul>
 //                         </div>
 //                         {/* Prevention */}
 //                         <div>
 //                           <h5 className="font-bold text-lg text-white mb-3 flex items-center gap-2">
 //                             <Leaf className="w-5 h-5 text-green-400" />
 //                             Prevention
 //                           </h5>
 //                           <ul className="grid grid-cols-1 gap-2">
 //                             {disease.prevention.map((prev, i) => (
 //                               <li key={i} className="flex items-start gap-2 text-green-200">
 //                                 <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
 //                                 <span>{prev}</span>
 //                               </li>
 //                             ))}
 //                           </ul>
 //                         </div>
 //                       </div>
 //                     </div>
 //                   </div>
 //                 ))}
 //               </div>
 //             </div>
 //           </div>
 //         </div>
 //       </main>
 //       <style jsx>{`
 //         @keyframes fadeIn {
 //           from {
 //             opacity: 0;
 //             transform: translateY(-20px);
 //           }
 //           to {
 //             opacity: 1;
 //             transform: translateY(0);
 //           }
 //         }
 //         @keyframes slideIn {
 //           from {
 //             opacity: 0;
 //             transform: translateX(-20px);
 //           }
 //           to {
 //             opacity: 1;
 //             transform: translateX(0);
 //           }
 //         }
 //         @keyframes bounce-slow {
 //           0%, 100% {
 //             transform: translateY(0);
 //           }
 //           50% {
 //             transform: translateY(-10px);
 //           }
 //         }
 //         .animate-fadeIn {
 //           animation: fadeIn 0.6s ease-out;
 //         }
 //         .animate-slideIn {
 //           animation: slideIn 0.5s ease-out;
 //         }
 //         .animate-bounce-slow {
 //           animation: bounce-slow 2s ease-in-out infinite;
 //         }
 //         .custom-scrollbar::-webkit-scrollbar {
 //           width: 8px;
 //         }
 //         .custom-scrollbar::-webkit-scrollbar-track {
 //           background: rgba(16, 185, 129, 0.1);
 //           border-radius: 10px;
 //         }
 //         .custom-scrollbar::-webkit-scrollbar-thumb {
 //           background: rgba(16, 185, 129, 0.3);
 //           border-radius: 10px;
 //         }
 //         .custom-scrollbar::-webkit-scrollbar-thumb:hover {
 //           background: rgba(16, 185, 129, 0.5);
 //         }
 //       `}</style>
 //     </div>
 //   );
 // }
_s(DiseaseDetectionPage, "cukilww/N67vNZhyAi1xAHuObEI=");
_c = DiseaseDetectionPage;
var _c;
__turbopack_context__.k.register(_c, "DiseaseDetectionPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

/**
 * @license React
 * react-jsx-dev-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
"use strict";
"production" !== ("TURBOPACK compile-time value", "development") && function() {
    function getComponentNameFromType(type) {
        if (null == type) return null;
        if ("function" === typeof type) return type.$$typeof === REACT_CLIENT_REFERENCE ? null : type.displayName || type.name || null;
        if ("string" === typeof type) return type;
        switch(type){
            case REACT_FRAGMENT_TYPE:
                return "Fragment";
            case REACT_PROFILER_TYPE:
                return "Profiler";
            case REACT_STRICT_MODE_TYPE:
                return "StrictMode";
            case REACT_SUSPENSE_TYPE:
                return "Suspense";
            case REACT_SUSPENSE_LIST_TYPE:
                return "SuspenseList";
            case REACT_ACTIVITY_TYPE:
                return "Activity";
            case REACT_VIEW_TRANSITION_TYPE:
                return "ViewTransition";
        }
        if ("object" === typeof type) switch("number" === typeof type.tag && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), type.$$typeof){
            case REACT_PORTAL_TYPE:
                return "Portal";
            case REACT_CONTEXT_TYPE:
                return type.displayName || "Context";
            case REACT_CONSUMER_TYPE:
                return (type._context.displayName || "Context") + ".Consumer";
            case REACT_FORWARD_REF_TYPE:
                var innerType = type.render;
                type = type.displayName;
                type || (type = innerType.displayName || innerType.name || "", type = "" !== type ? "ForwardRef(" + type + ")" : "ForwardRef");
                return type;
            case REACT_MEMO_TYPE:
                return innerType = type.displayName || null, null !== innerType ? innerType : getComponentNameFromType(type.type) || "Memo";
            case REACT_LAZY_TYPE:
                innerType = type._payload;
                type = type._init;
                try {
                    return getComponentNameFromType(type(innerType));
                } catch (x) {}
        }
        return null;
    }
    function testStringCoercion(value) {
        return "" + value;
    }
    function checkKeyStringCoercion(value) {
        try {
            testStringCoercion(value);
            var JSCompiler_inline_result = !1;
        } catch (e) {
            JSCompiler_inline_result = !0;
        }
        if (JSCompiler_inline_result) {
            JSCompiler_inline_result = console;
            var JSCompiler_temp_const = JSCompiler_inline_result.error;
            var JSCompiler_inline_result$jscomp$0 = "function" === typeof Symbol && Symbol.toStringTag && value[Symbol.toStringTag] || value.constructor.name || "Object";
            JSCompiler_temp_const.call(JSCompiler_inline_result, "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", JSCompiler_inline_result$jscomp$0);
            return testStringCoercion(value);
        }
    }
    function getTaskName(type) {
        if (type === REACT_FRAGMENT_TYPE) return "<>";
        if ("object" === typeof type && null !== type && type.$$typeof === REACT_LAZY_TYPE) return "<...>";
        try {
            var name = getComponentNameFromType(type);
            return name ? "<" + name + ">" : "<...>";
        } catch (x) {
            return "<...>";
        }
    }
    function getOwner() {
        var dispatcher = ReactSharedInternals.A;
        return null === dispatcher ? null : dispatcher.getOwner();
    }
    function UnknownOwner() {
        return Error("react-stack-top-frame");
    }
    function hasValidKey(config) {
        if (hasOwnProperty.call(config, "key")) {
            var getter = Object.getOwnPropertyDescriptor(config, "key").get;
            if (getter && getter.isReactWarning) return !1;
        }
        return void 0 !== config.key;
    }
    function defineKeyPropWarningGetter(props, displayName) {
        function warnAboutAccessingKey() {
            specialPropKeyWarningShown || (specialPropKeyWarningShown = !0, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", displayName));
        }
        warnAboutAccessingKey.isReactWarning = !0;
        Object.defineProperty(props, "key", {
            get: warnAboutAccessingKey,
            configurable: !0
        });
    }
    function elementRefGetterWithDeprecationWarning() {
        var componentName = getComponentNameFromType(this.type);
        didWarnAboutElementRef[componentName] || (didWarnAboutElementRef[componentName] = !0, console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."));
        componentName = this.props.ref;
        return void 0 !== componentName ? componentName : null;
    }
    function ReactElement(type, key, props, owner, debugStack, debugTask) {
        var refProp = props.ref;
        type = {
            $$typeof: REACT_ELEMENT_TYPE,
            type: type,
            key: key,
            props: props,
            _owner: owner
        };
        null !== (void 0 !== refProp ? refProp : null) ? Object.defineProperty(type, "ref", {
            enumerable: !1,
            get: elementRefGetterWithDeprecationWarning
        }) : Object.defineProperty(type, "ref", {
            enumerable: !1,
            value: null
        });
        type._store = {};
        Object.defineProperty(type._store, "validated", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: 0
        });
        Object.defineProperty(type, "_debugInfo", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: null
        });
        Object.defineProperty(type, "_debugStack", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugStack
        });
        Object.defineProperty(type, "_debugTask", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugTask
        });
        Object.freeze && (Object.freeze(type.props), Object.freeze(type));
        return type;
    }
    function jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStack, debugTask) {
        var children = config.children;
        if (void 0 !== children) if (isStaticChildren) if (isArrayImpl(children)) {
            for(isStaticChildren = 0; isStaticChildren < children.length; isStaticChildren++)validateChildKeys(children[isStaticChildren]);
            Object.freeze && Object.freeze(children);
        } else console.error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
        else validateChildKeys(children);
        if (hasOwnProperty.call(config, "key")) {
            children = getComponentNameFromType(type);
            var keys = Object.keys(config).filter(function(k) {
                return "key" !== k;
            });
            isStaticChildren = 0 < keys.length ? "{key: someKey, " + keys.join(": ..., ") + ": ...}" : "{key: someKey}";
            didWarnAboutKeySpread[children + isStaticChildren] || (keys = 0 < keys.length ? "{" + keys.join(": ..., ") + ": ...}" : "{}", console.error('A props object containing a "key" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />', isStaticChildren, children, keys, children), didWarnAboutKeySpread[children + isStaticChildren] = !0);
        }
        children = null;
        void 0 !== maybeKey && (checkKeyStringCoercion(maybeKey), children = "" + maybeKey);
        hasValidKey(config) && (checkKeyStringCoercion(config.key), children = "" + config.key);
        if ("key" in config) {
            maybeKey = {};
            for(var propName in config)"key" !== propName && (maybeKey[propName] = config[propName]);
        } else maybeKey = config;
        children && defineKeyPropWarningGetter(maybeKey, "function" === typeof type ? type.displayName || type.name || "Unknown" : type);
        return ReactElement(type, children, maybeKey, getOwner(), debugStack, debugTask);
    }
    function validateChildKeys(node) {
        isValidElement(node) ? node._store && (node._store.validated = 1) : "object" === typeof node && null !== node && node.$$typeof === REACT_LAZY_TYPE && ("fulfilled" === node._payload.status ? isValidElement(node._payload.value) && node._payload.value._store && (node._payload.value._store.validated = 1) : node._store && (node._store.validated = 1));
    }
    function isValidElement(object) {
        return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
    }
    var React = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)"), REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = Symbol.for("react.suspense"), REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list"), REACT_MEMO_TYPE = Symbol.for("react.memo"), REACT_LAZY_TYPE = Symbol.for("react.lazy"), REACT_ACTIVITY_TYPE = Symbol.for("react.activity"), REACT_VIEW_TRANSITION_TYPE = Symbol.for("react.view_transition"), REACT_CLIENT_REFERENCE = Symbol.for("react.client.reference"), ReactSharedInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, hasOwnProperty = Object.prototype.hasOwnProperty, isArrayImpl = Array.isArray, createTask = console.createTask ? console.createTask : function() {
        return null;
    };
    React = {
        react_stack_bottom_frame: function(callStackForError) {
            return callStackForError();
        }
    };
    var specialPropKeyWarningShown;
    var didWarnAboutElementRef = {};
    var unknownOwnerDebugStack = React.react_stack_bottom_frame.bind(React, UnknownOwner)();
    var unknownOwnerDebugTask = createTask(getTaskName(UnknownOwner));
    var didWarnAboutKeySpread = {};
    exports.Fragment = REACT_FRAGMENT_TYPE;
    exports.jsxDEV = function(type, config, maybeKey, isStaticChildren) {
        var trackActualOwner = 1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++;
        if (trackActualOwner) {
            var previousStackTraceLimit = Error.stackTraceLimit;
            Error.stackTraceLimit = 10;
            var debugStackDEV = Error("react-stack-top-frame");
            Error.stackTraceLimit = previousStackTraceLimit;
        } else debugStackDEV = unknownOwnerDebugStack;
        return jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStackDEV, trackActualOwner ? createTask(getTaskName(type)) : unknownOwnerDebugTask);
    };
}();
}),
"[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
'use strict';
if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
else {
    module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)");
}
}),
"[project]/node_modules/lucide-react/dist/esm/shared/src/utils.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ __turbopack_context__.s([
    "mergeClasses",
    ()=>mergeClasses,
    "toKebabCase",
    ()=>toKebabCase
]);
const toKebabCase = (string)=>string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const mergeClasses = (...classes)=>classes.filter((className, index, array)=>{
        return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
    }).join(" ").trim();
;
 //# sourceMappingURL=utils.js.map
}),
"[project]/node_modules/lucide-react/dist/esm/defaultAttributes.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ __turbopack_context__.s([
    "default",
    ()=>defaultAttributes
]);
var defaultAttributes = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
};
;
 //# sourceMappingURL=defaultAttributes.js.map
}),
"[project]/node_modules/lucide-react/dist/esm/Icon.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ __turbopack_context__.s([
    "default",
    ()=>Icon
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$defaultAttributes$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/defaultAttributes.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$shared$2f$src$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/shared/src/utils.js [app-client] (ecmascript)");
;
;
;
const Icon = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(({ color = "currentColor", size = 24, strokeWidth = 2, absoluteStrokeWidth, className = "", children, iconNode, ...rest }, ref)=>{
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createElement"])("svg", {
        ref,
        ...__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$defaultAttributes$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        width: size,
        height: size,
        stroke: color,
        strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$shared$2f$src$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mergeClasses"])("lucide", className),
        ...rest
    }, [
        ...iconNode.map(([tag, attrs])=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createElement"])(tag, attrs)),
        ...Array.isArray(children) ? children : [
            children
        ]
    ]);
});
;
 //# sourceMappingURL=Icon.js.map
}),
"[project]/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ __turbopack_context__.s([
    "default",
    ()=>createLucideIcon
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$shared$2f$src$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/shared/src/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/Icon.js [app-client] (ecmascript)");
;
;
;
const createLucideIcon = (iconName, iconNode)=>{
    const Component = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(({ className, ...props }, ref)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createElement"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            ref,
            iconNode,
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$shared$2f$src$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mergeClasses"])(`lucide-${(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$shared$2f$src$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toKebabCase"])(iconName)}`, className),
            ...props
        }));
    Component.displayName = `${iconName}`;
    return Component;
};
;
 //# sourceMappingURL=createLucideIcon.js.map
}),
"[project]/node_modules/lucide-react/dist/esm/icons/upload.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ __turbopack_context__.s([
    "default",
    ()=>Upload
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-client] (ecmascript)");
;
const Upload = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("Upload", [
    [
        "path",
        {
            d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
            key: "ih7n3h"
        }
    ],
    [
        "polyline",
        {
            points: "17 8 12 3 7 8",
            key: "t8dd8p"
        }
    ],
    [
        "line",
        {
            x1: "12",
            x2: "12",
            y1: "3",
            y2: "15",
            key: "widbto"
        }
    ]
]);
;
 //# sourceMappingURL=upload.js.map
}),
"[project]/node_modules/lucide-react/dist/esm/icons/upload.js [app-client] (ecmascript) <export default as Upload>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Upload",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$upload$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$upload$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/upload.js [app-client] (ecmascript)");
}),
"[project]/node_modules/lucide-react/dist/esm/icons/camera.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ __turbopack_context__.s([
    "default",
    ()=>Camera
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-client] (ecmascript)");
;
const Camera = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("Camera", [
    [
        "path",
        {
            d: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",
            key: "1tc9qg"
        }
    ],
    [
        "circle",
        {
            cx: "12",
            cy: "13",
            r: "3",
            key: "1vg3eu"
        }
    ]
]);
;
 //# sourceMappingURL=camera.js.map
}),
"[project]/node_modules/lucide-react/dist/esm/icons/camera.js [app-client] (ecmascript) <export default as Camera>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Camera",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$camera$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$camera$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/camera.js [app-client] (ecmascript)");
}),
"[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ __turbopack_context__.s([
    "default",
    ()=>X
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-client] (ecmascript)");
;
const X = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("X", [
    [
        "path",
        {
            d: "M18 6 6 18",
            key: "1bl5f8"
        }
    ],
    [
        "path",
        {
            d: "m6 6 12 12",
            key: "d8bk6v"
        }
    ]
]);
;
 //# sourceMappingURL=x.js.map
}),
"[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "X",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript)");
}),
]);

//# sourceMappingURL=_03ee3871._.js.map