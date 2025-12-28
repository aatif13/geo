"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Siren, Truck, Stethoscope, Shield, Radio, LocateFixed } from "lucide-react"

export default function ResourcesPage() {
    const units = [
        { id: "A-01", type: "Ambulance", name: "Alpha One", status: "BUSY", location: "Sector 7", crew: ["Doc", "Driver"], battery: "80%" },
        { id: "F-12", type: "Fire", name: "Ladder 12", status: "AVAILABLE", location: "Station 4", crew: ["Cpt. Miller"], battery: "100%" },
        { id: "P-45", type: "Police", name: "Patrol 45", status: "EN_ROUTE", location: "Hwy 101", crew: ["Officer K"], battery: "65%" },
        { id: "R-09", type: "Rescue", name: "Search Team", status: "OFFLINE", location: "Base", crew: ["Team Lead"], battery: "0%" },
        { id: "D-03", type: "Drone", name: "SkyEye 3", status: "AVAILABLE", location: "Airborne", crew: ["AI Pilot"], battery: "42%" },
        { id: "A-04", type: "Ambulance", name: "Alpha Four", status: "AVAILABLE", location: "Sector 2", crew: ["Medic A"], battery: "95%" },
    ]

    const getIcon = (type: string) => {
        switch (type) {
            case 'Ambulance': return Stethoscope;
            case 'Fire': return Truck;
            case 'Police': return Shield;
            case 'Drone': return Radio;
            default: return Siren;
        }
    }

    return (
        <div className="p-8 space-y-6 h-full overflow-y-auto bg-background/50">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Resource Tracker</h2>
                    <p className="text-muted-foreground">Fleet status and dispatch control.</p>
                </div>
                <div className="flex gap-2">
                    <Badge variant="outline" className="h-8 px-3">Available: 3</Badge>
                    <Badge variant="secondary" className="h-8 px-3">Busy: 2</Badge>
                    <Badge variant="destructive" className="h-8 px-3">Offline: 1</Badge>
                </div>
            </div>

            <div className="grid gap-4">
                {units.map((unit) => {
                    const Icon = getIcon(unit.type);
                    return (
                        <div key={unit.id} className="flex items-center justify-between p-4 rounded-xl border border-border/40 bg-card/30 hover:bg-card/50 transition-colors">
                            <div className="flex items-center gap-4">
                                <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center border border-border">
                                    <Icon className="h-5 w-5 text-foreground/70" />
                                </div>
                                <div>
                                    <div className="flex items-center gap-2">
                                        <h4 className="font-semibold text-sm">{unit.name}</h4>
                                        <Badge variant="outline" className="text-[10px] h-5 px-1">{unit.id}</Badge>
                                    </div>
                                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                                        <LocateFixed className="h-3 w-3" /> {unit.location}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-6">
                                <div className="text-right hidden md:block">
                                    <p className="text-xs text-muted-foreground">Crew</p>
                                    <p className="text-xs font-medium">{unit.crew.join(", ")}</p>
                                </div>
                                <Badge className={`w-24 justify-center ${unit.status === 'AVAILABLE' ? 'bg-emerald-500/20 text-emerald-500 border-emerald-500/30' :
                                        unit.status === 'BUSY' ? 'bg-red-500/20 text-red-500 border-red-500/30' :
                                            unit.status === 'EN_ROUTE' ? 'bg-amber-500/20 text-amber-500 border-amber-500/30' :
                                                'bg-muted text-muted-foreground'
                                    }`}>
                                    {unit.status.replace('_', ' ')}
                                </Badge>
                                <Button
                                    size="sm"
                                    variant="secondary"
                                    disabled={unit.status === 'OFFLINE'}
                                    onClick={() => {
                                        if (unit.status === 'AVAILABLE') {
                                            alert(`Dispatching Unit ${unit.id} (${unit.name}) to nearest incident...`);
                                        } else {
                                            alert(`Showing details for Unit ${unit.id}: Current Location: ${unit.location}, Battery: ${unit.battery}`);
                                        }
                                    }}
                                >
                                    {unit.status === 'AVAILABLE' ? 'Assign' : 'Details'}
                                </Button>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
