"use client"

import dynamic from "next/dynamic"

const LeafletMap = dynamic(() => import("./LeafletDisasterMap"), {
    ssr: false,
    loading: () => (
        <div className="h-full w-full flex items-center justify-center bg-muted/20 animate-pulse">
            <span className="text-muted-foreground text-sm">Loading India Satellite Feed...</span>
        </div>
    )
})

export function DisasterMap() {
    return (
        <div className="h-full w-full rounded-md overflow-hidden relative border border-border/50 shadow-inner">
            <LeafletMap />
            {/* Decorative Overlay for "Live Status" */}
            <div className="absolute top-4 right-4 bg-background/80 backdrop-blur pointer-events-none px-3 py-1 rounded-full border border-red-500/30 flex items-center gap-2 z-[400]">
                <div className="h-2 w-2 bg-red-500 rounded-full animate-pulse" />
                <span className="text-[10px] font-mono font-bold tracking-widest text-red-500">LIVE SATELLITE</span>
            </div>
        </div>
    )
}
