(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/app/home/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>HomePage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/styled-jsx/style.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function HomePage() {
    _s();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const [isAuthenticated, setIsAuthenticated] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    // ESP32 Configuration
    const ESP32_IP = "192.168.1.100" // Replace with your ESP32 IP address
    ;
    const ESP32_API = `http://${ESP32_IP}/moisture`;
    // Dashboard states
    const [soilData, setSoilData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([
        {
            location: "Field A (Live)",
            moisture: 35,
            temperature: 24,
            ph: 6.5,
            isLive: true
        },
        {
            location: "Field B",
            moisture: 38,
            temperature: 26,
            ph: 6.8,
            isLive: false
        },
        {
            location: "Field C",
            moisture: 52,
            temperature: 23,
            ph: 7.0,
            isLive: false
        },
        {
            location: "Field D",
            moisture: 41,
            temperature: 25,
            ph: 6.6,
            isLive: false
        }
    ]);
    const [esp32Status, setEsp32Status] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("connecting");
    const [pumpStatus, setPumpStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // Check authentication
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "HomePage.useEffect": ()=>{
            const authStatus = sessionStorage.getItem("isAuthenticated");
            if (authStatus === "true") {
                setIsAuthenticated(true);
            } else {
                router.push("/login");
            }
            setLoading(false);
        }
    }["HomePage.useEffect"], [
        router
    ]);
    // Fetch ESP32 Data
    const fetchESP32Data = async ()=>{
        try {
            const response = await fetch(ESP32_API, {
                method: 'GET',
                mode: 'cors',
                headers: {
                    'Accept': 'application/json'
                }
            });
            if (response.ok) {
                const data = await response.json();
                setSoilData((prev)=>prev.map((field, index)=>{
                        if (index === 0) {
                            return {
                                ...field,
                                moisture: data.percentage
                            };
                        }
                        return field;
                    }));
                setPumpStatus(data.pump);
                setEsp32Status("connected");
            } else {
                setEsp32Status("disconnected");
            }
        } catch (error) {
            console.error("ESP32 connection error:", error);
            setEsp32Status("disconnected");
        }
    };
    // Live ESP32 data updates
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "HomePage.useEffect": ()=>{
            if (!isAuthenticated) return;
            // Initial fetch
            fetchESP32Data();
            // Fetch every 1 hour (3600000 milliseconds)
            const esp32Interval = setInterval(fetchESP32Data, 3600000);
            return ({
                "HomePage.useEffect": ()=>clearInterval(esp32Interval)
            })["HomePage.useEffect"];
        }
    }["HomePage.useEffect"], [
        isAuthenticated
    ]);
    // Simulated data updates for other fields
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "HomePage.useEffect": ()=>{
            if (!isAuthenticated) return;
            const interval = setInterval({
                "HomePage.useEffect.interval": ()=>{
                    setSoilData({
                        "HomePage.useEffect.interval": (prev)=>prev.map({
                                "HomePage.useEffect.interval": (field, index)=>{
                                    if (index === 0) return field // Skip live field
                                    ;
                                    return {
                                        ...field,
                                        moisture: Math.max(20, Math.min(80, field.moisture + (Math.random() - 0.5) * 4)),
                                        temperature: Math.max(18, Math.min(35, field.temperature + (Math.random() - 0.5) * 2)),
                                        ph: Math.max(5.5, Math.min(8.0, field.ph + (Math.random() - 0.5) * 0.1))
                                    };
                                }
                            }["HomePage.useEffect.interval"])
                    }["HomePage.useEffect.interval"]);
                }
            }["HomePage.useEffect.interval"], 3000);
            return ({
                "HomePage.useEffect": ()=>clearInterval(interval)
            })["HomePage.useEffect"];
        }
    }["HomePage.useEffect"], [
        isAuthenticated
    ]);
    const handleLogout = ()=>{
        sessionStorage.removeItem("isAuthenticated");
        router.push("/login");
    };
    const getMoistureColor = (moisture)=>{
        if (moisture < 30) return "text-red-400";
        if (moisture < 45) return "text-yellow-400";
        return "text-green-400";
    };
    const getMoistureStatus = (moisture)=>{
        if (moisture < 30) return "Low";
        if (moisture < 45) return "Moderate";
        return "Optimal";
    };
    const getStatusColor = ()=>{
        switch(esp32Status){
            case "connected":
                return "bg-green-400";
            case "connecting":
                return "bg-yellow-400";
            case "disconnected":
                return "bg-red-400";
        }
    };
    const getStatusText = ()=>{
        switch(esp32Status){
            case "connected":
                return "ESP32 Connected";
            case "connecting":
                return "Connecting...";
            case "disconnected":
                return "ESP32 Offline";
        }
    };
    if (loading) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "min-h-screen bg-gradient-to-br from-green-950 via-green-900 to-green-950 flex items-center justify-center",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                        className: "animate-spin h-12 w-12 text-green-400 mx-auto mb-4",
                        viewBox: "0 0 24 24",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                className: "opacity-25",
                                cx: "12",
                                cy: "12",
                                r: "10",
                                stroke: "currentColor",
                                strokeWidth: "4",
                                fill: "none"
                            }, void 0, false, {
                                fileName: "[project]/app/home/page.tsx",
                                lineNumber: 156,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                className: "opacity-75",
                                fill: "currentColor",
                                d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            }, void 0, false, {
                                fileName: "[project]/app/home/page.tsx",
                                lineNumber: 157,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/home/page.tsx",
                        lineNumber: 155,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-green-300",
                        children: "Loading..."
                    }, void 0, false, {
                        fileName: "[project]/app/home/page.tsx",
                        lineNumber: 159,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/home/page.tsx",
                lineNumber: 154,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/app/home/page.tsx",
            lineNumber: 153,
            columnNumber: 7
        }, this);
    }
    if (!isAuthenticated) {
        return null;
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "jsx-4e0a69bc4739f7a0" + " " + "min-h-screen bg-gradient-to-br from-green-950 via-green-900 to-green-950",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "jsx-4e0a69bc4739f7a0" + " " + "absolute inset-0 overflow-hidden pointer-events-none",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "jsx-4e0a69bc4739f7a0" + " " + "absolute top-20 left-10 w-72 h-72 bg-green-500/5 rounded-full blur-3xl animate-pulse"
                    }, void 0, false, {
                        fileName: "[project]/app/home/page.tsx",
                        lineNumber: 172,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            animationDelay: "1s"
                        },
                        className: "jsx-4e0a69bc4739f7a0" + " " + "absolute bottom-20 right-10 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl animate-pulse"
                    }, void 0, false, {
                        fileName: "[project]/app/home/page.tsx",
                        lineNumber: 173,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/home/page.tsx",
                lineNumber: 171,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "jsx-4e0a69bc4739f7a0" + " " + "sticky top-0 z-50 bg-green-950/80 backdrop-blur-lg border-b border-green-500/20",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "jsx-4e0a69bc4739f7a0" + " " + "max-w-7xl mx-auto px-4 py-4 flex items-center justify-between",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "jsx-4e0a69bc4739f7a0" + " " + "flex items-center gap-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "jsx-4e0a69bc4739f7a0" + " " + "w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                        viewBox: "0 0 100 100",
                                        fill: "none",
                                        className: "jsx-4e0a69bc4739f7a0" + " " + "w-6 h-6 text-white",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                d: "M50 80 Q50 60 35 50 Q20 40 25 25",
                                                stroke: "currentColor",
                                                strokeWidth: "4",
                                                className: "jsx-4e0a69bc4739f7a0"
                                            }, void 0, false, {
                                                fileName: "[project]/app/home/page.tsx",
                                                lineNumber: 182,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                d: "M50 80 Q50 60 65 50 Q80 40 75 25",
                                                stroke: "currentColor",
                                                strokeWidth: "4",
                                                className: "jsx-4e0a69bc4739f7a0"
                                            }, void 0, false, {
                                                fileName: "[project]/app/home/page.tsx",
                                                lineNumber: 183,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                cx: "50",
                                                cy: "82",
                                                r: "8",
                                                fill: "currentColor",
                                                className: "jsx-4e0a69bc4739f7a0"
                                            }, void 0, false, {
                                                fileName: "[project]/app/home/page.tsx",
                                                lineNumber: 184,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/home/page.tsx",
                                        lineNumber: 181,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/app/home/page.tsx",
                                    lineNumber: 180,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                    className: "jsx-4e0a69bc4739f7a0" + " " + "text-2xl font-bold text-white",
                                    children: "AgriSense"
                                }, void 0, false, {
                                    fileName: "[project]/app/home/page.tsx",
                                    lineNumber: 187,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/home/page.tsx",
                            lineNumber: 179,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "jsx-4e0a69bc4739f7a0" + " " + "flex items-center gap-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "jsx-4e0a69bc4739f7a0" + " " + "flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-green-500/20",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "jsx-4e0a69bc4739f7a0" + " " + `w-2 h-2 rounded-full ${getStatusColor()} ${esp32Status === 'connecting' ? 'animate-pulse' : ''}`
                                        }, void 0, false, {
                                            fileName: "[project]/app/home/page.tsx",
                                            lineNumber: 193,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "jsx-4e0a69bc4739f7a0" + " " + "text-xs text-green-300",
                                            children: getStatusText()
                                        }, void 0, false, {
                                            fileName: "[project]/app/home/page.tsx",
                                            lineNumber: 194,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/home/page.tsx",
                                    lineNumber: 192,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>router.push('/info'),
                                    title: "Information",
                                    className: "jsx-4e0a69bc4739f7a0" + " " + "p-3 rounded-lg bg-blue-500/20 hover:bg-blue-500/30 text-blue-200 border border-blue-500/30 transition-all hover:scale-110 transform duration-300 group relative",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                        fill: "none",
                                        stroke: "currentColor",
                                        viewBox: "0 0 24 24",
                                        className: "jsx-4e0a69bc4739f7a0" + " " + "w-5 h-5",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                            strokeLinecap: "round",
                                            strokeLinejoin: "round",
                                            strokeWidth: "2",
                                            d: "M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
                                            className: "jsx-4e0a69bc4739f7a0"
                                        }, void 0, false, {
                                            fileName: "[project]/app/home/page.tsx",
                                            lineNumber: 204,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/app/home/page.tsx",
                                        lineNumber: 203,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/app/home/page.tsx",
                                    lineNumber: 198,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: handleLogout,
                                    className: "jsx-4e0a69bc4739f7a0" + " " + "px-4 py-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-200 border border-red-500/30 transition-all flex items-center gap-2 hover:scale-105 transform duration-300",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                            fill: "none",
                                            stroke: "currentColor",
                                            viewBox: "0 0 24 24",
                                            className: "jsx-4e0a69bc4739f7a0" + " " + "w-4 h-4",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                strokeLinecap: "round",
                                                strokeLinejoin: "round",
                                                strokeWidth: "2",
                                                d: "M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1",
                                                className: "jsx-4e0a69bc4739f7a0"
                                            }, void 0, false, {
                                                fileName: "[project]/app/home/page.tsx",
                                                lineNumber: 214,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/app/home/page.tsx",
                                            lineNumber: 213,
                                            columnNumber: 15
                                        }, this),
                                        "Logout"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/home/page.tsx",
                                    lineNumber: 209,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/home/page.tsx",
                            lineNumber: 190,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/home/page.tsx",
                    lineNumber: 178,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/home/page.tsx",
                lineNumber: 177,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "jsx-4e0a69bc4739f7a0" + " " + "relative max-w-7xl mx-auto px-4 py-8 space-y-8",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "jsx-4e0a69bc4739f7a0" + " " + "text-center mb-8 animate-fadeIn",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "jsx-4e0a69bc4739f7a0" + " " + "text-4xl font-bold text-white mb-3",
                                children: "Welcome to Your Dashboard 🌾"
                            }, void 0, false, {
                                fileName: "[project]/app/home/page.tsx",
                                lineNumber: 226,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "jsx-4e0a69bc4739f7a0" + " " + "text-green-300 text-lg",
                                children: "Real-time soil monitoring and agricultural insights"
                            }, void 0, false, {
                                fileName: "[project]/app/home/page.tsx",
                                lineNumber: 227,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/home/page.tsx",
                        lineNumber: 225,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "jsx-4e0a69bc4739f7a0" + " " + "grid grid-cols-1 lg:grid-cols-12 gap-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "jsx-4e0a69bc4739f7a0" + " " + "lg:col-span-9 space-y-6",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "jsx-4e0a69bc4739f7a0" + " " + "grid grid-cols-1 md:grid-cols-2 gap-6 animate-slideUp",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onClick: ()=>router.push('/disease'),
                                                className: "jsx-4e0a69bc4739f7a0" + " " + "group relative bg-gradient-to-br from-green-600/30 to-emerald-600/30 hover:from-green-600/40 hover:to-emerald-600/40 rounded-3xl p-8 border-2 border-green-500/40 hover:border-green-400/60 text-left transition-all duration-500 hover:scale-105 transform hover:shadow-2xl hover:shadow-green-500/30 overflow-hidden",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-4e0a69bc4739f7a0" + " " + "absolute top-0 right-0 w-32 h-32 bg-green-400/10 rounded-full blur-3xl group-hover:bg-green-400/20 transition-all duration-500"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/home/page.tsx",
                                                        lineNumber: 241,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-4e0a69bc4739f7a0" + " " + "relative",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "jsx-4e0a69bc4739f7a0" + " " + "text-7xl mb-6 group-hover:scale-110 transition-transform duration-500 group-hover:rotate-6",
                                                                children: "🔬"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/home/page.tsx",
                                                                lineNumber: 243,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                className: "jsx-4e0a69bc4739f7a0" + " " + "text-3xl font-bold text-white mb-3",
                                                                children: "Disease Detection"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/home/page.tsx",
                                                                lineNumber: 244,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "jsx-4e0a69bc4739f7a0" + " " + "text-green-200 text-base mb-6",
                                                                children: "Upload crop images for AI-powered disease analysis with 94% accuracy"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/home/page.tsx",
                                                                lineNumber: 245,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "jsx-4e0a69bc4739f7a0" + " " + "flex items-center gap-3 text-green-300 font-semibold",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "jsx-4e0a69bc4739f7a0",
                                                                        children: "Start Detection"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/home/page.tsx",
                                                                        lineNumber: 247,
                                                                        columnNumber: 21
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                        fill: "none",
                                                                        stroke: "currentColor",
                                                                        viewBox: "0 0 24 24",
                                                                        className: "jsx-4e0a69bc4739f7a0" + " " + "w-5 h-5 group-hover:translate-x-2 transition-transform duration-300",
                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                            strokeLinecap: "round",
                                                                            strokeLinejoin: "round",
                                                                            strokeWidth: "2",
                                                                            d: "M13 7l5 5m0 0l-5 5m5-5H6",
                                                                            className: "jsx-4e0a69bc4739f7a0"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/home/page.tsx",
                                                                            lineNumber: 249,
                                                                            columnNumber: 23
                                                                        }, this)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/home/page.tsx",
                                                                        lineNumber: 248,
                                                                        columnNumber: 21
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/home/page.tsx",
                                                                lineNumber: 246,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/home/page.tsx",
                                                        lineNumber: 242,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/home/page.tsx",
                                                lineNumber: 237,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onClick: ()=>router.push('/recommendation'),
                                                className: "jsx-4e0a69bc4739f7a0" + " " + "group relative bg-gradient-to-br from-emerald-600/30 to-green-600/30 hover:from-emerald-600/40 hover:to-green-600/40 rounded-3xl p-8 border-2 border-emerald-500/40 hover:border-emerald-400/60 text-left transition-all duration-500 hover:scale-105 transform hover:shadow-2xl hover:shadow-emerald-500/30 overflow-hidden",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-4e0a69bc4739f7a0" + " " + "absolute top-0 right-0 w-32 h-32 bg-emerald-400/10 rounded-full blur-3xl group-hover:bg-emerald-400/20 transition-all duration-500"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/home/page.tsx",
                                                        lineNumber: 260,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-4e0a69bc4739f7a0" + " " + "relative",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "jsx-4e0a69bc4739f7a0" + " " + "text-7xl mb-6 group-hover:scale-110 transition-transform duration-500 group-hover:rotate-6",
                                                                children: "🌾"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/home/page.tsx",
                                                                lineNumber: 262,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                className: "jsx-4e0a69bc4739f7a0" + " " + "text-3xl font-bold text-white mb-3",
                                                                children: "Crop Recommendation"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/home/page.tsx",
                                                                lineNumber: 263,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "jsx-4e0a69bc4739f7a0" + " " + "text-emerald-200 text-base mb-6",
                                                                children: "Get smart crop suggestions based on soil conditions and climate data"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/home/page.tsx",
                                                                lineNumber: 264,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "jsx-4e0a69bc4739f7a0" + " " + "flex items-center gap-3 text-emerald-300 font-semibold",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "jsx-4e0a69bc4739f7a0",
                                                                        children: "Get Recommendations"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/home/page.tsx",
                                                                        lineNumber: 266,
                                                                        columnNumber: 21
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                        fill: "none",
                                                                        stroke: "currentColor",
                                                                        viewBox: "0 0 24 24",
                                                                        className: "jsx-4e0a69bc4739f7a0" + " " + "w-5 h-5 group-hover:translate-x-2 transition-transform duration-300",
                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                            strokeLinecap: "round",
                                                                            strokeLinejoin: "round",
                                                                            strokeWidth: "2",
                                                                            d: "M13 7l5 5m0 0l-5 5m5-5H6",
                                                                            className: "jsx-4e0a69bc4739f7a0"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/home/page.tsx",
                                                                            lineNumber: 268,
                                                                            columnNumber: 23
                                                                        }, this)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/home/page.tsx",
                                                                        lineNumber: 267,
                                                                        columnNumber: 21
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/home/page.tsx",
                                                                lineNumber: 265,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/home/page.tsx",
                                                        lineNumber: 261,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/home/page.tsx",
                                                lineNumber: 256,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/home/page.tsx",
                                        lineNumber: 235,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            animationDelay: "0.2s"
                                        },
                                        className: "jsx-4e0a69bc4739f7a0" + " " + "bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-green-500/20 animate-slideUp",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "jsx-4e0a69bc4739f7a0" + " " + "flex items-center gap-2 mb-6",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-4e0a69bc4739f7a0" + " " + "w-3 h-3 bg-green-400 rounded-full animate-pulse"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/home/page.tsx",
                                                        lineNumber: 278,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: "jsx-4e0a69bc4739f7a0" + " " + "text-2xl font-semibold text-white",
                                                        children: "Live Soil Monitoring"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/home/page.tsx",
                                                        lineNumber: 279,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "jsx-4e0a69bc4739f7a0" + " " + "ml-auto text-xs text-green-400 bg-green-500/10 px-3 py-1 rounded-full border border-green-500/20",
                                                        children: "Updates every 1 hour"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/home/page.tsx",
                                                        lineNumber: 280,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/home/page.tsx",
                                                lineNumber: 277,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "jsx-4e0a69bc4739f7a0" + " " + "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4",
                                                children: soilData.map((field, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-4e0a69bc4739f7a0" + " " + `group bg-gradient-to-br from-green-950/80 to-green-900/50 rounded-xl p-4 border transition-all hover:scale-105 transform duration-300 shadow-lg hover:shadow-xl cursor-pointer ${field.isLive ? 'border-cyan-500/40 hover:border-cyan-400/60 ring-2 ring-cyan-500/20' : 'border-green-500/20 hover:border-green-500/40'}`,
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "jsx-4e0a69bc4739f7a0" + " " + "flex items-center justify-between mb-3",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "jsx-4e0a69bc4739f7a0" + " " + "flex items-center gap-2",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                                                className: "jsx-4e0a69bc4739f7a0" + " " + "text-green-300 font-semibold",
                                                                                children: field.location
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/app/home/page.tsx",
                                                                                lineNumber: 297,
                                                                                columnNumber: 25
                                                                            }, this),
                                                                            field.isLive && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "jsx-4e0a69bc4739f7a0" + " " + "text-xs bg-cyan-500/20 text-cyan-300 px-2 py-0.5 rounded-full border border-cyan-500/30 animate-pulse",
                                                                                children: "LIVE"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/app/home/page.tsx",
                                                                                lineNumber: 299,
                                                                                columnNumber: 27
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/app/home/page.tsx",
                                                                        lineNumber: 296,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "jsx-4e0a69bc4739f7a0" + " " + `w-2 h-2 rounded-full ${field.isLive ? 'bg-cyan-400' : 'bg-green-400'} animate-pulse`
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/home/page.tsx",
                                                                        lineNumber: 304,
                                                                        columnNumber: 23
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/home/page.tsx",
                                                                lineNumber: 295,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "jsx-4e0a69bc4739f7a0" + " " + "space-y-2 mb-3",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "jsx-4e0a69bc4739f7a0" + " " + "flex justify-between items-center",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "jsx-4e0a69bc4739f7a0" + " " + "text-white/60 text-xs",
                                                                                children: "Moisture"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/app/home/page.tsx",
                                                                                lineNumber: 310,
                                                                                columnNumber: 25
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "jsx-4e0a69bc4739f7a0" + " " + `text-lg font-bold ${getMoistureColor(field.moisture)} animate-countUp`,
                                                                                children: [
                                                                                    field.moisture.toFixed(1),
                                                                                    "%"
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/app/home/page.tsx",
                                                                                lineNumber: 311,
                                                                                columnNumber: 25
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/app/home/page.tsx",
                                                                        lineNumber: 309,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "jsx-4e0a69bc4739f7a0" + " " + "w-full bg-green-950 rounded-full h-2 overflow-hidden",
                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            style: {
                                                                                width: `${field.moisture}%`
                                                                            },
                                                                            className: "jsx-4e0a69bc4739f7a0" + " " + `h-2 rounded-full transition-all duration-500 relative ${field.isLive ? 'bg-gradient-to-r from-cyan-600 via-cyan-500 to-blue-400' : 'bg-gradient-to-r from-green-600 via-green-500 to-emerald-400'}`,
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                className: "jsx-4e0a69bc4739f7a0" + " " + "absolute inset-0 bg-white/20 animate-pulse"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/app/home/page.tsx",
                                                                                lineNumber: 325,
                                                                                columnNumber: 27
                                                                            }, this)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/home/page.tsx",
                                                                            lineNumber: 317,
                                                                            columnNumber: 25
                                                                        }, this)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/home/page.tsx",
                                                                        lineNumber: 316,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "jsx-4e0a69bc4739f7a0" + " " + "text-xs text-white/50",
                                                                        children: getMoistureStatus(field.moisture)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/home/page.tsx",
                                                                        lineNumber: 329,
                                                                        columnNumber: 23
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/home/page.tsx",
                                                                lineNumber: 308,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "jsx-4e0a69bc4739f7a0" + " " + "grid grid-cols-2 gap-2 pt-3 border-t border-green-500/10",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "jsx-4e0a69bc4739f7a0" + " " + "bg-green-950/50 rounded-lg p-2",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                className: "jsx-4e0a69bc4739f7a0" + " " + "flex items-center gap-1 mb-1",
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                        className: "jsx-4e0a69bc4739f7a0" + " " + "text-sm",
                                                                                        children: "🌡️"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/app/home/page.tsx",
                                                                                        lineNumber: 338,
                                                                                        columnNumber: 27
                                                                                    }, this),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                        className: "jsx-4e0a69bc4739f7a0" + " " + "text-white/50 text-xs",
                                                                                        children: "Temp"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/app/home/page.tsx",
                                                                                        lineNumber: 339,
                                                                                        columnNumber: 27
                                                                                    }, this)
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/app/home/page.tsx",
                                                                                lineNumber: 337,
                                                                                columnNumber: 25
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                className: "jsx-4e0a69bc4739f7a0" + " " + "text-white font-bold text-sm",
                                                                                children: [
                                                                                    field.temperature.toFixed(1),
                                                                                    "°C"
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/app/home/page.tsx",
                                                                                lineNumber: 341,
                                                                                columnNumber: 25
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/app/home/page.tsx",
                                                                        lineNumber: 336,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "jsx-4e0a69bc4739f7a0" + " " + "bg-green-950/50 rounded-lg p-2",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                className: "jsx-4e0a69bc4739f7a0" + " " + "flex items-center gap-1 mb-1",
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                        className: "jsx-4e0a69bc4739f7a0" + " " + "text-sm",
                                                                                        children: "⚗️"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/app/home/page.tsx",
                                                                                        lineNumber: 346,
                                                                                        columnNumber: 27
                                                                                    }, this),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                        className: "jsx-4e0a69bc4739f7a0" + " " + "text-white/50 text-xs",
                                                                                        children: "pH"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/app/home/page.tsx",
                                                                                        lineNumber: 347,
                                                                                        columnNumber: 27
                                                                                    }, this)
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/app/home/page.tsx",
                                                                                lineNumber: 345,
                                                                                columnNumber: 25
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                className: "jsx-4e0a69bc4739f7a0" + " " + "text-white font-bold text-sm",
                                                                                children: field.ph.toFixed(1)
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/app/home/page.tsx",
                                                                                lineNumber: 349,
                                                                                columnNumber: 25
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/app/home/page.tsx",
                                                                        lineNumber: 344,
                                                                        columnNumber: 23
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/home/page.tsx",
                                                                lineNumber: 335,
                                                                columnNumber: 21
                                                            }, this),
                                                            field.isLive && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "jsx-4e0a69bc4739f7a0" + " " + "mt-3 pt-3 border-t border-cyan-500/10",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "jsx-4e0a69bc4739f7a0" + " " + "flex items-center justify-between bg-cyan-950/30 rounded-lg p-2",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "jsx-4e0a69bc4739f7a0" + " " + "flex items-center gap-2",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                    className: "jsx-4e0a69bc4739f7a0" + " " + "text-sm",
                                                                                    children: "💧"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/app/home/page.tsx",
                                                                                    lineNumber: 358,
                                                                                    columnNumber: 29
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                    className: "jsx-4e0a69bc4739f7a0" + " " + "text-white/70 text-xs",
                                                                                    children: "Pump"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/app/home/page.tsx",
                                                                                    lineNumber: 359,
                                                                                    columnNumber: 29
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/app/home/page.tsx",
                                                                            lineNumber: 357,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "jsx-4e0a69bc4739f7a0" + " " + `text-xs font-bold px-2 py-1 rounded ${pumpStatus ? 'bg-green-500/20 text-green-300 border border-green-500/30' : 'bg-gray-500/20 text-gray-300 border border-gray-500/30'}`,
                                                                            children: pumpStatus ? 'ON' : 'OFF'
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/home/page.tsx",
                                                                            lineNumber: 361,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/app/home/page.tsx",
                                                                    lineNumber: 356,
                                                                    columnNumber: 25
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/home/page.tsx",
                                                                lineNumber: 355,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, idx, true, {
                                                        fileName: "[project]/app/home/page.tsx",
                                                        lineNumber: 287,
                                                        columnNumber: 19
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/app/home/page.tsx",
                                                lineNumber: 285,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/home/page.tsx",
                                        lineNumber: 276,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/home/page.tsx",
                                lineNumber: 233,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    animationDelay: "0.1s"
                                },
                                className: "jsx-4e0a69bc4739f7a0" + " " + "lg:col-span-3 space-y-6 animate-slideUp",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>router.push('/contact'),
                                        className: "jsx-4e0a69bc4739f7a0" + " " + "group w-full bg-gradient-to-br from-purple-600/30 to-pink-600/30 hover:from-purple-600/40 hover:to-pink-600/40 rounded-2xl p-6 border-2 border-purple-500/40 hover:border-purple-400/60 text-center transition-all duration-500 hover:scale-105 transform hover:shadow-2xl hover:shadow-purple-500/30 relative overflow-hidden",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "jsx-4e0a69bc4739f7a0" + " " + "absolute inset-0 bg-gradient-to-br from-purple-400/0 to-pink-400/0 group-hover:from-purple-400/10 group-hover:to-pink-400/10 transition-all duration-500"
                                            }, void 0, false, {
                                                fileName: "[project]/app/home/page.tsx",
                                                lineNumber: 384,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "jsx-4e0a69bc4739f7a0" + " " + "relative",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-4e0a69bc4739f7a0" + " " + "text-6xl mb-4 group-hover:scale-110 transition-transform duration-500 group-hover:rotate-12",
                                                        children: "💬"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/home/page.tsx",
                                                        lineNumber: 386,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: "jsx-4e0a69bc4739f7a0" + " " + "text-2xl font-bold text-white mb-2",
                                                        children: "Contact Us"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/home/page.tsx",
                                                        lineNumber: 387,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "jsx-4e0a69bc4739f7a0" + " " + "text-purple-200 text-sm mb-4",
                                                        children: "Get in touch with our experts"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/home/page.tsx",
                                                        lineNumber: 388,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-4e0a69bc4739f7a0" + " " + "flex items-center justify-center gap-2 text-purple-300 font-semibold text-sm",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "jsx-4e0a69bc4739f7a0",
                                                                children: "Connect"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/home/page.tsx",
                                                                lineNumber: 390,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                fill: "none",
                                                                stroke: "currentColor",
                                                                viewBox: "0 0 24 24",
                                                                className: "jsx-4e0a69bc4739f7a0" + " " + "w-4 h-4 group-hover:translate-x-1 transition-transform",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                    strokeLinecap: "round",
                                                                    strokeLinejoin: "round",
                                                                    strokeWidth: "2",
                                                                    d: "M9 5l7 7-7 7",
                                                                    className: "jsx-4e0a69bc4739f7a0"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/home/page.tsx",
                                                                    lineNumber: 392,
                                                                    columnNumber: 21
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/home/page.tsx",
                                                                lineNumber: 391,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/home/page.tsx",
                                                        lineNumber: 389,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/home/page.tsx",
                                                lineNumber: 385,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/home/page.tsx",
                                        lineNumber: 380,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>router.push('/prices'),
                                        className: "jsx-4e0a69bc4739f7a0" + " " + "group w-full bg-gradient-to-br from-yellow-600/30 to-orange-600/30 hover:from-yellow-600/40 hover:to-orange-600/40 rounded-2xl p-6 border-2 border-yellow-500/40 hover:border-yellow-400/60 text-center transition-all duration-500 hover:scale-105 transform hover:shadow-2xl hover:shadow-yellow-500/30 relative overflow-hidden",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "jsx-4e0a69bc4739f7a0" + " " + "absolute inset-0 bg-gradient-to-br from-yellow-400/0 to-orange-400/0 group-hover:from-yellow-400/10 group-hover:to-orange-400/10 transition-all duration-500"
                                            }, void 0, false, {
                                                fileName: "[project]/app/home/page.tsx",
                                                lineNumber: 403,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "jsx-4e0a69bc4739f7a0" + " " + "relative",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-4e0a69bc4739f7a0" + " " + "text-6xl mb-4 group-hover:scale-110 transition-transform duration-500 group-hover:rotate-12",
                                                        children: "💰"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/home/page.tsx",
                                                        lineNumber: 405,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: "jsx-4e0a69bc4739f7a0" + " " + "text-2xl font-bold text-white mb-2",
                                                        children: "Crop Prices"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/home/page.tsx",
                                                        lineNumber: 406,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "jsx-4e0a69bc4739f7a0" + " " + "text-yellow-200 text-sm mb-4",
                                                        children: "Live market rates across India"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/home/page.tsx",
                                                        lineNumber: 407,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-4e0a69bc4739f7a0" + " " + "flex items-center justify-center gap-2 text-yellow-300 font-semibold text-sm",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "jsx-4e0a69bc4739f7a0",
                                                                children: "View Prices"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/home/page.tsx",
                                                                lineNumber: 409,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                fill: "none",
                                                                stroke: "currentColor",
                                                                viewBox: "0 0 24 24",
                                                                className: "jsx-4e0a69bc4739f7a0" + " " + "w-4 h-4 group-hover:translate-x-1 transition-transform",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                    strokeLinecap: "round",
                                                                    strokeLinejoin: "round",
                                                                    strokeWidth: "2",
                                                                    d: "M9 5l7 7-7 7",
                                                                    className: "jsx-4e0a69bc4739f7a0"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/home/page.tsx",
                                                                    lineNumber: 411,
                                                                    columnNumber: 21
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/home/page.tsx",
                                                                lineNumber: 410,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/home/page.tsx",
                                                        lineNumber: 408,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/home/page.tsx",
                                                lineNumber: 404,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/home/page.tsx",
                                        lineNumber: 399,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "jsx-4e0a69bc4739f7a0" + " " + "bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-green-500/20",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                className: "jsx-4e0a69bc4739f7a0" + " " + "text-lg font-semibold text-white mb-4 flex items-center gap-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                        fill: "none",
                                                        stroke: "currentColor",
                                                        viewBox: "0 0 24 24",
                                                        className: "jsx-4e0a69bc4739f7a0" + " " + "w-5 h-5 text-green-400",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                            strokeLinecap: "round",
                                                            strokeLinejoin: "round",
                                                            strokeWidth: "2",
                                                            d: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
                                                            className: "jsx-4e0a69bc4739f7a0"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/home/page.tsx",
                                                            lineNumber: 421,
                                                            columnNumber: 19
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/home/page.tsx",
                                                        lineNumber: 420,
                                                        columnNumber: 17
                                                    }, this),
                                                    "Quick Stats"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/home/page.tsx",
                                                lineNumber: 419,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "jsx-4e0a69bc4739f7a0" + " " + "space-y-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-4e0a69bc4739f7a0" + " " + "flex justify-between items-center p-3 bg-green-950/50 rounded-lg",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "jsx-4e0a69bc4739f7a0" + " " + "text-green-300 text-sm",
                                                                children: "Active Fields"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/home/page.tsx",
                                                                lineNumber: 427,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "jsx-4e0a69bc4739f7a0" + " " + "text-white font-bold text-lg",
                                                                children: soilData.length
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/home/page.tsx",
                                                                lineNumber: 428,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/home/page.tsx",
                                                        lineNumber: 426,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-4e0a69bc4739f7a0" + " " + "flex justify-between items-center p-3 bg-green-950/50 rounded-lg",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "jsx-4e0a69bc4739f7a0" + " " + "text-green-300 text-sm",
                                                                children: "Avg Moisture"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/home/page.tsx",
                                                                lineNumber: 431,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "jsx-4e0a69bc4739f7a0" + " " + "text-white font-bold text-lg",
                                                                children: [
                                                                    (soilData.reduce((sum, f)=>sum + f.moisture, 0) / soilData.length).toFixed(1),
                                                                    "%"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/home/page.tsx",
                                                                lineNumber: 432,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/home/page.tsx",
                                                        lineNumber: 430,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-4e0a69bc4739f7a0" + " " + "flex justify-between items-center p-3 bg-green-950/50 rounded-lg",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "jsx-4e0a69bc4739f7a0" + " " + "text-green-300 text-sm",
                                                                children: "Avg Temp"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/home/page.tsx",
                                                                lineNumber: 437,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "jsx-4e0a69bc4739f7a0" + " " + "text-white font-bold text-lg",
                                                                children: [
                                                                    (soilData.reduce((sum, f)=>sum + f.temperature, 0) / soilData.length).toFixed(1),
                                                                    "°C"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/home/page.tsx",
                                                                lineNumber: 438,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/home/page.tsx",
                                                        lineNumber: 436,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/home/page.tsx",
                                                lineNumber: 425,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/home/page.tsx",
                                        lineNumber: 418,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/home/page.tsx",
                                lineNumber: 378,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/home/page.tsx",
                        lineNumber: 231,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/home/page.tsx",
                lineNumber: 223,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                id: "4e0a69bc4739f7a0",
                children: "@keyframes fadeIn{0%{opacity:0;transform:translateY(-20px)}to{opacity:1;transform:translateY(0)}}@keyframes slideUp{0%{opacity:0;transform:translateY(30px)}to{opacity:1;transform:translateY(0)}}@keyframes countUp{0%{opacity:.5;transform:scale(.8)}to{opacity:1;transform:scale(1)}}.animate-fadeIn.jsx-4e0a69bc4739f7a0{animation:.6s ease-out fadeIn}.animate-slideUp.jsx-4e0a69bc4739f7a0{animation:.6s ease-out slideUp}.animate-countUp.jsx-4e0a69bc4739f7a0{animation:.3s ease-out countUp}"
            }, void 0, false, void 0, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/home/page.tsx",
        lineNumber: 170,
        columnNumber: 5
    }, this);
} // "use client"
 // import { useState, useEffect } from "react"
 // import { useRouter } from "next/navigation"
 // type SoilData = {
 //   location: string
 //   moisture: number
 //   temperature: number
 //   ph: number
 //   isLive?: boolean
 // }
 // type ESP32Data = {
 //   raw: number
 //   percentage: number
 //   pump: boolean
 // }
 // export default function HomePage() {
 //   const router = useRouter()
 //   const [isAuthenticated, setIsAuthenticated] = useState(false)
 //   const [loading, setLoading] = useState(true)
 //   // ESP32 Configuration
 //   const ESP32_IP = "192.168.1.100" // Replace with your ESP32 IP address
 //   const ESP32_API = `http://${ESP32_IP}/moisture`
 //   // Dashboard states
 //   const [soilData, setSoilData] = useState<SoilData[]>([
 //     { location: "Field A (Live)", moisture: 0, temperature: 24, ph: 6.5, isLive: true },
 //     { location: "Field B", moisture: 38, temperature: 26, ph: 6.8, isLive: false },
 //     { location: "Field C", moisture: 52, temperature: 23, ph: 7.0, isLive: false },
 //     { location: "Field D", moisture: 41, temperature: 25, ph: 6.6, isLive: false }
 //   ])
 //   const [esp32Status, setEsp32Status] = useState<"connected" | "disconnected" | "connecting">("connecting")
 //   const [pumpStatus, setPumpStatus] = useState(false)
 //   // Check authentication
 //   useEffect(() => {
 //     const authStatus = sessionStorage.getItem("isAuthenticated")
 //     if (authStatus === "true") {
 //       setIsAuthenticated(true)
 //     } else {
 //       router.push("/login")
 //     }
 //     setLoading(false)
 //   }, [router])
 //   // Fetch ESP32 Data
 //   const fetchESP32Data = async () => {
 //     try {
 //       const response = await fetch(ESP32_API, {
 //         method: 'GET',
 //         mode: 'cors',
 //         headers: {
 //           'Accept': 'application/json',
 //         }
 //       })
 //       if (response.ok) {
 //         const data: ESP32Data = await response.json()
 //         setSoilData(prev => prev.map((field, index) => {
 //           if (index === 0) { // Update first field with live data
 //             return {
 //               ...field,
 //               moisture: data.percentage,
 //             }
 //           }
 //           return field
 //         }))
 //         setPumpStatus(data.pump)
 //         setEsp32Status("connected")
 //       } else {
 //         setEsp32Status("disconnected")
 //       }
 //     } catch (error) {
 //       console.error("ESP32 connection error:", error)
 //       setEsp32Status("disconnected")
 //     }
 //   }
 //   // Live ESP32 data updates
 //   useEffect(() => {
 //     if (!isAuthenticated) return
 //     // Initial fetch
 //     fetchESP32Data()
 //     // Fetch every 2 seconds
 //     const esp32Interval = setInterval(fetchESP32Data, 2000)
 //     return () => clearInterval(esp32Interval)
 //   }, [isAuthenticated])
 //   // Simulated data updates for other fields
 //   useEffect(() => {
 //     if (!isAuthenticated) return
 //     const interval = setInterval(() => {
 //       setSoilData(prev => prev.map((field, index) => {
 //         if (index === 0) return field // Skip live field
 //         return {
 //           ...field,
 //           moisture: Math.max(20, Math.min(80, field.moisture + (Math.random() - 0.5) * 4)),
 //           temperature: Math.max(18, Math.min(35, field.temperature + (Math.random() - 0.5) * 2)),
 //           ph: Math.max(5.5, Math.min(8.0, field.ph + (Math.random() - 0.5) * 0.1))
 //         }
 //       }))
 //     }, 3000)
 //     return () => clearInterval(interval)
 //   }, [isAuthenticated])
 //   const handleLogout = () => {
 //     sessionStorage.removeItem("isAuthenticated")
 //     router.push("/login")
 //   }
 //   const getMoistureColor = (moisture: number) => {
 //     if (moisture < 30) return "text-red-400"
 //     if (moisture < 45) return "text-yellow-400"
 //     return "text-green-400"
 //   }
 //   const getMoistureStatus = (moisture: number) => {
 //     if (moisture < 30) return "Low"
 //     if (moisture < 45) return "Moderate"
 //     return "Optimal"
 //   }
 //   const getStatusColor = () => {
 //     switch(esp32Status) {
 //       case "connected": return "bg-green-400"
 //       case "connecting": return "bg-yellow-400"
 //       case "disconnected": return "bg-red-400"
 //     }
 //   }
 //   const getStatusText = () => {
 //     switch(esp32Status) {
 //       case "connected": return "ESP32 Connected"
 //       case "connecting": return "Connecting..."
 //       case "disconnected": return "ESP32 Offline"
 //     }
 //   }
 //   if (loading) {
 //     return (
 //       <div className="min-h-screen bg-gradient-to-br from-green-950 via-green-900 to-green-950 flex items-center justify-center">
 //         <div className="text-center">
 //           <svg className="animate-spin h-12 w-12 text-green-400 mx-auto mb-4" viewBox="0 0 24 24">
 //             <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
 //             <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
 //           </svg>
 //           <p className="text-green-300">Loading...</p>
 //         </div>
 //       </div>
 //     )
 //   }
 //   if (!isAuthenticated) {
 //     return null
 //   }
 //   return (
 //     <div className="min-h-screen bg-gradient-to-br from-green-950 via-green-900 to-green-950">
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
 //           <div className="flex items-center gap-3">
 //             {/* ESP32 Status Indicator */}
 //             <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-green-500/20">
 //               <div className={`w-2 h-2 rounded-full ${getStatusColor()} ${esp32Status === 'connecting' ? 'animate-pulse' : ''}`}></div>
 //               <span className="text-xs text-green-300">{getStatusText()}</span>
 //             </div>
 //             {/* Information Icon */}
 //             <button
 //               onClick={() => router.push('/info')}
 //               className="p-3 rounded-lg bg-blue-500/20 hover:bg-blue-500/30 text-blue-200 border border-blue-500/30 transition-all hover:scale-110 transform duration-300 group relative"
 //               title="Information"
 //             >
 //               <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
 //                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
 //               </svg>
 //             </button>
 //             {/* Logout Button */}
 //             <button
 //               onClick={handleLogout}
 //               className="px-4 py-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-200 border border-red-500/30 transition-all flex items-center gap-2 hover:scale-105 transform duration-300"
 //             >
 //               <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
 //                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
 //               </svg>
 //               Logout
 //             </button>
 //           </div>
 //         </div>
 //       </header>
 //       {/* Main Content */}
 //       <main className="relative max-w-7xl mx-auto px-4 py-8 space-y-8">
 //         {/* Welcome Section */}
 //         <div className="text-center mb-8 animate-fadeIn">
 //           <h2 className="text-4xl font-bold text-white mb-3">Welcome to Your Dashboard 🌾</h2>
 //           <p className="text-green-300 text-lg">Real-time soil monitoring and agricultural insights</p>
 //         </div>
 //         {/* Main Grid Layout */}
 //         <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
 //           {/* Left Column - Main Features */}
 //           <div className="lg:col-span-9 space-y-6">
 //             {/* Primary Actions - Disease Detection & Crop Recommendation */}
 //             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-slideUp">
 //               {/* Disease Detection */}
 //               <button
 //                 onClick={() => router.push('/disease')}
 //                 className="group relative bg-gradient-to-br from-green-600/30 to-emerald-600/30 hover:from-green-600/40 hover:to-emerald-600/40 rounded-3xl p-8 border-2 border-green-500/40 hover:border-green-400/60 text-left transition-all duration-500 hover:scale-105 transform hover:shadow-2xl hover:shadow-green-500/30 overflow-hidden"
 //               >
 //                 <div className="absolute top-0 right-0 w-32 h-32 bg-green-400/10 rounded-full blur-3xl group-hover:bg-green-400/20 transition-all duration-500"></div>
 //                 <div className="relative">
 //                   <div className="text-7xl mb-6 group-hover:scale-110 transition-transform duration-500 group-hover:rotate-6">🔬</div>
 //                   <h3 className="text-3xl font-bold text-white mb-3">Disease Detection</h3>
 //                   <p className="text-green-200 text-base mb-6">Upload crop images for AI-powered disease analysis with 94% accuracy</p>
 //                   <div className="flex items-center gap-3 text-green-300 font-semibold">
 //                     <span>Start Detection</span>
 //                     <svg className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
 //                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
 //                     </svg>
 //                   </div>
 //                 </div>
 //               </button>
 //               {/* Crop Recommendation */}
 //               <button
 //                 onClick={() => router.push('/recommendation')}
 //                 className="group relative bg-gradient-to-br from-emerald-600/30 to-green-600/30 hover:from-emerald-600/40 hover:to-green-600/40 rounded-3xl p-8 border-2 border-emerald-500/40 hover:border-emerald-400/60 text-left transition-all duration-500 hover:scale-105 transform hover:shadow-2xl hover:shadow-emerald-500/30 overflow-hidden"
 //               >
 //                 <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-400/10 rounded-full blur-3xl group-hover:bg-emerald-400/20 transition-all duration-500"></div>
 //                 <div className="relative">
 //                   <div className="text-7xl mb-6 group-hover:scale-110 transition-transform duration-500 group-hover:rotate-6">🌾</div>
 //                   <h3 className="text-3xl font-bold text-white mb-3">Crop Recommendation</h3>
 //                   <p className="text-emerald-200 text-base mb-6">Get smart crop suggestions based on soil conditions and climate data</p>
 //                   <div className="flex items-center gap-3 text-emerald-300 font-semibold">
 //                     <span>Get Recommendations</span>
 //                     <svg className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
 //                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
 //                     </svg>
 //                   </div>
 //                 </div>
 //               </button>
 //             </div>
 //             {/* Soil Monitoring Fields */}
 //             <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-green-500/20 animate-slideUp" style={{ animationDelay: "0.2s" }}>
 //               <div className="flex items-center gap-2 mb-6">
 //                 <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
 //                 <h3 className="text-2xl font-semibold text-white">Live Soil Monitoring</h3>
 //                 <span className="ml-auto text-xs text-green-400 bg-green-500/10 px-3 py-1 rounded-full border border-green-500/20">
 //                   Updates every 2s
 //                 </span>
 //               </div>
 //               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
 //                 {soilData.map((field, idx) => (
 //                   <div 
 //                     key={idx} 
 //                     className={`group bg-gradient-to-br from-green-950/80 to-green-900/50 rounded-xl p-4 border transition-all hover:scale-105 transform duration-300 shadow-lg hover:shadow-xl cursor-pointer ${
 //                       field.isLive 
 //                         ? 'border-cyan-500/40 hover:border-cyan-400/60 ring-2 ring-cyan-500/20' 
 //                         : 'border-green-500/20 hover:border-green-500/40'
 //                     }`}
 //                   >
 //                     <div className="flex items-center justify-between mb-3">
 //                       <div className="flex items-center gap-2">
 //                         <h4 className="text-green-300 font-semibold">{field.location}</h4>
 //                         {field.isLive && (
 //                           <span className="text-xs bg-cyan-500/20 text-cyan-300 px-2 py-0.5 rounded-full border border-cyan-500/30 animate-pulse">
 //                             LIVE
 //                           </span>
 //                         )}
 //                       </div>
 //                       <div className={`w-2 h-2 rounded-full ${field.isLive ? 'bg-cyan-400' : 'bg-green-400'} animate-pulse`}></div>
 //                     </div>
 //                     {/* Moisture Level */}
 //                     <div className="space-y-2 mb-3">
 //                       <div className="flex justify-between items-center">
 //                         <span className="text-white/60 text-xs">Moisture</span>
 //                         <span className={`text-lg font-bold ${getMoistureColor(field.moisture)} animate-countUp`}>
 //                           {field.moisture.toFixed(1)}%
 //                         </span>
 //                       </div>
 //                       <div className="w-full bg-green-950 rounded-full h-2 overflow-hidden">
 //                         <div 
 //                           className={`h-2 rounded-full transition-all duration-500 relative ${
 //                             field.isLive 
 //                               ? 'bg-gradient-to-r from-cyan-600 via-cyan-500 to-blue-400'
 //                               : 'bg-gradient-to-r from-green-600 via-green-500 to-emerald-400'
 //                           }`}
 //                           style={{ width: `${field.moisture}%` }}
 //                         >
 //                           <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
 //                         </div>
 //                       </div>
 //                       <div className="text-xs text-white/50">
 //                         {getMoistureStatus(field.moisture)}
 //                       </div>
 //                     </div>
 //                     {/* Metrics */}
 //                     <div className="grid grid-cols-2 gap-2 pt-3 border-t border-green-500/10">
 //                       <div className="bg-green-950/50 rounded-lg p-2">
 //                         <div className="flex items-center gap-1 mb-1">
 //                           <span className="text-sm">🌡️</span>
 //                           <span className="text-white/50 text-xs">Temp</span>
 //                         </div>
 //                         <p className="text-white font-bold text-sm">{field.temperature.toFixed(1)}°C</p>
 //                       </div>
 //                       <div className="bg-green-950/50 rounded-lg p-2">
 //                         <div className="flex items-center gap-1 mb-1">
 //                           <span className="text-sm">⚗️</span>
 //                           <span className="text-white/50 text-xs">pH</span>
 //                         </div>
 //                         <p className="text-white font-bold text-sm">{field.ph.toFixed(1)}</p>
 //                       </div>
 //                     </div>
 //                     {/* Pump Status for Live Field */}
 //                     {field.isLive && (
 //                       <div className="mt-3 pt-3 border-t border-cyan-500/10">
 //                         <div className="flex items-center justify-between bg-cyan-950/30 rounded-lg p-2">
 //                           <div className="flex items-center gap-2">
 //                             <span className="text-sm">💧</span>
 //                             <span className="text-white/70 text-xs">Pump</span>
 //                           </div>
 //                           <span className={`text-xs font-bold px-2 py-1 rounded ${
 //                             pumpStatus 
 //                               ? 'bg-green-500/20 text-green-300 border border-green-500/30' 
 //                               : 'bg-gray-500/20 text-gray-300 border border-gray-500/30'
 //                           }`}>
 //                             {pumpStatus ? 'ON' : 'OFF'}
 //                           </span>
 //                         </div>
 //                       </div>
 //                     )}
 //                   </div>
 //                 ))}
 //               </div>
 //             </div>
 //           </div>
 //           {/* Right Sidebar - Contact & Prices */}
 //           <div className="lg:col-span-3 space-y-6 animate-slideUp" style={{ animationDelay: "0.1s" }}>
 //             {/* Contact Us */}
 //             <button
 //               onClick={() => router.push('/contact')}
 //               className="group w-full bg-gradient-to-br from-purple-600/30 to-pink-600/30 hover:from-purple-600/40 hover:to-pink-600/40 rounded-2xl p-6 border-2 border-purple-500/40 hover:border-purple-400/60 text-center transition-all duration-500 hover:scale-105 transform hover:shadow-2xl hover:shadow-purple-500/30 relative overflow-hidden"
 //             >
 //               <div className="absolute inset-0 bg-gradient-to-br from-purple-400/0 to-pink-400/0 group-hover:from-purple-400/10 group-hover:to-pink-400/10 transition-all duration-500"></div>
 //               <div className="relative">
 //                 <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-500 group-hover:rotate-12">💬</div>
 //                 <h3 className="text-2xl font-bold text-white mb-2">Contact Us</h3>
 //                 <p className="text-purple-200 text-sm mb-4">Get in touch with our experts</p>
 //                 <div className="flex items-center justify-center gap-2 text-purple-300 font-semibold text-sm">
 //                   <span>Connect</span>
 //                   <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
 //                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
 //                   </svg>
 //                 </div>
 //               </div>
 //             </button>
 //             {/* Crop Prices */}
 //             <button
 //               onClick={() => router.push('/prices')}
 //               className="group w-full bg-gradient-to-br from-yellow-600/30 to-orange-600/30 hover:from-yellow-600/40 hover:to-orange-600/40 rounded-2xl p-6 border-2 border-yellow-500/40 hover:border-yellow-400/60 text-center transition-all duration-500 hover:scale-105 transform hover:shadow-2xl hover:shadow-yellow-500/30 relative overflow-hidden"
 //             >
 //               <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/0 to-orange-400/0 group-hover:from-yellow-400/10 group-hover:to-orange-400/10 transition-all duration-500"></div>
 //               <div className="relative">
 //                 <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-500 group-hover:rotate-12">💰</div>
 //                 <h3 className="text-2xl font-bold text-white mb-2">Crop Prices</h3>
 //                 <p className="text-yellow-200 text-sm mb-4">Live market rates across India</p>
 //                 <div className="flex items-center justify-center gap-2 text-yellow-300 font-semibold text-sm">
 //                   <span>View Prices</span>
 //                   <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
 //                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
 //                   </svg>
 //                 </div>
 //               </div>
 //             </button>
 //             {/* Quick Stats */}
 //             <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-green-500/20">
 //               <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
 //                 <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
 //                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
 //                 </svg>
 //                 Quick Stats
 //               </h4>
 //               <div className="space-y-3">
 //                 <div className="flex justify-between items-center p-3 bg-green-950/50 rounded-lg">
 //                   <span className="text-green-300 text-sm">Active Fields</span>
 //                   <span className="text-white font-bold text-lg">{soilData.length}</span>
 //                 </div>
 //                 <div className="flex justify-between items-center p-3 bg-green-950/50 rounded-lg">
 //                   <span className="text-green-300 text-sm">Avg Moisture</span>
 //                   <span className="text-white font-bold text-lg">
 //                     {(soilData.reduce((sum, f) => sum + f.moisture, 0) / soilData.length).toFixed(1)}%
 //                   </span>
 //                 </div>
 //                 <div className="flex justify-between items-center p-3 bg-green-950/50 rounded-lg">
 //                   <span className="text-green-300 text-sm">Avg Temp</span>
 //                   <span className="text-white font-bold text-lg">
 //                     {(soilData.reduce((sum, f) => sum + f.temperature, 0) / soilData.length).toFixed(1)}°C
 //                   </span>
 //                 </div>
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
 //         @keyframes slideUp {
 //           from {
 //             opacity: 0;
 //             transform: translateY(30px);
 //           }
 //           to {
 //             opacity: 1;
 //             transform: translateY(0);
 //           }
 //         }
 //         @keyframes countUp {
 //           from {
 //             transform: scale(0.8);
 //             opacity: 0.5;
 //           }
 //           to {
 //             transform: scale(1);
 //             opacity: 1;
 //           }
 //         }
 //         .animate-fadeIn {
 //           animation: fadeIn 0.6s ease-out;
 //         }
 //         .animate-slideUp {
 //           animation: slideUp 0.6s ease-out;
 //         }
 //         .animate-countUp {
 //           animation: countUp 0.3s ease-out;
 //         }
 //       `}</style>
 //     </div>
 //   )
 // }
 // // "use client"
 // // import { useState, useEffect } from "react"
 // // import { useRouter } from "next/navigation"
 // // type SoilData = {
 // //   location: string
 // //   moisture: number
 // //   temperature: number
 // //   ph: number
 // // }
 // // export default function HomePage() {
 // //   const router = useRouter()
 // //   const [isAuthenticated, setIsAuthenticated] = useState(false)
 // //   const [loading, setLoading] = useState(true)
 // //   // Dashboard states
 // //   const [soilData, setSoilData] = useState<SoilData[]>([
 // //     { location: "Field A", moisture: 45, temperature: 24, ph: 6.5 },
 // //     { location: "Field B", moisture: 38, temperature: 26, ph: 6.8 },
 // //     { location: "Field C", moisture: 52, temperature: 23, ph: 7.0 },
 // //     { location: "Field D", moisture: 41, temperature: 25, ph: 6.6 }
 // //   ])
 // //   // Check authentication
 // //   useEffect(() => {
 // //     const authStatus = sessionStorage.getItem("isAuthenticated")
 // //     if (authStatus === "true") {
 // //       setIsAuthenticated(true)
 // //     } else {
 // //       router.push("/login")
 // //     }
 // //     setLoading(false)
 // //   }, [router])
 // //   // Live data updates
 // //   useEffect(() => {
 // //     if (!isAuthenticated) return
 // //     const interval = setInterval(() => {
 // //       setSoilData(prev => prev.map(field => ({
 // //         ...field,
 // //         moisture: Math.max(20, Math.min(80, field.moisture + (Math.random() - 0.5) * 4)),
 // //         temperature: Math.max(18, Math.min(35, field.temperature + (Math.random() - 0.5) * 2)),
 // //         ph: Math.max(5.5, Math.min(8.0, field.ph + (Math.random() - 0.5) * 0.1))
 // //       })))
 // //     }, 3000)
 // //     return () => clearInterval(interval)
 // //   }, [isAuthenticated])
 // //   const handleLogout = () => {
 // //     sessionStorage.removeItem("isAuthenticated")
 // //     router.push("/login")
 // //   }
 // //   const getMoistureColor = (moisture: number) => {
 // //     if (moisture < 30) return "text-red-400"
 // //     if (moisture < 45) return "text-yellow-400"
 // //     return "text-green-400"
 // //   }
 // //   const getMoistureStatus = (moisture: number) => {
 // //     if (moisture < 30) return "Low"
 // //     if (moisture < 45) return "Moderate"
 // //     return "Optimal"
 // //   }
 // //   if (loading) {
 // //     return (
 // //       <div className="min-h-screen bg-gradient-to-br from-green-950 via-green-900 to-green-950 flex items-center justify-center">
 // //         <div className="text-center">
 // //           <svg className="animate-spin h-12 w-12 text-green-400 mx-auto mb-4" viewBox="0 0 24 24">
 // //             <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
 // //             <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
 // //           </svg>
 // //           <p className="text-green-300">Loading...</p>
 // //         </div>
 // //       </div>
 // //     )
 // //   }
 // //   if (!isAuthenticated) {
 // //     return null
 // //   }
 // //   return (
 // //     <div className="min-h-screen bg-gradient-to-br from-green-950 via-green-900 to-green-950">
 // //       <div className="absolute inset-0 overflow-hidden pointer-events-none">
 // //         <div className="absolute top-20 left-10 w-72 h-72 bg-green-500/5 rounded-full blur-3xl animate-pulse"></div>
 // //         <div className="absolute bottom-20 right-10 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }}></div>
 // //       </div>
 // //       {/* Header */}
 // //       <header className="sticky top-0 z-50 bg-green-950/80 backdrop-blur-lg border-b border-green-500/20">
 // //         <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
 // //           <div className="flex items-center gap-3">
 // //             <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
 // //               <svg className="w-6 h-6 text-white" viewBox="0 0 100 100" fill="none">
 // //                 <path d="M50 80 Q50 60 35 50 Q20 40 25 25" stroke="currentColor" strokeWidth="4" />
 // //                 <path d="M50 80 Q50 60 65 50 Q80 40 75 25" stroke="currentColor" strokeWidth="4" />
 // //                 <circle cx="50" cy="82" r="8" fill="currentColor" />
 // //               </svg>
 // //             </div>
 // //             <h1 className="text-2xl font-bold text-white">AgriSense</h1>
 // //           </div>
 // //           <div className="flex items-center gap-3">
 // //             {/* Information Icon */}
 // //             <button
 // //               onClick={() => router.push('/info')}
 // //               className="p-3 rounded-lg bg-blue-500/20 hover:bg-blue-500/30 text-blue-200 border border-blue-500/30 transition-all hover:scale-110 transform duration-300 group relative"
 // //               title="Information"
 // //             >
 // //               <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
 // //                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
 // //               </svg>
 // //               <span className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
 // //                 Information
 // //               </span>
 // //             </button>
 // //             {/* Logout Button */}
 // //             <button
 // //               onClick={handleLogout}
 // //               className="px-4 py-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-200 border border-red-500/30 transition-all flex items-center gap-2 hover:scale-105 transform duration-300"
 // //             >
 // //               <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
 // //                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
 // //               </svg>
 // //               Logout
 // //             </button>
 // //           </div>
 // //         </div>
 // //       </header>
 // //       {/* Main Content */}
 // //       <main className="relative max-w-7xl mx-auto px-4 py-8 space-y-8">
 // //         {/* Welcome Section */}
 // //         <div className="text-center mb-8 animate-fadeIn">
 // //           <h2 className="text-4xl font-bold text-white mb-3">Welcome to Your Dashboard 🌾</h2>
 // //           <p className="text-green-300 text-lg">Real-time soil monitoring and agricultural insights</p>
 // //         </div>
 // //         {/* Main Grid Layout */}
 // //         <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
 // //           {/* Left Column - Main Features */}
 // //           <div className="lg:col-span-9 space-y-6">
 // //             {/* Primary Actions - Disease Detection & Crop Recommendation */}
 // //             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-slideUp">
 // //               {/* Disease Detection */}
 // //               <button
 // //                 onClick={() => router.push('/disease')}
 // //                 className="group relative bg-gradient-to-br from-green-600/30 to-emerald-600/30 hover:from-green-600/40 hover:to-emerald-600/40 rounded-3xl p-8 border-2 border-green-500/40 hover:border-green-400/60 text-left transition-all duration-500 hover:scale-105 transform hover:shadow-2xl hover:shadow-green-500/30 overflow-hidden"
 // //               >
 // //                 <div className="absolute top-0 right-0 w-32 h-32 bg-green-400/10 rounded-full blur-3xl group-hover:bg-green-400/20 transition-all duration-500"></div>
 // //                 <div className="relative">
 // //                   <div className="text-7xl mb-6 group-hover:scale-110 transition-transform duration-500 group-hover:rotate-6">🔬</div>
 // //                   <h3 className="text-3xl font-bold text-white mb-3">Disease Detection</h3>
 // //                   <p className="text-green-200 text-base mb-6">Upload crop images for AI-powered disease analysis with 94% accuracy</p>
 // //                   <div className="flex items-center gap-3 text-green-300 font-semibold">
 // //                     <span>Start Detection</span>
 // //                     <svg className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
 // //                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
 // //                     </svg>
 // //                   </div>
 // //                 </div>
 // //               </button>
 // //               {/* Crop Recommendation */}
 // //               <button
 // //                 onClick={() => router.push('/recommendation')}
 // //                 className="group relative bg-gradient-to-br from-emerald-600/30 to-green-600/30 hover:from-emerald-600/40 hover:to-green-600/40 rounded-3xl p-8 border-2 border-emerald-500/40 hover:border-emerald-400/60 text-left transition-all duration-500 hover:scale-105 transform hover:shadow-2xl hover:shadow-emerald-500/30 overflow-hidden"
 // //               >
 // //                 <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-400/10 rounded-full blur-3xl group-hover:bg-emerald-400/20 transition-all duration-500"></div>
 // //                 <div className="relative">
 // //                   <div className="text-7xl mb-6 group-hover:scale-110 transition-transform duration-500 group-hover:rotate-6">🌾</div>
 // //                   <h3 className="text-3xl font-bold text-white mb-3">Crop Recommendation</h3>
 // //                   <p className="text-emerald-200 text-base mb-6">Get smart crop suggestions based on soil conditions and climate data</p>
 // //                   <div className="flex items-center gap-3 text-emerald-300 font-semibold">
 // //                     <span>Get Recommendations</span>
 // //                     <svg className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
 // //                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
 // //                     </svg>
 // //                   </div>
 // //                 </div>
 // //               </button>
 // //             </div>
 // //             {/* Soil Monitoring Fields */}
 // //             <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-green-500/20 animate-slideUp" style={{ animationDelay: "0.2s" }}>
 // //               <div className="flex items-center gap-2 mb-6">
 // //                 <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
 // //                 <h3 className="text-2xl font-semibold text-white">Live Soil Monitoring</h3>
 // //                 <span className="ml-auto text-xs text-green-400 bg-green-500/10 px-3 py-1 rounded-full border border-green-500/20">
 // //                   Updates every 3s
 // //                 </span>
 // //               </div>
 // //               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
 // //                 {soilData.map((field, idx) => (
 // //                   <div 
 // //                     key={idx} 
 // //                     className="group bg-gradient-to-br from-green-950/80 to-green-900/50 rounded-xl p-4 border border-green-500/20 hover:border-green-500/40 transition-all hover:scale-105 transform duration-300 shadow-lg hover:shadow-xl cursor-pointer"
 // //                   >
 // //                     <div className="flex items-center justify-between mb-3">
 // //                       <h4 className="text-green-300 font-semibold">{field.location}</h4>
 // //                       <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
 // //                     </div>
 // //                     {/* Moisture Level */}
 // //                     <div className="space-y-2 mb-3">
 // //                       <div className="flex justify-between items-center">
 // //                         <span className="text-white/60 text-xs">Moisture</span>
 // //                         <span className={`text-lg font-bold ${getMoistureColor(field.moisture)}`}>
 // //                           {field.moisture.toFixed(1)}%
 // //                         </span>
 // //                       </div>
 // //                       <div className="w-full bg-green-950 rounded-full h-2 overflow-hidden">
 // //                         <div 
 // //                           className="bg-gradient-to-r from-green-600 via-green-500 to-emerald-400 h-2 rounded-full transition-all duration-500 relative"
 // //                           style={{ width: `${field.moisture}%` }}
 // //                         >
 // //                           <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
 // //                         </div>
 // //                       </div>
 // //                       <div className="text-xs text-white/50">
 // //                         {getMoistureStatus(field.moisture)}
 // //                       </div>
 // //                     </div>
 // //                     {/* Metrics */}
 // //                     <div className="grid grid-cols-2 gap-2 pt-3 border-t border-green-500/10">
 // //                       <div className="bg-green-950/50 rounded-lg p-2">
 // //                         <div className="flex items-center gap-1 mb-1">
 // //                           <span className="text-sm">🌡️</span>
 // //                           <span className="text-white/50 text-xs">Temp</span>
 // //                         </div>
 // //                         <p className="text-white font-bold text-sm">{field.temperature.toFixed(1)}°C</p>
 // //                       </div>
 // //                       <div className="bg-green-950/50 rounded-lg p-2">
 // //                         <div className="flex items-center gap-1 mb-1">
 // //                           <span className="text-sm">⚗️</span>
 // //                           <span className="text-white/50 text-xs">pH</span>
 // //                         </div>
 // //                         <p className="text-white font-bold text-sm">{field.ph.toFixed(1)}</p>
 // //                       </div>
 // //                     </div>
 // //                   </div>
 // //                 ))}
 // //               </div>
 // //             </div>
 // //           </div>
 // //           {/* Right Sidebar - Contact & Prices */}
 // //           <div className="lg:col-span-3 space-y-6 animate-slideUp" style={{ animationDelay: "0.1s" }}>
 // //             {/* Contact Us */}
 // //             <button
 // //               onClick={() => router.push('/contact')}
 // //               className="group w-full bg-gradient-to-br from-purple-600/30 to-pink-600/30 hover:from-purple-600/40 hover:to-pink-600/40 rounded-2xl p-6 border-2 border-purple-500/40 hover:border-purple-400/60 text-center transition-all duration-500 hover:scale-105 transform hover:shadow-2xl hover:shadow-purple-500/30 relative overflow-hidden"
 // //             >
 // //               <div className="absolute inset-0 bg-gradient-to-br from-purple-400/0 to-pink-400/0 group-hover:from-purple-400/10 group-hover:to-pink-400/10 transition-all duration-500"></div>
 // //               <div className="relative">
 // //                 <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-500 group-hover:rotate-12">💬</div>
 // //                 <h3 className="text-2xl font-bold text-white mb-2">Contact Us</h3>
 // //                 <p className="text-purple-200 text-sm mb-4">Get in touch with our experts</p>
 // //                 <div className="flex items-center justify-center gap-2 text-purple-300 font-semibold text-sm">
 // //                   <span>Connect</span>
 // //                   <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
 // //                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
 // //                   </svg>
 // //                 </div>
 // //               </div>
 // //             </button>
 // //             {/* Crop Prices - NEW */}
 // //             <button
 // //               onClick={() => router.push('/prices')}
 // //               className="group w-full bg-gradient-to-br from-yellow-600/30 to-orange-600/30 hover:from-yellow-600/40 hover:to-orange-600/40 rounded-2xl p-6 border-2 border-yellow-500/40 hover:border-yellow-400/60 text-center transition-all duration-500 hover:scale-105 transform hover:shadow-2xl hover:shadow-yellow-500/30 relative overflow-hidden"
 // //             >
 // //               <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/0 to-orange-400/0 group-hover:from-yellow-400/10 group-hover:to-orange-400/10 transition-all duration-500"></div>
 // //               <div className="relative">
 // //                 <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-500 group-hover:rotate-12">💰</div>
 // //                 <h3 className="text-2xl font-bold text-white mb-2">Crop Prices</h3>
 // //                 <p className="text-yellow-200 text-sm mb-4">Live market rates across India</p>
 // //                 <div className="flex items-center justify-center gap-2 text-yellow-300 font-semibold text-sm">
 // //                   <span>View Prices</span>
 // //                   <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
 // //                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
 // //                   </svg>
 // //                 </div>
 // //               </div>
 // //             </button>
 // //             {/* Quick Stats */}
 // //             <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-green-500/20">
 // //               <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
 // //                 <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
 // //                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
 // //                 </svg>
 // //                 Quick Stats
 // //               </h4>
 // //               <div className="space-y-3">
 // //                 <div className="flex justify-between items-center p-3 bg-green-950/50 rounded-lg">
 // //                   <span className="text-green-300 text-sm">Active Fields</span>
 // //                   <span className="text-white font-bold text-lg">{soilData.length}</span>
 // //                 </div>
 // //                 <div className="flex justify-between items-center p-3 bg-green-950/50 rounded-lg">
 // //                   <span className="text-green-300 text-sm">Avg Moisture</span>
 // //                   <span className="text-white font-bold text-lg">
 // //                     {(soilData.reduce((sum, f) => sum + f.moisture, 0) / soilData.length).toFixed(1)}%
 // //                   </span>
 // //                 </div>
 // //                 <div className="flex justify-between items-center p-3 bg-green-950/50 rounded-lg">
 // //                   <span className="text-green-300 text-sm">Avg Temp</span>
 // //                   <span className="text-white font-bold text-lg">
 // //                     {(soilData.reduce((sum, f) => sum + f.temperature, 0) / soilData.length).toFixed(1)}°C
 // //                   </span>
 // //                 </div>
 // //               </div>
 // //             </div>
 // //           </div>
 // //         </div>
 // //       </main>
 // //       <style jsx>{`
 // //         @keyframes fadeIn {
 // //           from {
 // //             opacity: 0;
 // //             transform: translateY(-20px);
 // //           }
 // //           to {
 // //             opacity: 1;
 // //             transform: translateY(0);
 // //           }
 // //         }
 // //         @keyframes slideUp {
 // //           from {
 // //             opacity: 0;
 // //             transform: translateY(30px);
 // //           }
 // //           to {
 // //             opacity: 1;
 // //             transform: translateY(0);
 // //           }
 // //         }
 // //         .animate-fadeIn {
 // //           animation: fadeIn 0.6s ease-out;
 // //         }
 // //         .animate-slideUp {
 // //           animation: slideUp 0.6s ease-out;
 // //         }
 // //       `}</style>
 // //     </div>
 // //   )
 // // }
_s(HomePage, "6ob1xEESth8cKgd8wUD2W+P9WjE=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c = HomePage;
var _c;
__turbopack_context__.k.register(_c, "HomePage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=app_home_page_tsx_18acfae5._.js.map