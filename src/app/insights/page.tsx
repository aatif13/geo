import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { BrainCircuit, ScanEye, CheckCircle2, AlertOctagon, TrendingUp, AlertTriangle } from "lucide-react"
import { fetchRealTimeAlerts } from "@/lib/data/actions"

export const dynamic = 'force-dynamic'

export default async function InsightsPage() {
    const events = await fetchRealTimeAlerts();

    // Calculate Metrics
    const totalEvents = events.length;
    const criticalEvents = events.filter(e => e.ai_analysis?.risk_level === 'CRITICAL').length;
    const highEvents = events.filter(e => e.ai_analysis?.risk_level === 'HIGH').length;
    const aiCoverage = totalEvents > 0 ? Math.round((events.filter(e => e.ai_analysis).length / totalEvents) * 100) : 0;

    // Determine status color
    const statusColor = criticalEvents > 0 ? "text-red-500" : highEvents > 0 ? "text-orange-500" : "text-emerald-500";

    return (
        <div className="p-8 space-y-8 h-full overflow-y-auto bg-background/50">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">AI Insights</h2>
                    <p className="text-muted-foreground flex items-center gap-2">
                        <BrainCircuit className="h-4 w-4 text-purple-500" />
                        Powered by Gemini 1.5 Pro (Or Offline Heuristics)
                    </p>
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                <Card className="bg-card/40 border-purple-500/20">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Total Intelligence Scans</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{totalEvents}</div>
                        <p className="text-xs text-muted-foreground text-emerald-500 flex items-center gap-1">
                            <TrendingUp className="h-3 w-3" /> Real-time Feed Active
                        </p>
                    </CardContent>
                </Card>
                <Card className="bg-card/40 border-purple-500/20">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Critical Threats</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className={`text-2xl font-bold ${statusColor}`}>
                            {criticalEvents} Critical / {highEvents} High
                        </div>
                        <Progress value={(criticalEvents / (totalEvents || 1)) * 100} className="h-2 mt-2 bg-purple-950" />
                    </CardContent>
                </Card>
                <Card className="bg-card/40 border-purple-500/20">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">AI Coverage</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-purple-400">{aiCoverage}%</div>
                        <p className="text-xs text-muted-foreground">Processed by Summarizer</p>
                    </CardContent>
                </Card>
            </div>

            <h3 className="text-xl font-semibold">Live Analysis Feed</h3>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {events.length === 0 ? (
                    <div className="col-span-full text-center py-10 text-muted-foreground bg-muted/10 rounded-lg border border-dashed border-border">
                        <ScanEye className="h-10 w-10 mx-auto mb-2 opacity-50" />
                        <p>No active signals to analyze.</p>
                    </div>
                ) : (
                    events.map((event, i) => (
                        <Card key={i} className="bg-muted/10 border-border/50 overflow-hidden group hover:border-purple-500/50 transition-all">
                            <CardHeader className="p-4 pb-2">
                                <div className="flex items-center justify-between mb-2">
                                    <Badge variant="outline" className={`
                                        ${event.ai_analysis?.risk_level === 'CRITICAL' ? 'border-red-500/50 text-red-500' :
                                            event.ai_analysis?.risk_level === 'HIGH' ? 'border-orange-500/50 text-orange-500' :
                                                'border-emerald-500/50 text-emerald-500'}
                                    `}>
                                        {event.ai_analysis?.risk_level || "UNKNOWN"}
                                    </Badge>
                                    <span className="text-xs text-muted-foreground">
                                        {new Date(event.pubDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </span>
                                </div>
                                <h4 className="text-sm font-semibold line-clamp-1" title={event.title}>
                                    {event.title}
                                </h4>
                            </CardHeader>
                            <CardContent className="p-4 pt-0">
                                <p className="text-xs text-muted-foreground line-clamp-3 mb-3 bg-black/20 p-2 rounded border border-white/5">
                                    {event.ai_analysis?.summary_en || event.contentSnippet}
                                </p>
                                <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                                    <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                                    {event.ai_analysis?.is_fallback ? "Heuristic Scan" : "AI Verified"}
                                    <span className="mx-1">•</span>
                                    {event.ai_analysis?.risk_level === 'CRITICAL' ? (
                                        <span className="flex items-center gap-1 text-red-400"><AlertTriangle className="h-3 w-3" /> ACTION REQ.</span>
                                    ) : (
                                        <span>Monitoring</span>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    ))
                )}
            </div>
        </div>
    )
}
