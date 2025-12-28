"use client"

import { APIProvider } from "@vis.gl/react-google-maps"
import { ReactNode } from "react"

export function MapProvider({ children }: { children: ReactNode }) {
    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "YOUR_API_KEY_HERE"

    return (
        <APIProvider apiKey={apiKey} libraries={["places", "geometry"]}>
            {children}
        </APIProvider>
    )
}
