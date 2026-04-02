(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/components/Navbar.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Navbar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LogOut$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/log-out.js [app-client] (ecmascript) <export default as LogOut>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$info$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Info$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/info.js [app-client] (ecmascript) <export default as Info>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-left.js [app-client] (ecmascript) <export default as ArrowLeft>");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function Navbar() {
    _s();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const handleLogout = ()=>{
        sessionStorage.removeItem("isAuthenticated");
        router.push("/login");
    };
    const isHome = pathname === "/home";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "sticky top-0 z-50 bg-green-950/80 backdrop-blur-lg border-b border-green-500/20",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "max-w-7xl mx-auto px-4 py-4 flex items-center justify-between",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: ()=>router.push('/home'),
                    className: "flex items-center gap-3 group transition-transform hover:scale-105",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                className: "w-6 h-6 text-white",
                                viewBox: "0 0 100 100",
                                fill: "none",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: "M50 80 Q50 60 35 50 Q20 40 25 25",
                                        stroke: "currentColor",
                                        strokeWidth: "4"
                                    }, void 0, false, {
                                        fileName: "[project]/components/Navbar.tsx",
                                        lineNumber: 26,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: "M50 80 Q50 60 65 50 Q80 40 75 25",
                                        stroke: "currentColor",
                                        strokeWidth: "4"
                                    }, void 0, false, {
                                        fileName: "[project]/components/Navbar.tsx",
                                        lineNumber: 27,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                        cx: "50",
                                        cy: "82",
                                        r: "8",
                                        fill: "currentColor"
                                    }, void 0, false, {
                                        fileName: "[project]/components/Navbar.tsx",
                                        lineNumber: 28,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/Navbar.tsx",
                                lineNumber: 25,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/Navbar.tsx",
                            lineNumber: 24,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                            className: "text-2xl font-bold text-white",
                            children: "AgriSense"
                        }, void 0, false, {
                            fileName: "[project]/components/Navbar.tsx",
                            lineNumber: 31,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/Navbar.tsx",
                    lineNumber: 20,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center gap-3",
                    children: [
                        !isHome && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>router.back(),
                            className: "px-4 py-2 rounded-lg text-green-300 hover:text-white hover:bg-green-500/10 transition-all flex items-center gap-2 group",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"], {
                                    className: "w-4 h-4 group-hover:-translate-x-1 transition-transform"
                                }, void 0, false, {
                                    fileName: "[project]/components/Navbar.tsx",
                                    lineNumber: 40,
                                    columnNumber: 15
                                }, this),
                                "Back"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/Navbar.tsx",
                            lineNumber: 36,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>router.push('/info'),
                            className: `p-3 rounded-lg ${pathname === '/info' ? 'bg-blue-500/40 text-white border-blue-400' : 'bg-blue-500/20 text-blue-200 border-blue-500/30'} hover:bg-blue-500/30 border transition-all hover:scale-110 transform duration-300`,
                            title: "Information",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$info$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Info$3e$__["Info"], {
                                className: "w-5 h-5"
                            }, void 0, false, {
                                fileName: "[project]/components/Navbar.tsx",
                                lineNumber: 54,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/Navbar.tsx",
                            lineNumber: 45,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: handleLogout,
                            className: "px-4 py-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-200 border border-red-500/30 transition-all flex items-center gap-2 hover:scale-105 transform duration-300",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LogOut$3e$__["LogOut"], {
                                    className: "w-4 h-4"
                                }, void 0, false, {
                                    fileName: "[project]/components/Navbar.tsx",
                                    lineNumber: 61,
                                    columnNumber: 13
                                }, this),
                                "Logout"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/Navbar.tsx",
                            lineNumber: 57,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/Navbar.tsx",
                    lineNumber: 34,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/Navbar.tsx",
            lineNumber: 19,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/Navbar.tsx",
        lineNumber: 18,
        columnNumber: 5
    }, this);
}
_s(Navbar, "gA9e4WsoP6a20xDgQgrFkfMP8lc=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"]
    ];
});
_c = Navbar;
var _c;
__turbopack_context__.k.register(_c, "Navbar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/hooks/useLocation.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useLocation",
    ()=>useLocation
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
function useLocation(lat, lon) {
    _s();
    const [location, setLocation] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useLocation.useEffect": ()=>{
            if (!lat || !lon) {
                setLoading(false);
                return;
            }
            const fetchLocation = {
                "useLocation.useEffect.fetchLocation": async ()=>{
                    try {
                        setLoading(true);
                        setError(null);
                        const res = await fetch("http://localhost:8000/location/reverse-geocode", {
                            method: "POST",
                            headers: {
                                "Content-Type": "application/json",
                                accept: "application/json"
                            },
                            body: JSON.stringify({
                                latitude: lat,
                                longitude: lon
                            })
                        });
                        if (!res.ok) throw new Error("Failed to fetch location");
                        const data = await res.json();
                        setLocation(data.location);
                    } catch (err) {
                        console.error("Location error:", err);
                        setError(err.message || "Failed to fetch location");
                    } finally{
                        setLoading(false);
                    }
                }
            }["useLocation.useEffect.fetchLocation"];
            fetchLocation();
        }
    }["useLocation.useEffect"], [
        lat,
        lon
    ]);
    return {
        location,
        loading,
        error
    };
}
_s(useLocation, "BuJfLXa27lS0gWFJuPWTuJj6GG4=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/mandi/FiltersBar.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>FiltersBar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$hooks$2f$useLocation$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/hooks/useLocation.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
function FiltersBar({ onSearch }) {
    _s();
    const [statesData, setStatesData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [selectedState, setSelectedState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [districts, setDistricts] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [selectedDistrict, setSelectedDistrict] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [commodity, setCommodity] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [date, setDate] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [coords, setCoords] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    // 🔥 Location hook
    const { location } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$hooks$2f$useLocation$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLocation"])(coords?.lat, coords?.lon);
    // ✅ Default today's date (ONLY UI, not sent)
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "FiltersBar.useEffect": ()=>{
            const today = new Date().toISOString().split("T")[0];
            setDate(today);
            console.log("📅 Default date set (UI only):", today);
        }
    }["FiltersBar.useEffect"], []);
    // ✅ Load states JSON
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "FiltersBar.useEffect": ()=>{
            fetch("/india-states-districts.json").then({
                "FiltersBar.useEffect": (res)=>res.json()
            }["FiltersBar.useEffect"]).then({
                "FiltersBar.useEffect": (data)=>{
                    console.log("📦 States JSON loaded:", data);
                    setStatesData(data);
                }
            }["FiltersBar.useEffect"]);
        }
    }["FiltersBar.useEffect"], []);
    // ✅ Update districts when state changes
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "FiltersBar.useEffect": ()=>{
            const stateObj = statesData.find({
                "FiltersBar.useEffect.stateObj": (s)=>s.state === selectedState
            }["FiltersBar.useEffect.stateObj"]);
            const dists = stateObj?.districts || [];
            setDistricts(dists);
            console.log("🏙 Districts updated:", dists);
        }
    }["FiltersBar.useEffect"], [
        selectedState,
        statesData
    ]);
    // ✅ Handle location button
    const handleLocation = ()=>{
        console.log("📍 Fetching current location...");
        navigator.geolocation.getCurrentPosition((pos)=>{
            console.log("📍 Coordinates:", pos.coords);
            setCoords({
                lat: pos.coords.latitude,
                lon: pos.coords.longitude
            });
        });
    };
    // ✅ Sync location → dropdown + auto fetch
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "FiltersBar.useEffect": ()=>{
            if (!location || statesData.length === 0) return;
            console.log("🌍 Reverse geocode result:", location);
            // match state
            const matchedState = statesData.find({
                "FiltersBar.useEffect.matchedState": (s)=>s.state.toLowerCase() === location.state.toLowerCase()
            }["FiltersBar.useEffect.matchedState"]);
            if (!matchedState) {
                console.log("❌ State not found:", location.state);
                return;
            }
            console.log("✅ Matched state:", matchedState.state);
            setSelectedState(matchedState.state);
            // match district (fuzzy)
            const matchedDistrict = matchedState.districts.find({
                "FiltersBar.useEffect.matchedDistrict": (d)=>location.district.toLowerCase().includes(d.toLowerCase())
            }["FiltersBar.useEffect.matchedDistrict"]);
            if (matchedDistrict) {
                console.log("✅ Matched district:", matchedDistrict);
                setSelectedDistrict(matchedDistrict);
            } else {
                console.log("⚠ District fallback used");
                setSelectedDistrict(matchedState.districts[0]);
            }
            // 🚀 AUTO FETCH (NO DATE SENT)
            setTimeout({
                "FiltersBar.useEffect": ()=>{
                    console.log("🚀 Auto fetching WITHOUT date...");
                    onSearch({
                        state: matchedState.state,
                        district: matchedDistrict || matchedState.districts[0],
                        commodity
                    });
                }
            }["FiltersBar.useEffect"], 300);
        }
    }["FiltersBar.useEffect"], [
        location,
        statesData
    ]);
    // ✅ Auto trigger location on load
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "FiltersBar.useEffect": ()=>{
            handleLocation();
        }
    }["FiltersBar.useEffect"], []);
    // 🔥 Debug selection
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "FiltersBar.useEffect": ()=>{
            console.log("🎯 Current selected:", {
                selectedState,
                selectedDistrict
            });
        }
    }["FiltersBar.useEffect"], [
        selectedState,
        selectedDistrict
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "grid md:grid-cols-5 gap-3",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                value: selectedState,
                onChange: (e)=>{
                    console.log("🗺 State selected:", e.target.value);
                    setSelectedState(e.target.value);
                },
                className: "bg-white/5 border border-green-500/30 p-2 rounded text-white",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                        value: "",
                        children: "Select State"
                    }, void 0, false, {
                        fileName: "[project]/components/mandi/FiltersBar.tsx",
                        lineNumber: 131,
                        columnNumber: 9
                    }, this),
                    statesData.map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                            value: s.state,
                            children: s.state
                        }, s.state, false, {
                            fileName: "[project]/components/mandi/FiltersBar.tsx",
                            lineNumber: 133,
                            columnNumber: 11
                        }, this))
                ]
            }, void 0, true, {
                fileName: "[project]/components/mandi/FiltersBar.tsx",
                lineNumber: 123,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                value: selectedDistrict,
                onChange: (e)=>{
                    console.log("🏙 District selected:", e.target.value);
                    setSelectedDistrict(e.target.value);
                },
                className: "bg-white/5 border border-green-500/30 p-2 rounded text-white",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                        value: "",
                        children: "Select District"
                    }, void 0, false, {
                        fileName: "[project]/components/mandi/FiltersBar.tsx",
                        lineNumber: 148,
                        columnNumber: 9
                    }, this),
                    districts.map((d)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                            value: d,
                            children: d
                        }, d, false, {
                            fileName: "[project]/components/mandi/FiltersBar.tsx",
                            lineNumber: 150,
                            columnNumber: 11
                        }, this))
                ]
            }, void 0, true, {
                fileName: "[project]/components/mandi/FiltersBar.tsx",
                lineNumber: 140,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                type: "date",
                value: date,
                onChange: (e)=>{
                    console.log("📅 Date changed (UI only):", e.target.value);
                    setDate(e.target.value);
                },
                className: "bg-white/5 border border-green-500/30 p-2 rounded text-white opacity-70"
            }, void 0, false, {
                fileName: "[project]/components/mandi/FiltersBar.tsx",
                lineNumber: 157,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                placeholder: "Commodity (optional)",
                value: commodity,
                onChange: (e)=>{
                    console.log("🌾 Commodity:", e.target.value);
                    setCommodity(e.target.value);
                },
                className: "bg-white/5 border border-green-500/30 p-2 rounded text-white"
            }, void 0, false, {
                fileName: "[project]/components/mandi/FiltersBar.tsx",
                lineNumber: 168,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex gap-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>{
                            console.log("🔍 Manual fetch WITHOUT date");
                            onSearch({
                                state: selectedState,
                                district: selectedDistrict,
                                commodity
                            });
                        },
                        className: "bg-green-600 px-4 rounded text-white",
                        children: "Fetch"
                    }, void 0, false, {
                        fileName: "[project]/components/mandi/FiltersBar.tsx",
                        lineNumber: 180,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: handleLocation,
                        className: "bg-blue-600 px-3 rounded text-white",
                        children: "📍"
                    }, void 0, false, {
                        fileName: "[project]/components/mandi/FiltersBar.tsx",
                        lineNumber: 194,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/mandi/FiltersBar.tsx",
                lineNumber: 179,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/mandi/FiltersBar.tsx",
        lineNumber: 120,
        columnNumber: 5
    }, this);
}
_s(FiltersBar, "YZZ1q/P7am8utkWqPm4lVjT/qws=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$hooks$2f$useLocation$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLocation"]
    ];
});
_c = FiltersBar;
var _c;
__turbopack_context__.k.register(_c, "FiltersBar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/mandi/PriceCard.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>PriceCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
function PriceCard({ item, isFallback }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "bg-white/5 border border-green-500/20 rounded-xl p-4 relative",
        children: [
            isFallback && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "absolute top-2 right-2 text-xs bg-yellow-500/20 text-yellow-300 px-2 py-1 rounded",
                children: "Sample"
            }, void 0, false, {
                fileName: "[project]/components/mandi/PriceCard.tsx",
                lineNumber: 6,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                className: "text-lg font-bold text-white",
                children: item.commodity
            }, void 0, false, {
                fileName: "[project]/components/mandi/PriceCard.tsx",
                lineNumber: 11,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-green-300 text-sm",
                children: item.market
            }, void 0, false, {
                fileName: "[project]/components/mandi/PriceCard.tsx",
                lineNumber: 15,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-2 text-white text-xl font-semibold",
                children: [
                    "₹",
                    item.modal_price
                ]
            }, void 0, true, {
                fileName: "[project]/components/mandi/PriceCard.tsx",
                lineNumber: 19,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-sm text-green-400",
                children: [
                    "Min: ₹",
                    item.min_price,
                    " | Max: ₹",
                    item.max_price
                ]
            }, void 0, true, {
                fileName: "[project]/components/mandi/PriceCard.tsx",
                lineNumber: 23,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-xs text-green-500 mt-2",
                children: item.date
            }, void 0, false, {
                fileName: "[project]/components/mandi/PriceCard.tsx",
                lineNumber: 27,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/mandi/PriceCard.tsx",
        lineNumber: 3,
        columnNumber: 5
    }, this);
}
_c = PriceCard;
var _c;
__turbopack_context__.k.register(_c, "PriceCard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/constants/fallbackData.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FALLBACK_DATA",
    ()=>FALLBACK_DATA
]);
const FALLBACK_DATA = [
    {
        commodity: "Tomato",
        market: "Nagpur Market",
        min_price: 1200,
        max_price: 2000,
        modal_price: 1600,
        date: "2026-04-01"
    },
    {
        commodity: "Onion",
        market: "Nashik APMC",
        min_price: 2500,
        max_price: 3500,
        modal_price: 3000,
        date: "2026-04-01"
    },
    {
        commodity: "Wheat",
        market: "Indore Mandi",
        min_price: 1900,
        max_price: 2400,
        modal_price: 2100,
        date: "2026-04-01"
    },
    {
        commodity: "Rice",
        market: "Punjab Market",
        min_price: 2000,
        max_price: 2800,
        modal_price: 2400,
        date: "2026-04-01"
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/mandi/PricesGrid.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>PricesGrid
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$mandi$2f$PriceCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/mandi/PriceCard.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$constants$2f$fallbackData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/constants/fallbackData.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
;
function PricesGrid({ data, error }) {
    _s();
    const isFallback = error || !data || data.length === 0;
    // 🔥 Shuffle ONLY once
    const shuffledFallback = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "PricesGrid.useMemo[shuffledFallback]": ()=>{
            return [
                ...__TURBOPACK__imported__module__$5b$project$5d2f$constants$2f$fallbackData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FALLBACK_DATA"]
            ].sort({
                "PricesGrid.useMemo[shuffledFallback]": ()=>Math.random() - 0.5
            }["PricesGrid.useMemo[shuffledFallback]"]);
        }
    }["PricesGrid.useMemo[shuffledFallback]"], []);
    const finalData = isFallback ? shuffledFallback : data;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "mt-6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `mb-4 p-4 rounded-lg border ${isFallback ? "bg-yellow-500/10 border-yellow-500/30 text-yellow-300" : "bg-blue-500/10 border-blue-500/30 text-blue-300"}`,
                children: isFallback ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        "⚠️ Live mandi data unavailable.",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                            fileName: "[project]/components/mandi/PricesGrid.tsx",
                            lineNumber: 28,
                            columnNumber: 13
                        }, this),
                        "Showing sample data. Government API may be slow or unstable."
                    ]
                }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        "ℹ️ Data sourced from Government of India mandi portal.",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                            fileName: "[project]/components/mandi/PricesGrid.tsx",
                            lineNumber: 34,
                            columnNumber: 13
                        }, this),
                        "Prices are indicative and may vary across markets."
                    ]
                }, void 0, true)
            }, void 0, false, {
                fileName: "[project]/components/mandi/PricesGrid.tsx",
                lineNumber: 20,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid md:grid-cols-3 gap-4",
                children: finalData.map((item, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$mandi$2f$PriceCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        item: item,
                        isFallback: isFallback
                    }, i, false, {
                        fileName: "[project]/components/mandi/PricesGrid.tsx",
                        lineNumber: 43,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/components/mandi/PricesGrid.tsx",
                lineNumber: 41,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/mandi/PricesGrid.tsx",
        lineNumber: 17,
        columnNumber: 5
    }, this);
}
_s(PricesGrid, "NgAkzs5Nl4v9f801deV/vo9a7cY=");
_c = PricesGrid;
var _c;
__turbopack_context__.k.register(_c, "PricesGrid");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/hooks/useMandiPrices.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useMandiPrices",
    ()=>useMandiPrices
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)"); // ✅ ADD THIS
var _s = __turbopack_context__.k.signature();
;
function useMandiPrices() {
    _s();
    const [data, setData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const fetchPrices = async ({ state, district, commodity, date })=>{
        console.log("📡 Fetching mandi prices with:", {
            state,
            district,
            commodity,
            date
        });
        try {
            setLoading(true);
            let url = `http://localhost:8000/api/mandi/prices?state=${state}&district=${district}&limit=50&offset=0`;
            if (commodity) url += `&commodity=${commodity}`;
            if (date) url += `&date=${date}`;
            console.log("🌐 API URL:", url);
            const res = await fetch(url);
            const json = await res.json();
            console.log("✅ API Response:", json);
            setData(json.results || []);
        } catch (err) {
            console.error("❌ API ERROR:", err);
        } finally{
            setLoading(false);
        }
    };
    return {
        data,
        loading,
        fetchPrices
    };
}
_s(useMandiPrices, "SgJNvxCJGFdeOAtwrbP0deyH+WA=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/prices/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>MarketPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Navbar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/Navbar.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$mandi$2f$FiltersBar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/mandi/FiltersBar.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$mandi$2f$PricesGrid$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/mandi/PricesGrid.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$hooks$2f$useMandiPrices$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/hooks/useMandiPrices.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
function MarketPage() {
    _s();
    const { data, loading, error, fetchPrices } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$hooks$2f$useMandiPrices$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMandiPrices"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-gradient-to-br from-green-950 via-green-900 to-green-950",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Navbar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/app/prices/page.tsx",
                lineNumber: 14,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "max-w-7xl mx-auto px-4 py-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "text-3xl font-bold text-white mb-6",
                        children: "Mandi Live Prices"
                    }, void 0, false, {
                        fileName: "[project]/app/prices/page.tsx",
                        lineNumber: 19,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$mandi$2f$FiltersBar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        onSearch: fetchPrices
                    }, void 0, false, {
                        fileName: "[project]/app/prices/page.tsx",
                        lineNumber: 24,
                        columnNumber: 9
                    }, this),
                    loading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-green-300 mt-6",
                        children: "Loading prices..."
                    }, void 0, false, {
                        fileName: "[project]/app/prices/page.tsx",
                        lineNumber: 28,
                        columnNumber: 11
                    }, this),
                    error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-red-400 mt-6",
                        children: "Failed to fetch data"
                    }, void 0, false, {
                        fileName: "[project]/app/prices/page.tsx",
                        lineNumber: 33,
                        columnNumber: 11
                    }, this),
                    !loading && data.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$mandi$2f$PricesGrid$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        data: data
                    }, void 0, false, {
                        fileName: "[project]/app/prices/page.tsx",
                        lineNumber: 38,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/prices/page.tsx",
                lineNumber: 16,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/prices/page.tsx",
        lineNumber: 13,
        columnNumber: 5
    }, this);
} // 'use client';
 // import React, { useState, useEffect } from 'react';
 // import {
 //   TrendingUp, TrendingDown, DollarSign, Search, Filter,
 //   MapPin, Calendar, Info, RefreshCw, BarChart3, Wheat,
 //   Apple, Leaf, PackageCheck
 // } from 'lucide-react';
 // import Navbar from "@/components/Navbar";
 // export default function CropPricesPage() {
 //   const [searchQuery, setSearchQuery] = useState('');
 //   const [selectedCategory, setSelectedCategory] = useState('All');
 //   const [selectedState, setSelectedState] = useState('All States');
 //   const [isRefreshing, setIsRefreshing] = useState(false);
 //   const [expandedCrop, setExpandedCrop] = useState<number | null>(null);
 //   // Sample crop price data (replace with actual API data)
 //   const cropPrices = [
 //     {
 //       id: 1,
 //       name: 'Rice (Paddy)',
 //       category: 'Cereals',
 //       icon: '🌾',
 //       currentPrice: 2100,
 //       previousPrice: 2050,
 //       unit: 'quintal',
 //       state: 'Punjab',
 //       market: 'Ludhiana Mandi',
 //       lastUpdated: '2 hours ago',
 //       trend: 'up',
 //       change: 2.4,
 //       minPrice: 1950,
 //       maxPrice: 2200,
 //       description: 'Premium quality basmati rice. High demand in northern markets.',
 //       forecast: 'Expected to rise by 3-5% in next month due to festival season.'
 //     },
 //     {
 //       id: 2,
 //       name: 'Wheat',
 //       category: 'Cereals',
 //       icon: '🌾',
 //       currentPrice: 2125,
 //       previousPrice: 2175,
 //       unit: 'quintal',
 //       state: 'Madhya Pradesh',
 //       market: 'Indore Mandi',
 //       lastUpdated: '1 hour ago',
 //       trend: 'down',
 //       change: -2.3,
 //       minPrice: 2050,
 //       maxPrice: 2250,
 //       description: 'Good quality wheat with 12% moisture content.',
 //       forecast: 'Stable prices expected with adequate government procurement.'
 //     },
 //     {
 //       id: 3,
 //       name: 'Tomato',
 //       category: 'Vegetables',
 //       icon: '🍅',
 //       currentPrice: 1800,
 //       previousPrice: 2200,
 //       unit: 'quintal',
 //       state: 'Karnataka',
 //       market: 'Bangalore Market',
 //       lastUpdated: '30 mins ago',
 //       trend: 'down',
 //       change: -18.2,
 //       minPrice: 1500,
 //       maxPrice: 2500,
 //       description: 'Fresh tomatoes, grade A quality.',
 //       forecast: 'Prices may stabilize as new harvest arrives in markets.'
 //     },
 //     {
 //       id: 4,
 //       name: 'Onion',
 //       category: 'Vegetables',
 //       icon: '🧅',
 //       currentPrice: 3500,
 //       previousPrice: 3200,
 //       unit: 'quintal',
 //       state: 'Maharashtra',
 //       market: 'Nashik APMC',
 //       lastUpdated: '45 mins ago',
 //       trend: 'up',
 //       change: 9.4,
 //       minPrice: 2800,
 //       maxPrice: 4000,
 //       description: 'Red onions, medium to large size.',
 //       forecast: 'Upward trend expected to continue for 2-3 weeks.'
 //     },
 //     {
 //       id: 5,
 //       name: 'Cotton',
 //       category: 'Cash Crops',
 //       icon: '☁️',
 //       currentPrice: 7800,
 //       previousPrice: 7650,
 //       unit: 'quintal',
 //       state: 'Gujarat',
 //       market: 'Rajkot Mandi',
 //       lastUpdated: '3 hours ago',
 //       trend: 'up',
 //       change: 2.0,
 //       minPrice: 7200,
 //       maxPrice: 8200,
 //       description: 'Long staple cotton, export quality.',
 //       forecast: 'International demand driving prices upward.'
 //     },
 //     {
 //       id: 6,
 //       name: 'Sugarcane',
 //       category: 'Cash Crops',
 //       icon: '🎋',
 //       currentPrice: 350,
 //       previousPrice: 345,
 //       unit: 'quintal',
 //       state: 'Uttar Pradesh',
 //       market: 'Meerut Sugar Mill',
 //       lastUpdated: '5 hours ago',
 //       trend: 'up',
 //       change: 1.4,
 //       minPrice: 330,
 //       maxPrice: 370,
 //       description: 'Fresh sugarcane with good sucrose content.',
 //       forecast: 'Steady demand from sugar mills, stable prices ahead.'
 //     },
 //     {
 //       id: 7,
 //       name: 'Potato',
 //       category: 'Vegetables',
 //       icon: '🥔',
 //       currentPrice: 1200,
 //       previousPrice: 1250,
 //       unit: 'quintal',
 //       state: 'West Bengal',
 //       market: 'Kolkata Market',
 //       lastUpdated: '2 hours ago',
 //       trend: 'down',
 //       change: -4.0,
 //       minPrice: 1000,
 //       maxPrice: 1400,
 //       description: 'Good quality potatoes, suitable for storage.',
 //       forecast: 'Prices expected to remain stable with good storage stock.'
 //     },
 //     {
 //       id: 8,
 //       name: 'Mango',
 //       category: 'Fruits',
 //       icon: '🥭',
 //       currentPrice: 4500,
 //       previousPrice: 4200,
 //       unit: 'quintal',
 //       state: 'Andhra Pradesh',
 //       market: 'Rajahmundry Market',
 //       lastUpdated: '1 hour ago',
 //       trend: 'up',
 //       change: 7.1,
 //       minPrice: 3800,
 //       maxPrice: 5000,
 //       description: 'Alphonso mangoes, premium grade.',
 //       forecast: 'Peak season prices, expected to moderate next month.'
 //     }
 //   ];
 //   const categories = ['All', 'Cereals', 'Vegetables', 'Fruits', 'Cash Crops'];
 //   const states = ['All States', 'Punjab', 'Madhya Pradesh', 'Karnataka', 'Maharashtra', 'Gujarat', 'Uttar Pradesh', 'West Bengal', 'Andhra Pradesh'];
 //   // Filter crops based on search and category
 //   const filteredCrops = cropPrices.filter(crop => {
 //     const matchesSearch = crop.name.toLowerCase().includes(searchQuery.toLowerCase());
 //     const matchesCategory = selectedCategory === 'All' || crop.category === selectedCategory;
 //     const matchesState = selectedState === 'All States' || crop.state === selectedState;
 //     return matchesSearch && matchesCategory && matchesState;
 //   });
 //   const handleRefresh = () => {
 //     setIsRefreshing(true);
 //     setTimeout(() => {
 //       setIsRefreshing(false);
 //     }, 1500);
 //   };
 //   return (
 //     <div className="min-h-screen bg-gradient-to-br from-green-950 via-green-900 to-green-950">
 //       <Navbar />
 //       <main className="max-w-7xl mx-auto px-4 py-6 md:py-8">
 //         {/* Header Section */}
 //         <div className="mb-6 md:mb-8">
 //           <div className="flex items-center justify-between mb-4">
 //             <div>
 //               <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 flex items-center gap-3">
 //                 <BarChart3 className="w-8 h-8 md:w-10 md:h-10 text-green-400" />
 //                 Crop Market Prices
 //               </h1>
 //               <p className="text-green-300 text-sm md:text-base">
 //                 Real-time agricultural commodity prices across India
 //               </p>
 //             </div>
 //             <button
 //               onClick={handleRefresh}
 //               className={`p-3 bg-green-600/20 hover:bg-green-600/30 rounded-full border border-green-500/30 transition-all ${isRefreshing ? 'animate-spin' : ''}`}
 //               title="Refresh prices"
 //             >
 //               <RefreshCw className="w-5 h-5 text-green-400" />
 //             </button>
 //           </div>
 //           {/* Info Banner */}
 //           <div className="bg-blue-600/10 border border-blue-500/30 rounded-xl p-4 flex items-start gap-3">
 //             <Info className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
 //             <div className="text-sm text-blue-200">
 //               <p className="font-semibold mb-1">Market Information</p>
 //               <p className="text-blue-300/80">
 //                 Prices are indicative and may vary by location. Always verify with your local mandi before making trading decisions. 
 //                 Data updated regularly from major agricultural markets across India.
 //               </p>
 //             </div>
 //           </div>
 //         </div>
 //         {/* Filters Section */}
 //         <div className="mb-6 space-y-4">
 //           {/* Search Bar */}
 //           <div className="relative">
 //             <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-green-400" />
 //             <input
 //               type="text"
 //               placeholder="Search crops..."
 //               value={searchQuery}
 //               onChange={(e) => setSearchQuery(e.target.value)}
 //               className="w-full pl-12 pr-4 py-3 bg-white/5 border border-green-500/30 rounded-xl text-white placeholder-green-400/50 focus:outline-none focus:border-green-500/60"
 //             />
 //           </div>
 //           {/* Category and State Filters */}
 //           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
 //             {/* Category Filter */}
 //             <div className="bg-white/5 border border-green-500/30 rounded-xl p-3">
 //               <div className="flex items-center gap-2 mb-2">
 //                 <Filter className="w-4 h-4 text-green-400" />
 //                 <span className="text-green-300 text-sm font-semibold">Category</span>
 //               </div>
 //               <div className="flex flex-wrap gap-2">
 //                 {categories.map(category => (
 //                   <button
 //                     key={category}
 //                     onClick={() => setSelectedCategory(category)}
 //                     className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
 //                       selectedCategory === category
 //                         ? 'bg-green-600 text-white'
 //                         : 'bg-white/5 text-green-300 hover:bg-white/10'
 //                     }`}
 //                   >
 //                     {category}
 //                   </button>
 //                 ))}
 //               </div>
 //             </div>
 //             {/* State Filter */}
 //             <div className="bg-white/5 border border-green-500/30 rounded-xl p-3">
 //               <div className="flex items-center gap-2 mb-2">
 //                 <MapPin className="w-4 h-4 text-green-400" />
 //                 <span className="text-green-300 text-sm font-semibold">State</span>
 //               </div>
 //               <select
 //                 value={selectedState}
 //                 onChange={(e) => setSelectedState(e.target.value)}
 //                 className="w-full px-3 py-1.5 bg-white/5 border border-green-500/20 rounded-lg text-white text-sm focus:outline-none focus:border-green-500/60"
 //               >
 //                 {states.map(state => (
 //                   <option key={state} value={state} className="bg-green-900">
 //                     {state}
 //                   </option>
 //                 ))}
 //               </select>
 //             </div>
 //           </div>
 //         </div>
 //         {/* Results Count */}
 //         <div className="mb-4 text-green-300 text-sm">
 //           Showing {filteredCrops.length} crop{filteredCrops.length !== 1 ? 's' : ''}
 //         </div>
 //         {/* Crop Prices Grid */}
 //         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
 //           {filteredCrops.map((crop) => {
 //             const isExpanded = expandedCrop === crop.id;
 //             const priceChange = crop.currentPrice - crop.previousPrice;
 //             const isPositive = crop.trend === 'up';
 //             return (
 //               <div
 //                 key={crop.id}
 //                 className="bg-white/5 border border-green-500/20 rounded-xl overflow-hidden hover:border-green-500/40 transition-all"
 //               >
 //                 {/* Card Header */}
 //                 <div className="p-4 md:p-5">
 //                   <div className="flex items-start justify-between mb-3">
 //                     <div className="flex items-center gap-3">
 //                       <div className="text-4xl">{crop.icon}</div>
 //                       <div>
 //                         <h3 className="text-lg font-bold text-white">{crop.name}</h3>
 //                         <p className="text-xs text-green-400">{crop.category}</p>
 //                       </div>
 //                     </div>
 //                     {isPositive ? (
 //                       <TrendingUp className="w-5 h-5 text-green-400" />
 //                     ) : (
 //                       <TrendingDown className="w-5 h-5 text-red-400" />
 //                     )}
 //                   </div>
 //                   {/* Price Display */}
 //                   <div className="mb-3">
 //                     <div className="flex items-baseline gap-2">
 //                       <span className="text-2xl md:text-3xl font-bold text-white">
 //                         ₹{crop.currentPrice.toLocaleString('en-IN')}
 //                       </span>
 //                       <span className="text-sm text-green-300">/{crop.unit}</span>
 //                     </div>
 //                     <div className={`flex items-center gap-1 mt-1 text-sm ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
 //                       {isPositive ? '▲' : '▼'} {Math.abs(crop.change)}% 
 //                       <span className="text-white/60">
 //                         (₹{Math.abs(priceChange).toLocaleString('en-IN')})
 //                       </span>
 //                     </div>
 //                   </div>
 //                   {/* Location & Time */}
 //                   <div className="space-y-1.5 mb-3 pb-3 border-b border-green-500/10">
 //                     <div className="flex items-center gap-2 text-sm text-green-200">
 //                       <MapPin className="w-4 h-4 text-green-400" />
 //                       {crop.market}, {crop.state}
 //                     </div>
 //                     <div className="flex items-center gap-2 text-sm text-green-200">
 //                       <Calendar className="w-4 h-4 text-green-400" />
 //                       Updated {crop.lastUpdated}
 //                     </div>
 //                   </div>
 //                   {/* Price Range */}
 //                   <div className="mb-3">
 //                     <div className="flex justify-between text-xs text-green-300 mb-1">
 //                       <span>Min: ₹{crop.minPrice}</span>
 //                       <span>Max: ₹{crop.maxPrice}</span>
 //                     </div>
 //                     <div className="w-full bg-green-950 rounded-full h-2">
 //                       <div
 //                         className="bg-gradient-to-r from-green-600 to-emerald-500 h-2 rounded-full"
 //                         style={{
 //                           width: `${((crop.currentPrice - crop.minPrice) / (crop.maxPrice - crop.minPrice)) * 100}%`
 //                         }}
 //                       />
 //                     </div>
 //                   </div>
 //                   {/* Expand Button */}
 //                   <button
 //                     onClick={() => setExpandedCrop(isExpanded ? null : crop.id)}
 //                     className="w-full py-2 bg-green-600/20 hover:bg-green-600/30 rounded-lg text-green-300 text-sm font-medium transition-all flex items-center justify-center gap-2"
 //                   >
 //                     {isExpanded ? 'Show Less' : 'View Details'}
 //                     <Info className="w-4 h-4" />
 //                   </button>
 //                 </div>
 //                 {/* Expanded Details */}
 //                 {isExpanded && (
 //                   <div className="px-4 md:px-5 pb-4 border-t border-green-500/10 bg-black/20 animate-slideDown">
 //                     <div className="pt-4 space-y-3 text-sm">
 //                       <div>
 //                         <p className="text-green-400 font-semibold mb-1">Description:</p>
 //                         <p className="text-green-200">{crop.description}</p>
 //                       </div>
 //                       <div>
 //                         <p className="text-green-400 font-semibold mb-1">Market Forecast:</p>
 //                         <p className="text-green-200">{crop.forecast}</p>
 //                       </div>
 //                       <div className="grid grid-cols-2 gap-2 pt-2">
 //                         <div className="bg-green-950/50 rounded-lg p-2">
 //                           <p className="text-xs text-green-400">Previous Price</p>
 //                           <p className="text-white font-bold">₹{crop.previousPrice}</p>
 //                         </div>
 //                         <div className="bg-green-950/50 rounded-lg p-2">
 //                           <p className="text-xs text-green-400">Change</p>
 //                           <p className={`font-bold ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
 //                             {isPositive ? '+' : ''}₹{priceChange}
 //                           </p>
 //                         </div>
 //                       </div>
 //                     </div>
 //                   </div>
 //                 )}
 //               </div>
 //             );
 //           })}
 //         </div>
 //         {/* No Results */}
 //         {filteredCrops.length === 0 && (
 //           <div className="text-center py-12">
 //             <PackageCheck className="w-16 h-16 text-green-400/30 mx-auto mb-4" />
 //             <p className="text-green-300 text-lg">No crops found matching your filters</p>
 //             <p className="text-green-400/60 text-sm mt-2">Try adjusting your search or filters</p>
 //           </div>
 //         )}
 //         {/* Market Insights Section */}
 //         <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
 //           <div className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 rounded-xl p-4 md:p-6 border border-green-500/30">
 //             <TrendingUp className="w-8 h-8 text-green-400 mb-3" />
 //             <h3 className="text-xl font-bold text-white mb-2">Rising Markets</h3>
 //             <p className="text-green-200 text-sm">
 //               Cotton, Onion, and Mango prices showing upward trends this week
 //             </p>
 //           </div>
 //           <div className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 rounded-xl p-4 md:p-6 border border-blue-500/30">
 //             <BarChart3 className="w-8 h-8 text-blue-400 mb-3" />
 //             <h3 className="text-xl font-bold text-white mb-2">Market Analysis</h3>
 //             <p className="text-blue-200 text-sm">
 //               Vegetable prices stabilizing after monsoon. Good harvest expected
 //             </p>
 //           </div>
 //         </div>
 //       </main>
 //       <style jsx>{`
 //         @keyframes slideDown {
 //           from {
 //             opacity: 0;
 //             max-height: 0;
 //           }
 //           to {
 //             opacity: 1;
 //             max-height: 500px;
 //           }
 //         }
 //         .animate-slideDown {
 //           animation: slideDown 0.3s ease-out;
 //         }
 //       `}</style>
 //     </div>
 //   );
 // }
