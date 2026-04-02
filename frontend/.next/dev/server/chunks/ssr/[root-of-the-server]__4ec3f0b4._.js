module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[project]/app/disease/diseaseInfo.json (json)", ((__turbopack_context__) => {

__turbopack_context__.v({"Tomato_Late_Blight":{"name":"Tomato Late Blight","shortDescription":"A serious fungal-like disease caused by Phytophthora infestans that spreads rapidly in cool, humid conditions and can destroy crops within days."},"Leaf_Blight":{"name":"Leaf Blight","shortDescription":"Leaf blight causes brown lesions on leaves, reducing photosynthesis and weakening plant health over time."},"Rust_Disease":{"name":"Rust Disease","shortDescription":"Rust disease appears as orange or brown pustules on leaves and spreads easily through wind-borne spores."},"Healthy":{"name":"Healthy Plant","shortDescription":"No visible disease detected. The plant appears healthy based on the analyzed image."}});}),
"[project]/app/disease/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>DiseaseDetectionPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$upload$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Upload$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/upload.js [app-ssr] (ecmascript) <export default as Upload>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$camera$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Camera$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/camera.js [app-ssr] (ecmascript) <export default as Camera>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-alert.js [app-ssr] (ecmascript) <export default as AlertCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$disease$2f$diseaseInfo$2e$json__$28$json$29$__ = __turbopack_context__.i("[project]/app/disease/diseaseInfo.json (json)");
'use client';
;
;
;
;
function DiseaseDetectionPage() {
    const [uploadedImage, setUploadedImage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [annotatedImage, setAnnotatedImage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [uploadedFile, setUploadedFile] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [finalResult, setFinalResult] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isDragging, setIsDragging] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isAnalyzing, setIsAnalyzing] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showResult, setShowResult] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [loaderMessage, setLoaderMessage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [selectedDisease, setSelectedDisease] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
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
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        let interval;
        if (isAnalyzing) {
            interval = setInterval(()=>{
                setLoaderMessage((prev)=>(prev + 1) % loaderMessages.length);
            }, 2000);
        }
        return ()=>interval && clearInterval(interval);
    }, [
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
    /* ---------------- UI ---------------- */ return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-gradient-to-br from-green-950 via-green-900 to-green-950",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
            className: "max-w-7xl mx-auto px-4 py-8",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid lg:grid-cols-2 gap-8",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-6",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "bg-white/5 rounded-3xl p-8 border border-green-500/20",
                            children: [
                                !uploadedImage ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    onDragOver: handleDragOver,
                                    onDragLeave: handleDragLeave,
                                    onDrop: handleDrop,
                                    className: `border-4 border-dashed rounded-3xl p-12 text-center cursor-pointer transition-all ${isDragging ? 'border-green-500 bg-green-500/10 scale-105' : 'border-green-500/30'}`,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            type: "file",
                                            accept: "image/*",
                                            onChange: handleFileSelect,
                                            className: "absolute inset-0 opacity-0 cursor-pointer"
                                        }, void 0, false, {
                                            fileName: "[project]/app/disease/page.tsx",
                                            lineNumber: 176,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$upload$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Upload$3e$__["Upload"], {
                                            className: "mx-auto w-16 h-16 text-green-400"
                                        }, void 0, false, {
                                            fileName: "[project]/app/disease/page.tsx",
                                            lineNumber: 182,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "relative",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                    src: annotatedImage || uploadedImage,
                                                    className: "w-full h-96 object-contain bg-black/30 rounded-2xl border-2 border-green-500/30"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/disease/page.tsx",
                                                    lineNumber: 190,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: removeImage,
                                                    className: "absolute top-4 right-4 bg-red-600 p-3 rounded-full text-white",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {}, void 0, false, {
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
                                        !isAnalyzing && !showResult && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: analyzeImage,
                                            className: "w-full py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-full text-lg font-semibold",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$camera$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Camera$3e$__["Camera"], {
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
                                isAnalyzing && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-8 text-center text-green-300 text-2xl",
                                    children: loaderMessages[loaderMessage]
                                }, void 0, false, {
                                    fileName: "[project]/app/disease/page.tsx",
                                    lineNumber: 215,
                                    columnNumber: 17
                                }, this),
                                error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-6 p-4 bg-red-600/20 rounded-xl border border-red-500/30",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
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
                                showResult && finalResult && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-6 p-6 bg-gradient-to-br from-red-600/20 to-orange-600/20 rounded-xl border border-red-500/30",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "text-2xl font-bold text-white",
                                            children: finalResult.label
                                        }, void 0, false, {
                                            fileName: "[project]/app/disease/page.tsx",
                                            lineNumber: 229,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
}),
"[project]/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
else {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    else {
        if ("TURBOPACK compile-time truthy", 1) {
            if ("TURBOPACK compile-time truthy", 1) {
                module.exports = __turbopack_context__.r("[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)");
            } else //TURBOPACK unreachable
            ;
        } else //TURBOPACK unreachable
        ;
    }
} //# sourceMappingURL=module.compiled.js.map
}),
"[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-ssr] (ecmascript)").vendored['react-ssr'].ReactJsxDevRuntime; //# sourceMappingURL=react-jsx-dev-runtime.js.map
}),
"[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-ssr] (ecmascript)").vendored['react-ssr'].React; //# sourceMappingURL=react.js.map
}),
"[project]/node_modules/lucide-react/dist/esm/shared/src/utils.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/node_modules/lucide-react/dist/esm/defaultAttributes.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/node_modules/lucide-react/dist/esm/Icon.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$defaultAttributes$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/defaultAttributes.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$shared$2f$src$2f$utils$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/shared/src/utils.js [app-ssr] (ecmascript)");
;
;
;
const Icon = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["forwardRef"])(({ color = "currentColor", size = 24, strokeWidth = 2, absoluteStrokeWidth, className = "", children, iconNode, ...rest }, ref)=>{
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createElement"])("svg", {
        ref,
        ...__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$defaultAttributes$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
        width: size,
        height: size,
        stroke: color,
        strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$shared$2f$src$2f$utils$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mergeClasses"])("lucide", className),
        ...rest
    }, [
        ...iconNode.map(([tag, attrs])=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createElement"])(tag, attrs)),
        ...Array.isArray(children) ? children : [
            children
        ]
    ]);
});
;
 //# sourceMappingURL=Icon.js.map
}),
"[project]/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$shared$2f$src$2f$utils$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/shared/src/utils.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/Icon.js [app-ssr] (ecmascript)");
;
;
;
const createLucideIcon = (iconName, iconNode)=>{
    const Component = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["forwardRef"])(({ className, ...props }, ref)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createElement"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$Icon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
            ref,
            iconNode,
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$shared$2f$src$2f$utils$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mergeClasses"])(`lucide-${(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$shared$2f$src$2f$utils$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toKebabCase"])(iconName)}`, className),
            ...props
        }));
    Component.displayName = `${iconName}`;
    return Component;
};
;
 //# sourceMappingURL=createLucideIcon.js.map
}),
"[project]/node_modules/lucide-react/dist/esm/icons/upload.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-ssr] (ecmascript)");
;
const Upload = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])("Upload", [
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
"[project]/node_modules/lucide-react/dist/esm/icons/upload.js [app-ssr] (ecmascript) <export default as Upload>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Upload",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$upload$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$upload$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/upload.js [app-ssr] (ecmascript)");
}),
"[project]/node_modules/lucide-react/dist/esm/icons/camera.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-ssr] (ecmascript)");
;
const Camera = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])("Camera", [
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
"[project]/node_modules/lucide-react/dist/esm/icons/camera.js [app-ssr] (ecmascript) <export default as Camera>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Camera",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$camera$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$camera$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/camera.js [app-ssr] (ecmascript)");
}),
"[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-ssr] (ecmascript)");
;
const X = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])("X", [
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
"[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "X",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript)");
}),
"[project]/node_modules/lucide-react/dist/esm/icons/circle-alert.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-ssr] (ecmascript)");
;
const CircleAlert = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])("CircleAlert", [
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
"[project]/node_modules/lucide-react/dist/esm/icons/circle-alert.js [app-ssr] (ecmascript) <export default as AlertCircle>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AlertCircle",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-alert.js [app-ssr] (ecmascript)");
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__4ec3f0b4._.js.map