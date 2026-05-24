module.exports = [
"[project]/Hasegawa-Tohaku-Bio/components/MistReveal.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>MistReveal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Hasegawa-Tohaku-Bio/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Hasegawa-Tohaku-Bio/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
"use client";
;
;
function MistReveal({ children, delay = 0 }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
        initial: {
            opacity: 0,
            filter: "blur(12px)",
            y: 40
        },
        whileInView: {
            opacity: 1,
            filter: "blur(0px)",
            y: 0
        },
        viewport: {
            once: true,
            amount: 0.3
        },
        transition: {
            duration: 1.4,
            delay,
            ease: [
                0.22,
                1,
                0.36,
                1
            ]
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/Hasegawa-Tohaku-Bio/components/MistReveal.tsx",
        lineNumber: 16,
        columnNumber: 5
    }, this);
}
}),
"[project]/Hasegawa-Tohaku-Bio/components/ArtSection.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ArtSection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Hasegawa-Tohaku-Bio/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Hasegawa-Tohaku-Bio/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Hasegawa-Tohaku-Bio/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Hasegawa-Tohaku-Bio/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$components$2f$MistReveal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Hasegawa-Tohaku-Bio/components/MistReveal.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
function ArtSection({ title, art_title, subtitle, description, image, details, mobile = false }) {
    const [isOpen, setIsOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const handleEscape = (e)=>{
            if (e.key === "Escape") {
                setIsOpen(false);
            }
        };
        window.addEventListener("keydown", handleEscape);
        return ()=>{
            window.removeEventListener("keydown", handleEscape);
        };
    }, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: `
          relative
          ${mobile ? "min-h-screen px-8 py-24" : "min-h-screen px-8 lg:px-24"}
          flex items-center justify-center
        `,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: `
            grid gap-16 items-center w-full max-w-7xl
            ${mobile ? "grid-cols-1" : "lg:grid-cols-2"}
          `,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$components$2f$MistReveal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "uppercase tracking-[0.35em] text-sm text-[#D4AF37] mb-5",
                                        children: subtitle
                                    }, void 0, false, {
                                        fileName: "[project]/Hasegawa-Tohaku-Bio/components/ArtSection.tsx",
                                        lineNumber: 60,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "font-serif text-5xl lg:text-7xl mb-10",
                                        children: title
                                    }, void 0, false, {
                                        fileName: "[project]/Hasegawa-Tohaku-Bio/components/ArtSection.tsx",
                                        lineNumber: 64,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-lg leading-relaxed text-neutral-700",
                                        children: description
                                    }, void 0, false, {
                                        fileName: "[project]/Hasegawa-Tohaku-Bio/components/ArtSection.tsx",
                                        lineNumber: 68,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Hasegawa-Tohaku-Bio/components/ArtSection.tsx",
                                lineNumber: 59,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/Hasegawa-Tohaku-Bio/components/ArtSection.tsx",
                            lineNumber: 58,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$components$2f$MistReveal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            delay: 0.2,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex justify-center",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].button, {
                                    whileHover: {
                                        scale: 1.02
                                    },
                                    whileTap: {
                                        scale: 0.98
                                    },
                                    onClick: ()=>setIsOpen(true),
                                    className: "   relative   group   cursor-zoom-in   outline-none   ",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                            src: image,
                                            alt: title,
                                            className: "   object-contain   max-h-[60vh]   rounded-sm   shadow-2xl   transition-all   duration-500   group-hover:shadow-[0_20px_80px_rgba(0,0,0,0.25)]   "
                                        }, void 0, false, {
                                            fileName: "[project]/Hasegawa-Tohaku-Bio/components/ArtSection.tsx",
                                            lineNumber: 92,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "   absolute   bottom-4   right-4   bg-black/70   text-white   text-xs   uppercase   tracking-[0.25em]   px-4   py-2   opacity-0   group-hover:opacity-100   transition-opacity   duration-300   backdrop-blur-sm   ",
                                            children: "View Artwork"
                                        }, void 0, false, {
                                            fileName: "[project]/Hasegawa-Tohaku-Bio/components/ArtSection.tsx",
                                            lineNumber: 107,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Hasegawa-Tohaku-Bio/components/ArtSection.tsx",
                                    lineNumber: 77,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/Hasegawa-Tohaku-Bio/components/ArtSection.tsx",
                                lineNumber: 76,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/Hasegawa-Tohaku-Bio/components/ArtSection.tsx",
                            lineNumber: 75,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Hasegawa-Tohaku-Bio/components/ArtSection.tsx",
                    lineNumber: 51,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Hasegawa-Tohaku-Bio/components/ArtSection.tsx",
                lineNumber: 44,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                children: isOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                    className: "   fixed   inset-0   z-50   bg-black/90   backdrop-blur-md   flex   items-center   justify-center   p-6   ",
                    initial: {
                        opacity: 0
                    },
                    animate: {
                        opacity: 1
                    },
                    exit: {
                        opacity: 0
                    },
                    onClick: ()=>setIsOpen(false),
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                        className: "   max-w-7xl   w-full   grid   lg:grid-cols-[1.5fr_0.7fr]   gap-10   items-center   ",
                        initial: {
                            scale: 0.92,
                            opacity: 0
                        },
                        animate: {
                            scale: 1,
                            opacity: 1
                        },
                        exit: {
                            scale: 0.95,
                            opacity: 0
                        },
                        transition: {
                            duration: 0.4,
                            ease: [
                                0.22,
                                1,
                                0.36,
                                1
                            ]
                        },
                        onClick: (e)=>e.stopPropagation(),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex justify-center",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                    src: image,
                                    alt: art_title,
                                    className: "   max-h-[85vh]   w-auto   object-contain   rounded-sm   shadow-2xl   "
                                }, void 0, false, {
                                    fileName: "[project]/Hasegawa-Tohaku-Bio/components/ArtSection.tsx",
                                    lineNumber: 183,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/Hasegawa-Tohaku-Bio/components/ArtSection.tsx",
                                lineNumber: 182,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-white",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "uppercase tracking-[0.35em] text-sm text-[#D4AF37] mb-5",
                                        children: "Artwork Details"
                                    }, void 0, false, {
                                        fileName: "[project]/Hasegawa-Tohaku-Bio/components/ArtSection.tsx",
                                        lineNumber: 198,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "font-serif text-5xl mb-8",
                                        children: art_title
                                    }, void 0, false, {
                                        fileName: "[project]/Hasegawa-Tohaku-Bio/components/ArtSection.tsx",
                                        lineNumber: 202,
                                        columnNumber: 17
                                    }, this),
                                    details && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-neutral-400 leading-relaxed",
                                        children: details
                                    }, void 0, false, {
                                        fileName: "[project]/Hasegawa-Tohaku-Bio/components/ArtSection.tsx",
                                        lineNumber: 207,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>setIsOpen(false),
                                        className: "   mt-10   border   border-white/20   px-6   py-3   uppercase   tracking-[0.2em]   text-sm   hover:bg-white   hover:text-black   transition-all   duration-300   ",
                                        children: "Close"
                                    }, void 0, false, {
                                        fileName: "[project]/Hasegawa-Tohaku-Bio/components/ArtSection.tsx",
                                        lineNumber: 212,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Hasegawa-Tohaku-Bio/components/ArtSection.tsx",
                                lineNumber: 197,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Hasegawa-Tohaku-Bio/components/ArtSection.tsx",
                        lineNumber: 154,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/Hasegawa-Tohaku-Bio/components/ArtSection.tsx",
                    lineNumber: 137,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/Hasegawa-Tohaku-Bio/components/ArtSection.tsx",
                lineNumber: 135,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true);
}
}),
"[project]/Hasegawa-Tohaku-Bio/app/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>HomePage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Hasegawa-Tohaku-Bio/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$components$2f$ArtSection$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Hasegawa-Tohaku-Bio/components/ArtSection.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$components$2f$MistReveal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Hasegawa-Tohaku-Bio/components/MistReveal.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
function HomePage() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "bg-[#F9F7F2] text-[#1A1A1A] overflow-x-hidden",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "   fixed   inset-0   pointer-events-none   opacity-[0.04]   bg-[url('/textures/washi.png')]   bg-repeat   z-0   "
            }, void 0, false, {
                fileName: "[project]/Hasegawa-Tohaku-Bio/app/page.tsx",
                lineNumber: 10,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "relative min-h-screen flex items-center px-8 lg:px-24",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$components$2f$MistReveal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "max-w-5xl",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "uppercase tracking-[0.35em] text-sm text-[#D4AF37] mb-6",
                                children: "16th Century Japanese Artist"
                            }, void 0, false, {
                                fileName: "[project]/Hasegawa-Tohaku-Bio/app/page.tsx",
                                lineNumber: 26,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "   font-serif   text-6xl   md:text-8xl   xl:text-[10rem]   leading-none   tracking-tight   ",
                                children: "Hasegawa Tōhaku"
                            }, void 0, false, {
                                fileName: "[project]/Hasegawa-Tohaku-Bio/app/page.tsx",
                                lineNumber: 30,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-10 max-w-2xl text-lg md:text-xl leading-relaxed text-neutral-700",
                                children: "By Torin M Anderson"
                            }, void 0, false, {
                                fileName: "[project]/Hasegawa-Tohaku-Bio/app/page.tsx",
                                lineNumber: 43,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Hasegawa-Tohaku-Bio/app/page.tsx",
                        lineNumber: 25,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/Hasegawa-Tohaku-Bio/app/page.tsx",
                    lineNumber: 24,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Hasegawa-Tohaku-Bio/app/page.tsx",
                lineNumber: 23,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$components$2f$ArtSection$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                title: "The life of Hasegawa Tōhaku",
                art_title: "Pine Trees Screen",
                subtitle: "Introduction",
                description: "   Hasegawa Tōhaku (1539–1610) first trained as a Buddhist painter. After moving to Kyoto, he studied with and competed against the powerful Kanō school, eventually rejecting its style in favor of quieter Zen-inspired ink paintings. His success led to important commissions from Toyotomi Hideyoshi, helping establish him as one of the most important artists of the Azuchi–Momoyama period. Despite professional success and influence, Tōhaku experienced personal tragedy later in life, including the death of his son, but he continued painting until his death in Kyoto in 1610.   ",
                details: "   Created during the Momoyama period in the late 16th century,   Pine Trees is considered one of the greatest masterpieces of   Japanese ink painting. Tōhaku uses negative space as atmosphere,   allowing mist itself to become part of the composition.   The work is now housed in the Tokyo National Museum.   ",
                image: "/images/pine-trees.png"
            }, void 0, false, {
                fileName: "[project]/Hasegawa-Tohaku-Bio/app/page.tsx",
                lineNumber: 51,
                columnNumber: 1
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$components$2f$ArtSection$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                title: "Buddhism",
                art_title: "Portrait of Takeda Shingen",
                subtitle: "Early Life",
                description: "   Hasegawa Tōhaku was born in 1539 in Nanao, a town on Japan’s Noto Peninsula, during a time of political instability and constant warfare in Japan. Little is known about his childhood, but he likely grew up in a family connected to local artisan or samurai culture, which exposed him early to religious art and traditional painting techniques. Before becoming famous in Kyoto, Tōhaku worked primarily as a Buddhist painter, creating devotional images, portraits of monks, and temple artwork for local religious communities. This early training deeply shaped his artistic style, teaching him precision, restraint, and the spiritual atmosphere that later became central to his famous monochrome ink paintings.   ",
                details: "Portrait of Takeda Shingen portrays Takeda Shingen as a calm and disciplined ruler rather than an aggressive warrior. Tōhaku uses muted colors, careful linework, and a simple composition to emphasize Shingen’s authority, wisdom, and inner strength. The portrait also reflects Tōhaku’s Buddhist training through its restraint, balance, and quiet spiritual atmosphere.",
                image: "/images/early-style.png"
            }, void 0, false, {
                fileName: "[project]/Hasegawa-Tohaku-Bio/app/page.tsx",
                lineNumber: 70,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$components$2f$ArtSection$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                title: "Kanō School Vs. Tōhaku",
                art_title: "Maple",
                subtitle: "Schooling",
                description: "   After moving to Kyoto, Hasegawa Tōhaku entered the artistic world dominated by the Kanō school, led by painters such as Kanō Eitoku. While he learned from their large, colorful, and decorative style, Tōhaku eventually rejected it in favor of simpler monochrome ink paintings inspired by Zen Buddhism and Chinese art traditions. His growing success allowed him to establish the Hasegawa school, where he taught his own artistic philosophy centered on atmosphere, restraint, and spirituality rather than pure luxury and power. The school continued after his death through his students and descendants, helping preserve his influence within Japanese art history.   ",
                details: "      Maple showcases Hasegawa Tōhaku’s ability to combine detailed natural imagery with a calm, atmospheric mood. The painting focuses on the twisting branches and vibrant leaves of a maple tree, using delicate brushwork and subtle contrasts to create a sense of movement and seasonal beauty. While the work still reflects Tōhaku’s Zen-inspired simplicity and use of open space, its decorative elegance, bold composition, and attention to rich natural forms show influence from the style of the Kanō school.   ",
                image: "/images/maple-tree.png"
            }, void 0, false, {
                fileName: "[project]/Hasegawa-Tohaku-Bio/app/page.tsx",
                lineNumber: 82,
                columnNumber: 1
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$components$2f$ArtSection$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                title: "Under Toyotomi Hideyoshi",
                art_title: "Cranes in Bamboo Grove",
                subtitle: "Acclaim",
                description: "   As Hasegawa Tōhaku grew in fame, he gained the attention of the powerful ruler Toyotomi Hideyoshi, who became one of his most important patrons during the late 1500s. Hideyoshi commissioned Tōhaku to create paintings and decorative works for temples and elite spaces, allowing him to compete directly with the dominant Kanō school for major artistic projects. During this period, Tōhaku produced some of his most famous works, including serene monochrome landscapes like Pine Trees and Cranes in Bamboo Grove (right), which contrasted sharply with the bright gold and lavish style favored by many court painters.   ",
                details: "Cranes in Bamboo Grove represents a culmination of everything Hasegawa Tōhaku learned throughout his career. The painting combines the precise brushwork and restraint from his early Buddhist training with the large-scale elegance and compositional confidence he developed later in Kyoto. The detailed cranes, flowing bamboo, and careful use of open space create both realism and atmosphere, balancing strength with quiet beauty. Through this harmony of technique, symbolism, and mood, the work demonstrates Tōhaku’s fully matured artistic style similarly to Pine Trees which was made in close proximity to this.",
                image: "/images/heron.png"
            }, void 0, false, {
                fileName: "[project]/Hasegawa-Tohaku-Bio/app/page.tsx",
                lineNumber: 97,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "   relative   min-h-screen   bg-[#1A1A1A]   text-white   flex   items-center   justify-center   px-8   lg:px-24   ",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$components$2f$MistReveal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "max-w-3xl text-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "uppercase tracking-[0.35em] text-sm text-[#D4AF37] mb-6",
                                children: "Conclusion"
                            }, void 0, false, {
                                fileName: "[project]/Hasegawa-Tohaku-Bio/app/page.tsx",
                                lineNumber: 125,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "font-serif text-5xl lg:text-7xl mb-10",
                                children: "Silence as Art"
                            }, void 0, false, {
                                fileName: "[project]/Hasegawa-Tohaku-Bio/app/page.tsx",
                                lineNumber: 129,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Hasegawa$2d$Tohaku$2d$Bio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-lg lg:text-xl leading-relaxed text-neutral-300",
                                children: "I chose to do my project on Hasegawa Tōhaku because of my personal love for art and the lasting impact his work has had on artists throughout history. Tōhaku’s paintings stand out for their balance of simplicity, atmosphere, and emotion, showing how powerful art can be without being overly complicated. His ability to develop his own style while learning from different artistic traditions is especially inspiring, and his works continue to influence modern artists today through their beauty and timelessness like Higashiyama Kaii."
                            }, void 0, false, {
                                fileName: "[project]/Hasegawa-Tohaku-Bio/app/page.tsx",
                                lineNumber: 133,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Hasegawa-Tohaku-Bio/app/page.tsx",
                        lineNumber: 124,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/Hasegawa-Tohaku-Bio/app/page.tsx",
                    lineNumber: 123,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Hasegawa-Tohaku-Bio/app/page.tsx",
                lineNumber: 110,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Hasegawa-Tohaku-Bio/app/page.tsx",
        lineNumber: 8,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=Hasegawa-Tohaku-Bio_0uqk_43._.js.map