_s(MarketPage, "lhzx3jFllDBsdM826dMPUVc3y2w=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$hooks$2f$useMandiPrices$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMandiPrices"]
    ];
});
_c = MarketPage;
var _c;
__turbopack_context__.k.register(_c, "MarketPage");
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
"[project]/node_modules/next/navigation.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {

module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/client/components/navigation.js [app-client] (ecmascript)");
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
"[project]/node_modules/lucide-react/dist/esm/icons/log-out.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ __turbopack_context__.s([
    "default",
    ()=>LogOut
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-client] (ecmascript)");
;
const LogOut = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("LogOut", [
    [
        "path",
        {
            d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",
            key: "1uf3rs"
        }
    ],
    [
        "polyline",
        {
            points: "16 17 21 12 16 7",
            key: "1gabdz"
        }
    ],
    [
        "line",
        {
            x1: "21",
            x2: "9",
            y1: "12",
            y2: "12",
            key: "1uyos4"
        }
    ]
]);
;
 //# sourceMappingURL=log-out.js.map
}),
"[project]/node_modules/lucide-react/dist/esm/icons/log-out.js [app-client] (ecmascript) <export default as LogOut>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LogOut",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/log-out.js [app-client] (ecmascript)");
}),
"[project]/node_modules/lucide-react/dist/esm/icons/info.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ __turbopack_context__.s([
    "default",
    ()=>Info
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-client] (ecmascript)");
;
const Info = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("Info", [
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
        "path",
        {
            d: "M12 16v-4",
            key: "1dtifu"
        }
    ],
    [
        "path",
        {
            d: "M12 8h.01",
            key: "e9boi3"
        }
    ]
]);
;
 //# sourceMappingURL=info.js.map
}),
"[project]/node_modules/lucide-react/dist/esm/icons/info.js [app-client] (ecmascript) <export default as Info>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Info",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$info$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$info$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/info.js [app-client] (ecmascript)");
}),
"[project]/node_modules/lucide-react/dist/esm/icons/arrow-left.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ __turbopack_context__.s([
    "default",
    ()=>ArrowLeft
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-client] (ecmascript)");
;
const ArrowLeft = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("ArrowLeft", [
    [
        "path",
        {
            d: "m12 19-7-7 7-7",
            key: "1l729n"
        }
    ],
    [
        "path",
        {
            d: "M19 12H5",
            key: "x3x0zl"
        }
    ]
]);
;
 //# sourceMappingURL=arrow-left.js.map
}),
"[project]/node_modules/lucide-react/dist/esm/icons/arrow-left.js [app-client] (ecmascript) <export default as ArrowLeft>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ArrowLeft",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-left.js [app-client] (ecmascript)");
}),
]);

//# sourceMappingURL=_54cc5779._.js.map