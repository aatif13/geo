import { DisasterMap } from "@/components/maps/DisasterMap"

export default function MapPage() {
    return (
        <div className="h-full w-full relative">
            <DisasterMap />
            <div className="absolute top-4 left-4 z-10 bg-background/80 backdrop-blur-md px-4 py-2 rounded-lg border border-border">
                <h1 className="text-xl font-bold">Live Situation Map</h1>
            </div>
        </div>
    )
}
