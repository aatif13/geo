"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertTriangle, MapPin, Calendar, ArrowRight, Rss, Globe } from "lucide-react"
import { EnrichedDisasterItem } from "@/lib/data/actions"
import Link from "next/link"
import { useState } from "react"

export default function EventsList({ events }: { events: EnrichedDisasterItem[] }) {
    const [lang, setLang] = useState<'en' | 'hi'>('en');

    return (
        <div className="p-8 space-y-6 h-full overflow-y-auto bg-background/50">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Real-Time Disaster Intel</h2>
                    <p className="text-muted-foreground">Aggregated from Google News (India) & Official Sources.</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => setLang(lang === 'en' ? 'hi' : 'en')} className="gap-2">
                        <Globe className="h-4 w-4" /> {lang === 'en' ? 'Switch to Hindi' : 'अंग्रेजी में देखें'}
                    </Button>
                    <Button variant="outline" size="sm" className="gap-2">
                        <Rss className="h-4 w-4" /> Live Feed Active
                    </Button>
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-1">
                {events.length === 0 ? (
                    <div className="text-center py-10 text-muted-foreground">
                        <p>No active disaster alerts found in the last 24 hours.</p>
                        <p className="text-xs mt-2">Source: Google News India</p>
                    </div>
                ) : (
                    events.map((event, idx) => (
                        <Card key={idx} className="bg-card/40 backdrop-blur-sm border-border/50 hover:bg-card/60 transition-colors">
                            <CardHeader className="pb-2">
                                <div className="flex items-start justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className={`p-2 rounded-lg ${event.ai_analysis?.risk_level === 'CRITICAL' ? 'bg-red-500/20 text-red-500' : 'bg-blue-500/20 text-blue-500'}`}>
                                            <AlertTriangle className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <CardTitle className="text-lg line-clamp-1">{event.title}</CardTitle>
                                            <CardDescription className="flex items-center gap-2 mt-1">
                                                <Badge variant="outline" className="font-mono text-xs truncate max-w-[200px]">{event.source}</Badge>
                                                <span className="flex items-center gap-1 text-xs"><MapPin className="h-3 w-3" /> {event.ai_analysis?.location || "India"}</span>
                                                <span className="flex items-center gap-1 text-xs"><Calendar className="h-3 w-3" /> {new Date(event.pubDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                            </CardDescription>
                                        </div>
                                    </div>
                                    {event.ai_analysis && (
                                        <Badge variant={event.ai_analysis.is_fallback ? "outline" : (event.ai_analysis.risk_level === 'CRITICAL' || event.ai_analysis.risk_level === 'HIGH' ? "destructive" : "secondary")}>
                                            {event.ai_analysis.is_fallback ? "RAW DATA" : `${event.ai_analysis.risk_level} RISK`}
                                        </Badge>
                                    )}
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="p-3 bg-muted/30 rounded-lg mb-4 text-sm border-l-2 border-primary/50">
                                    <p className="font-semibold text-xs text-muted-foreground mb-1 uppercase tracking-wider">
                                        {lang === 'en' ? 'AI Summary' : 'AI द्वारा सारांश'} (Gemini 1.5 Pro)
                                    </p>
                                    <p className="text-foreground/90">
                                        {lang === 'en' ? event.ai_analysis?.summary_en : event.ai_analysis?.summary_hi}
                                    </p>
                                </div>

                                <div className="flex justify-end ml-12">
                                    <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary" asChild>
                                        <Link href={event.link} target="_blank" rel="noopener noreferrer">
                                            {lang === 'en' ? 'View Full Official Report' : 'पूरी रिपोर्ट देखें'} <ArrowRight className="ml-2 h-4 w-4" />
                                        </Link>
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))
                )}
            </div>
        </div>
    )
}
