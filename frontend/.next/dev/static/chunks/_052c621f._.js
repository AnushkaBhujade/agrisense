(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/app/disease/diseaseInfo.json (json)", ((__turbopack_context__) => {

__turbopack_context__.v({"Tomato_Late_Blight":{"name":"Tomato Late Blight","shortDescription":"A serious fungal-like disease caused by Phytophthora infestans that spreads rapidly in cool, humid conditions and can destroy crops within days."},"Leaf_Blight":{"name":"Leaf Blight","shortDescription":"Leaf blight causes brown lesions on leaves, reducing photosynthesis and weakening plant health over time."},"Rust_Disease":{"name":"Rust Disease","shortDescription":"Rust disease appears as orange or brown pustules on leaves and spreads easily through wind-borne spores."},"Healthy":{"name":"Healthy Plant","shortDescription":"No visible disease detected. The plant appears healthy based on the analyzed image."}});}),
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
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-alert.js [app-client] (ecmascript) <export default as AlertCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$disease$2f$diseaseInfo$2e$json__$28$json$29$__ = __turbopack_context__.i("[project]/app/disease/diseaseInfo.json (json)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
function DiseaseDetectionPage() {
    _s();
    const [uploadedImage, setUploadedImage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [annotatedImage, setAnnotatedImage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [uploadedFile, setUploadedFile] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [finalResult, setFinalResult] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isDragging, setIsDragging] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isAnalyzing, setIsAnalyzing] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showResult, setShowResult] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [loaderMessage, setLoaderMessage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [selectedDisease, setSelectedDisease] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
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
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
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
    /* ---------------- Upload Logic ---------------- */ const handleImageUpload = (file)=>{
        setUploadedFile(file);
        setAnnotatedImage(null);
        setFinalResult(null);
        setShowResult(false);
        setError(null);
        const reader = new FileReader();
        reader.onload = (e)=>setUploadedImage(e.target?.result);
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
    /* ---------------- Backend Call ---------------- */ const analyzeImage = async ()=>{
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
            if (!res.ok) throw new Error("Disease analysis failed");
            const data = await res.json();
            // ⏱ Force minimum 4s loader (UX polish)
            await new Promise((resolve)=>setTimeout(resolve, 4000));
            setAnnotatedImage(`data:image/jpeg;base64,${data.image_base64}`);
            if (data.detections && data.detections.length > 0) {
                const top = data.detections[0];
                const meta = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$disease$2f$diseaseInfo$2e$json__$28$json$29$__["default"][top.label];
                setFinalResult({
                    label: meta?.name || top.label,
                    confidence: Math.round(top.confidence * 100),
                    description: meta?.shortDescription || "No additional information available for this disease."
                });
            } else {
                setFinalResult({
                    label: "Healthy Plant",
                    confidence: 100,
                    description: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$disease$2f$diseaseInfo$2e$json__$28$json$29$__["default"].Healthy.shortDescription
                });
            }
            setShowResult(true);
        } catch (err) {
            console.error(err);
            setError(err.message || "Disease detection failed");
        } finally{
            setIsAnalyzing(false);
        }
    };
    const removeImage = ()=>{
        setUploadedImage(null);
        setAnnotatedImage(null);
        setUploadedFile(null);
        setFinalResult(null);
        setShowResult(false);
        setError(null);
        setIsAnalyzing(false);
    };
    /* ---------------- UI ---------------- */ return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-gradient-to-br from-green-950 via-green-900 to-green-950",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
            className: "max-w-7xl mx-auto px-4 py-8",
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
                                    className: `border-4 border-dashed rounded-3xl p-12 text-center cursor-pointer transition-all ${isDragging ? 'border-green-500 bg-green-500/10 scale-105' : 'border-green-500/30'}`,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            type: "file",
                                            accept: "image/*",
                                            onChange: handleFileSelect,
                                            className: "absolute inset-0 opacity-0 cursor-pointer"
                                        }, void 0, false, {
                                            fileName: "[project]/app/disease/page.tsx",
                                            lineNumber: 176,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$upload$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Upload$3e$__["Upload"], {
                                            className: "mx-auto w-16 h-16 text-green-400"
                                        }, void 0, false, {
                                            fileName: "[project]/app/disease/page.tsx",
                                            lineNumber: 182,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-white mt-4 text-xl font-semibold",
                                            children: "Upload Crop Image"
                                        }, void 0, false, {
                                            fileName: "[project]/app/disease/page.tsx",
                                            lineNumber: 183,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/disease/page.tsx",
                                    lineNumber: 166,
                                    columnNumber: 17
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "relative",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                    src: annotatedImage || uploadedImage,
                                                    className: "w-full h-96 object-contain bg-black/30 rounded-2xl border-2 border-green-500/30"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/disease/page.tsx",
                                                    lineNumber: 190,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: removeImage,
                                                    className: "absolute top-4 right-4 bg-red-600 p-3 rounded-full text-white",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {}, void 0, false, {
                                                        fileName: "[project]/app/disease/page.tsx",
                                                        lineNumber: 198,
                                                        columnNumber: 23
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/disease/page.tsx",
                                                    lineNumber: 194,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/disease/page.tsx",
                                            lineNumber: 189,
                                            columnNumber: 19
                                        }, this),
                                        !isAnalyzing && !showResult && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: analyzeImage,
                                            className: "w-full py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-full text-lg font-semibold",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$camera$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Camera$3e$__["Camera"], {
                                                    className: "inline mr-2"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/disease/page.tsx",
                                                    lineNumber: 207,
                                                    columnNumber: 23
                                                }, this),
                                                "Analyze Image"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/disease/page.tsx",
                                            lineNumber: 203,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/disease/page.tsx",
                                    lineNumber: 188,
                                    columnNumber: 17
                                }, this),
                                isAnalyzing && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-8 text-center text-green-300 text-2xl",
                                    children: loaderMessages[loaderMessage]
                                }, void 0, false, {
                                    fileName: "[project]/app/disease/page.tsx",
                                    lineNumber: 215,
                                    columnNumber: 17
                                }, this),
                                error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-6 p-4 bg-red-600/20 rounded-xl border border-red-500/30",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
                                            className: "inline mr-2 text-red-400"
                                        }, void 0, false, {
                                            fileName: "[project]/app/disease/page.tsx",
                                            lineNumber: 222,
                                            columnNumber: 19
                                        }, this),
                                        error
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/disease/page.tsx",
                                    lineNumber: 221,
                                    columnNumber: 17
                                }, this),
                                showResult && finalResult && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-6 p-6 bg-gradient-to-br from-red-600/20 to-orange-600/20 rounded-xl border border-red-500/30",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "text-2xl font-bold text-white",
                                            children: finalResult.label
                                        }, void 0, false, {
                                            fileName: "[project]/app/disease/page.tsx",
                                            lineNumber: 229,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-red-200 mt-1",
                                            children: [
                                                "Confidence: ",
                                                finalResult.confidence,
                                                "%"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/disease/page.tsx",
                                            lineNumber: 232,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-green-200 mt-3",
                                            children: finalResult.description
                                        }, void 0, false, {
                                            fileName: "[project]/app/disease/page.tsx",
                                            lineNumber: 235,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/disease/page.tsx",
                                    lineNumber: 228,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/disease/page.tsx",
                            lineNumber: 163,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/disease/page.tsx",
                        lineNumber: 162,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-green-200"
                    }, void 0, false, {
                        fileName: "[project]/app/disease/page.tsx",
                        lineNumber: 244,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/disease/page.tsx",
                lineNumber: 159,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/app/disease/page.tsx",
            lineNumber: 158,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/app/disease/page.tsx",
        lineNumber: 157,
        columnNumber: 5
    }, this);
} // 'use client';
 // import React, { useState, useEffect } from 'react';
 // import {
 //   Upload, Camera, X, CheckCircle, AlertTriangle, Info,
 //   Leaf, Bug, Droplets, Sun, Wind, TrendingUp, Shield, AlertCircle, ChevronDown
 // } from 'lucide-react';
 // export default function DiseaseDetectionPage() {
 //   const [uploadedImage, setUploadedImage] = useState<string | null>(null);
 //   const [annotatedImage, setAnnotatedImage] = useState<string | null>(null);
 //   const [uploadedFile, setUploadedFile] = useState<File | null>(null);
 //   const [detectionResults, setDetectionResults] = useState<any>(null);
 //   const [isDragging, setIsDragging] = useState(false);
 //   const [isAnalyzing, setIsAnalyzing] = useState(false);
 //   const [showResult, setShowResult] = useState(false);
 //   const [loaderMessage, setLoaderMessage] = useState(0);
 //   const [error, setError] = useState<string | null>(null);
 //   const [selectedDisease, setSelectedDisease] = useState<number | null>(null);
 //   const loaderMessages = [
 //     "🔬 Examining leaf patterns...",
 //     "🌿 Consulting our plant health AI...",
 //     "🤖 Running disease detection algorithms...",
 //     "🧪 Analyzing symptoms and signs...",
 //     "📊 Processing image data...",
 //     "🎯 Identifying affected areas...",
 //     "🔍 Looking for disease markers...",
 //     "🌱 Almost there! Generating report...",
 //     "💚 Preparing your crop health analysis...",
 //     "✨ Finalizing diagnosis..."
 //   ];
 //   const diseaseInfo = {
 //     general: {
 //       title: "Common Crop Diseases We Detect",
 //       items: [
 //         { 
 //           icon: Bug, 
 //           name: "Leaf Blight", 
 //           desc: "Brown spots with yellow halos on leaves",
 //           symptoms: "Water-soaked lesions, yellowing leaves, premature leaf drop",
 //           treatment: "Apply copper-based fungicides, remove infected leaves",
 //           prevention: "Ensure proper spacing, avoid overhead watering, crop rotation"
 //         },
 //         { 
 //           icon: Droplets, 
 //           name: "Bacterial Wilt", 
 //           desc: "Wilting despite adequate water",
 //           symptoms: "Sudden wilting, vascular discoloration, bacterial ooze from stems",
 //           treatment: "Remove and destroy infected plants immediately",
 //           prevention: "Use disease-free seeds, control insect vectors, soil solarization"
 //         },
 //         { 
 //           icon: AlertTriangle, 
 //           name: "Rust Disease", 
 //           desc: "Orange-brown pustules on leaves",
 //           symptoms: "Rusty colored spots, leaf yellowing, reduced plant vigor",
 //           treatment: "Apply sulfur or neem oil sprays, remove infected leaves",
 //           prevention: "Plant resistant varieties, improve air circulation, avoid wet foliage"
 //         },
 //         { 
 //           icon: Leaf, 
 //           name: "Mosaic Virus", 
 //           desc: "Mottled yellow-green patterns",
 //           symptoms: "Distorted leaves, stunted growth, reduced yield",
 //           treatment: "No cure - remove infected plants to prevent spread",
 //           prevention: "Control aphids, use virus-free seeds, practice good sanitation"
 //         }
 //       ]
 //     },
 //     tips: [
 //       "Upload a clear, well-lit image of the affected plant part",
 //       "Include close-up shots of leaves showing symptoms",
 //       "Avoid blurry or dark images for best results",
 //       "Multiple angles help improve accuracy"
 //     ]
 //   };
 //   useEffect(() => {
 //     let interval: NodeJS.Timeout | undefined;
 //     if (isAnalyzing) {
 //       interval = setInterval(() => {
 //         setLoaderMessage(prev => (prev + 1) % loaderMessages.length);
 //       }, 2000);
 //     }
 //     return () => interval && clearInterval(interval);
 //   }, [isAnalyzing]);
 //   const handleImageUpload = (file: File) => {
 //     setUploadedFile(file);
 //     setShowResult(false);
 //     setAnnotatedImage(null);
 //     setDetectionResults(null);
 //     setError(null);
 //     const reader = new FileReader();
 //     reader.onload = e => {
 //       setUploadedImage(e.target?.result as string);
 //     };
 //     reader.readAsDataURL(file);
 //   };
 //   const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
 //     if (e.target.files?.[0]) handleImageUpload(e.target.files[0]);
 //   };
 //   const handleDragOver = (e: React.DragEvent) => {
 //     e.preventDefault();
 //     setIsDragging(true);
 //   };
 //   const handleDragLeave = () => setIsDragging(false);
 //   const handleDrop = (e: React.DragEvent) => {
 //     e.preventDefault();
 //     setIsDragging(false);
 //     if (e.dataTransfer.files[0]) {
 //       handleImageUpload(e.dataTransfer.files[0]);
 //     }
 //   };
 //   const analyzeImage = async () => {
 //     if (!uploadedFile) return;
 //     setIsAnalyzing(true);
 //     setShowResult(false);
 //     setLoaderMessage(0);
 //     setError(null);
 //     try {
 //       const formData = new FormData();
 //       formData.append("file", uploadedFile);
 //       const res = await fetch("http://localhost:8000/disease", {
 //         method: "POST",
 //         body: formData
 //       });
 //       if (!res.ok) {
 //         const errorData = await res.json().catch(() => ({}));
 //         throw new Error(errorData.detail || "Analysis failed");
 //       }
 //       const data = await res.json();
 //       setAnnotatedImage(`data:image/jpeg;base64,${data.image_base64}`);
 //       setDetectionResults(data);
 //       setShowResult(true);
 //     } catch (err: any) {
 //       console.error(err);
 //       setError(err.message || "Disease detection failed. Please try again.");
 //     } finally {
 //       setIsAnalyzing(false);
 //     }
 //   };
 //   const removeImage = () => {
 //     setUploadedImage(null);
 //     setAnnotatedImage(null);
 //     setUploadedFile(null);
 //     setIsAnalyzing(false);
 //     setShowResult(false);
 //     setDetectionResults(null);
 //     setError(null);
 //   };
 //   return (
 //     <div className="min-h-screen bg-gradient-to-br from-green-950 via-green-900 to-green-950">
 //       <main className="max-w-7xl mx-auto px-4 py-6 md:py-8">
 //         <div className="grid lg:grid-cols-2 gap-6 md:gap-8">
 //           {/* LEFT: Upload & Results Section */}
 //           <div className="space-y-4 md:space-y-6">
 //             <div className="bg-white/5 rounded-2xl md:rounded-3xl p-4 md:p-8 border border-green-500/20">
 //               {!uploadedImage ? (
 //                 <div
 //                   onDragOver={handleDragOver}
 //                   onDragLeave={handleDragLeave}
 //                   onDrop={handleDrop}
 //                   className={`relative border-4 border-dashed rounded-2xl md:rounded-3xl p-8 md:p-12 text-center cursor-pointer transition-all ${
 //                     isDragging
 //                       ? 'border-green-500 bg-green-500/10 scale-105'
 //                       : 'border-green-500/30 hover:border-green-500/50'
 //                   }`}
 //                 >
 //                   <input
 //                     type="file"
 //                     accept="image/*"
 //                     onChange={handleFileSelect}
 //                     className="absolute inset-0 opacity-0 cursor-pointer"
 //                   />
 //                   <Upload className="mx-auto w-12 h-12 md:w-16 md:h-16 text-green-400" />
 //                   <p className="text-white mt-4 text-lg md:text-xl font-semibold">
 //                     {isDragging ? 'Drop your image here' : 'Upload Crop Image'}
 //                   </p>
 //                   <p className="text-green-300 mt-2 text-sm md:text-base">
 //                     Drag & drop or click to select
 //                   </p>
 //                   <p className="text-green-400/60 mt-2 text-xs md:text-sm">
 //                     Supports: JPG, PNG, JPEG
 //                   </p>
 //                 </div>
 //               ) : (
 //                 <div className="space-y-4">
 //                   <div className="relative group">
 //                     <div className="relative overflow-hidden rounded-xl md:rounded-2xl border-2 border-green-500/30">
 //                       <img
 //                         src={annotatedImage || uploadedImage}
 //                         alt="Crop analysis"
 //                         className="w-full h-64 md:h-96 object-contain bg-black/30"
 //                       />
 //                       <button
 //                         onClick={removeImage}
 //                         className="absolute top-2 right-2 md:top-4 md:right-4 bg-red-600 hover:bg-red-700 p-2 md:p-3 rounded-full text-white transition-all shadow-lg"
 //                         title="Remove image"
 //                       >
 //                         <X className="w-4 h-4 md:w-5 md:h-5" />
 //                       </button>
 //                       {annotatedImage && (
 //                         <div className="absolute top-2 left-2 md:top-4 md:left-4 bg-green-600 px-3 py-1 md:px-4 md:py-2 rounded-full text-white text-xs md:text-sm font-semibold shadow-lg flex items-center gap-2">
 //                           <CheckCircle className="w-3 h-3 md:w-4 md:h-4" />
 //                           Analyzed
 //                         </div>
 //                       )}
 //                     </div>
 //                     {!isAnalyzing && !showResult && (
 //                       <button
 //                         onClick={analyzeImage}
 //                         className="w-full mt-4 px-6 py-3 md:px-8 md:py-4 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white rounded-xl md:rounded-full font-semibold text-base md:text-lg shadow-lg transition-all flex items-center justify-center gap-2"
 //                       >
 //                         <Camera className="w-5 h-5" />
 //                         Analyze for Diseases
 //                       </button>
 //                     )}
 //                   </div>
 //                 </div>
 //               )}
 //               {/* Loader */}
 //               {isAnalyzing && (
 //                 <div className="mt-6 md:mt-8 text-center">
 //                   <div className="inline-block animate-spin rounded-full h-12 w-12 md:h-16 md:w-16 border-4 border-green-500 border-t-transparent mb-4"></div>
 //                   <p className="text-green-300 text-lg md:text-2xl font-medium">
 //                     {loaderMessages[loaderMessage]}
 //                   </p>
 //                 </div>
 //               )}
 //               {/* Error Message */}
 //               {error && (
 //                 <div className="mt-6 p-4 bg-red-600/20 rounded-xl border border-red-500/30 flex items-start gap-3">
 //                   <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
 //                   <div>
 //                     <h3 className="text-lg font-bold text-red-300">Analysis Failed</h3>
 //                     <p className="text-red-200 text-sm mt-1">{error}</p>
 //                   </div>
 //                 </div>
 //               )}
 //               {/* Results */}
 //               {showResult && !isAnalyzing && annotatedImage && (
 //                 <div className="mt-6 space-y-4">
 //                   <div className="p-4 md:p-6 bg-gradient-to-r from-green-600/20 to-emerald-600/20 rounded-xl border border-green-500/30">
 //                     <div className="flex items-start gap-3 mb-3">
 //                       <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0" />
 //                       <div>
 //                         <h3 className="text-xl md:text-2xl font-bold text-white">Analysis Complete</h3>
 //                         <p className="text-green-200 text-sm md:text-base mt-1">
 //                           Detected areas have been highlighted in the image above
 //                         </p>
 //                       </div>
 //                     </div>
 //                   </div>
 //                   <div className="p-4 md:p-6 bg-blue-600/10 rounded-xl border border-blue-500/30">
 //                     <div className="flex items-start gap-3">
 //                       <Info className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
 //                       <div className="text-sm md:text-base text-blue-200">
 //                         <p className="font-semibold mb-2">What to do next:</p>
 //                         <ul className="space-y-1 list-disc list-inside">
 //                           <li>Review the highlighted areas carefully</li>
 //                           <li>Consult with agricultural experts if diseases are detected</li>
 //                           <li>Take preventive measures immediately</li>
 //                           <li>Monitor your crops regularly</li>
 //                         </ul>
 //                       </div>
 //                     </div>
 //                   </div>
 //                 </div>
 //               )}
 //             </div>
 //           </div>
 //           {/* RIGHT: Information Section */}
 //           <div className="space-y-4 md:space-y-6">
 //             {/* Disease Info Cards */}
 //             <div className="bg-white/5 rounded-2xl md:rounded-3xl p-4 md:p-6 border border-green-500/20">
 //               <h2 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-2">
 //                 <Bug className="w-6 h-6 text-green-400" />
 //                 Common Crop Diseases
 //               </h2>
 //               <div className="space-y-3">
 //                 {diseaseInfo.general.items.map((disease, idx) => {
 //                   const isExpanded = selectedDisease === idx;
 //                   return (
 //                     <div
 //                       key={idx}
 //                       className="bg-white/5 rounded-xl border border-green-500/20 hover:border-green-500/40 transition-all overflow-hidden"
 //                     >
 //                       <button
 //                         onClick={() => setSelectedDisease(isExpanded ? null : idx)}
 //                         className="w-full p-3 md:p-4 text-left"
 //                       >
 //                         <div className="flex items-start gap-3">
 //                           <div className="bg-green-600/20 p-2 rounded-lg flex-shrink-0">
 //                             <disease.icon className="w-5 h-5 text-green-400" />
 //                           </div>
 //                           <div className="flex-1">
 //                             <div className="flex items-center justify-between">
 //                               <h3 className="font-semibold text-white text-sm md:text-base">{disease.name}</h3>
 //                               <ChevronDown className={`w-4 h-4 text-green-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
 //                             </div>
 //                             <p className="text-green-300 text-xs md:text-sm mt-1">{disease.desc}</p>
 //                           </div>
 //                         </div>
 //                       </button>
 //                       {isExpanded && (
 //                         <div className="px-4 pb-4 pt-2 border-t border-green-500/10">
 //                           <div className="space-y-2 text-xs md:text-sm text-green-200">
 //                             <p><strong className="text-green-300">Symptoms:</strong> {disease.symptoms}</p>
 //                             <p><strong className="text-green-300">Treatment:</strong> {disease.treatment}</p>
 //                             <p><strong className="text-green-300">Prevention:</strong> {disease.prevention}</p>
 //                           </div>
 //                         </div>
 //                       )}
 //                     </div>
 //                   );
 //                 })}
 //               </div>
 //             </div>
 //             {/* Tips Section */}
 //             <div className="bg-white/5 rounded-2xl md:rounded-3xl p-4 md:p-6 border border-green-500/20">
 //               <h2 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-2">
 //                 <Info className="w-6 h-6 text-blue-400" />
 //                 Tips for Best Results
 //               </h2>
 //               <div className="space-y-2">
 //                 {diseaseInfo.tips.map((tip, idx) => (
 //                   <div key={idx} className="flex items-start gap-3 text-green-200">
 //                     <div className="w-1.5 h-1.5 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
 //                     <p className="text-sm md:text-base">{tip}</p>
 //                   </div>
 //                 ))}
 //               </div>
 //             </div>
 //             {/* Stats/Features */}
 //             <div className="grid grid-cols-2 gap-3 md:gap-4">
 //               <div className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 rounded-xl md:rounded-2xl p-3 md:p-4 border border-green-500/30">
 //                 <Shield className="w-6 h-6 md:w-8 md:h-8 text-green-400 mb-2" />
 //                 <p className="text-xl md:text-2xl font-bold text-white">99%</p>
 //                 <p className="text-green-300 text-xs md:text-sm">Accuracy</p>
 //               </div>
 //               <div className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 rounded-xl md:rounded-2xl p-3 md:p-4 border border-blue-500/30">
 //                 <TrendingUp className="w-6 h-6 md:w-8 md:h-8 text-blue-400 mb-2" />
 //                 <p className="text-xl md:text-2xl font-bold text-white">Fast</p>
 //                 <p className="text-blue-300 text-xs md:text-sm">AI Analysis</p>
 //               </div>
 //             </div>
 //           </div>
 //         </div>
 //       </main>
 //     </div>
 //   );
 // }
_s(DiseaseDetectionPage, "p4uQdbWOwwBJHPbNnXYZybkAJ1k=");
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
"[project]/node_modules/lucide-react/dist/esm/icons/circle-alert.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ __turbopack_context__.s([
    "default",
    ()=>CircleAlert
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-client] (ecmascript)");
;
const CircleAlert = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("CircleAlert", [
    [
        "circle",
        {
            cx: "12",
            cy: "12",
            r: "10",
            key: "1mglay"
        }
    ],
    [
        "line",
        {
            x1: "12",
            x2: "12",
            y1: "8",
            y2: "12",
            key: "1pkeuh"
        }
    ],
    [
        "line",
        {
            x1: "12",
            x2: "12.01",
            y1: "16",
            y2: "16",
            key: "4dfq90"
        }
    ]
]);
;
 //# sourceMappingURL=circle-alert.js.map
}),
"[project]/node_modules/lucide-react/dist/esm/icons/circle-alert.js [app-client] (ecmascript) <export default as AlertCircle>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AlertCircle",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-alert.js [app-client] (ecmascript)");
}),
]);

//# sourceMappingURL=_052c621f._.js.map