"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { AlertTriangle, CheckCircle, MessageSquare, Share2 } from "lucide-react"

const MOCK_POSTS = [
    {
        id: 1,
        user: "CitizenReporter",
        avatar: "/avatars/02.png",
        content: "Massive flooding near the downtown bridge! Water levels rising fast. #FlashFlood",
        image: "https://images.unsplash.com/photo-1547683905-f686c993aee5?auto=format&fit=crop&q=80&w=300&h=200",
        time: "2m ago",
        severity: "high",
        verified: true,
    },
    {
        id: 2,
        user: "SafeHaven_LA",
        avatar: "/avatars/03.png",
        content: "Shelter at Community Center is now OPEN. We have food, water, and medical supplies.",
        time: "5m ago",
        severity: "low",
        verified: true,
    },
    {
        id: 3,
        user: "DriverJoe",
        avatar: "/avatars/04.png",
        content: "Route 101 is completely blocked by debris. Avoid at all costs!",
        time: "8m ago",
        severity: "medium",
        verified: false,
    },
    {
        id: 4,
        user: "LocalNews",
        avatar: "/avatars/05.png",
        content: "Emergency crews are responding to a structural collapse in Sector 4.",
        time: "12m ago",
        severity: "critical",
        verified: true,
    },
]

export function SocialFeed() {
    return (
        <div className="h-full flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-border/50">
                <h3 className="font-semibold flex items-center gap-2">
                    <MessageSquare className="h-4 w-4 text-primary" />
                    Live Social Signals
                </h3>
                <Badge variant="outline" className="text-xs bg-primary/10 text-primary border-primary/20">
                    Stream Active
                </Badge>
            </div>
            <ScrollArea className="flex-1 p-4">
                <div className="space-y-4">
                    {MOCK_POSTS.map((post) => (
                        <div key={post.id} className="p-3 rounded-lg border border-border/50 bg-card/30 backdrop-blur-sm relative overflow-hidden group hover:border-border/80 transition-colors">
                            <div className="flex items-start gap-3">
                                <Avatar className="h-8 w-8 border border-border">
                                    <AvatarImage src={post.avatar} />
                                    <AvatarFallback>{post.user[0]}</AvatarFallback>
                                </Avatar>
                                <div className="flex-1 space-y-1">
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs font-semibold text-foreground flex items-center gap-1">
                                            @{post.user}
                                            {post.verified && <CheckCircle className="h-3 w-3 text-blue-500" />}
                                        </span>
                                        <span className="text-[10px] text-muted-foreground">{post.time}</span>
                                    </div>
                                    <p className="text-xs text-muted-foreground leading-relaxed">
                                        {post.content}
                                    </p>
                                    {post.image && (
                                        <div className="mt-2 rounded-md overflow-hidden border border-border/30 max-h-32">
                                            {/* eslint-disable-next-line @next/next/no-img-element */}
                                            <img src={post.image} alt="Tweet media" className="w-full h-full object-cover" />
                                        </div>
                                    )}
                                    <div className="pt-2 flex items-center gap-2">
                                        {post.severity === 'critical' || post.severity === 'high' ? (
                                            <Badge variant="destructive" className="h-5 text-[10px] px-1.5 flex gap-1 items-center">
                                                <AlertTriangle className="h-3 w-3" /> CRITICAL
                                            </Badge>
                                        ) : (
                                            <Badge variant="secondary" className="h-5 text-[10px] px-1.5 bg-muted text-muted-foreground">
                                                INFO
                                            </Badge>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </ScrollArea>
        </div>
    )
}
