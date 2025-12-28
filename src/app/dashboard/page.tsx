import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertTriangle, Activity, Users, Map } from "lucide-react"
import { DisasterMap } from "@/components/maps/DisasterMap"
import { SocialFeed } from "@/components/dashboard/SocialFeed"

export default function DashboardPage() {
  return (
    <div className="p-8 space-y-8 bg-background/50 h-full overflow-y-auto">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-red-500 to-amber-500 bg-clip-text text-transparent">
          Command Center
        </h2>
        <div className="flex items-center space-x-2">
          {/* Controls Placeholder */}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-card/40 backdrop-blur-sm border-destructive/20">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Alerts</CardTitle>
            <AlertTriangle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">12</div>
            <p className="text-xs text-muted-foreground">+2 since last hour</p>
          </CardContent>
        </Card>

        <Card className="bg-card/40 backdrop-blur-sm border-emerald-500/20">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Response Units</CardTitle>
            <Users className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-500">24/30</div>
            <p className="text-xs text-muted-foreground">6 units busy</p>
          </CardContent>
        </Card>

        <Card className="bg-card/40 backdrop-blur-sm border-blue-500/20">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Areas Covered</CardTitle>
            <Map className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-500">85%</div>
            <p className="text-xs text-muted-foreground">+5% coverage</p>
          </CardContent>
        </Card>

        <Card className="bg-card/40 backdrop-blur-sm border-amber-500/20">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">AI Analysis</CardTitle>
            <Activity className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-500">Running</div>
            <p className="text-xs text-muted-foreground">342 images processed</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Area Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7 h-[600px]">
        <Card className="col-span-4 bg-muted/20 border-border/50 overflow-hidden relative p-0">
          <div className="absolute inset-0 z-0">
            <DisasterMap />
          </div>
          <CardHeader className="relative z-10 pointer-events-none">
            <CardTitle className="bg-background/80 backdrop-blur-sm inline-block px-3 py-1 rounded-full text-xs font-mono border border-border">
              LAT: 34.0522 • LNG: -118.2437
            </CardTitle>
          </CardHeader>
        </Card>

        <Card className="col-span-3 bg-muted/20 border-border/50 flex flex-col overflow-hidden h-full">
          <SocialFeed />
        </Card>
      </div>
    </div>
  )
}
