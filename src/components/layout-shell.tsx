"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
    AlertTriangle,
    BarChart3,
    Globe,
    LayoutDashboard,
    Menu,
    Radio,
    Settings,
    ShieldAlert,
    Users,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

type SidebarProps = React.HTMLAttributes<HTMLDivElement>

export function Sidebar({ className }: SidebarProps) {
    const pathname = usePathname()

    const routes = [
        {
            label: "Command Center",
            icon: LayoutDashboard,
            href: "/dashboard",
            color: "text-sky-500",
        },
        {
            label: "Live Map",
            icon: Globe,
            href: "/map",
            color: "text-emerald-500",
        },
        {
            label: "Event Intel",
            icon: Radio,
            href: "/events",
            color: "text-violet-500",
            active: true, // Mock active state for demo
        },
        {
            label: "AI Insights",
            icon: BarChart3,
            href: "/insights",
            color: "text-pink-700",
        },
        {
            label: "Resources",
            icon: Users,
            href: "/resources",
            color: "text-orange-700",
        },
    ]

    return (
        <div className={cn("pb-12 h-screen flex flex-col bg-sidebar border-r border-sidebar-border", className)}>
            <div className="space-y-4 py-4 backdrop-blur-xl bg-sidebar/50">
                <div className="px-3 py-2">
                    <Link href="/dashboard" className="flex items-center pl-3 mb-14">
                        <ShieldAlert className="h-8 w-8 mr-4 text-destructive animate-pulse" />
                        <span className="text-2xl font-bold tracking-tighter text-foreground">
                            Geo-Sentinel
                        </span>
                    </Link>
                    <div className="space-y-1">
                        {routes.map((route) => (
                            <Button
                                key={route.href}
                                variant={pathname === route.href ? "secondary" : "ghost"}
                                className={cn(
                                    "w-full justify-start text-sm font-medium transition-all hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                                    pathname === route.href
                                        ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-[0_0_15px_rgba(255,255,255,0.1)]"
                                        : "text-muted-foreground",
                                )}
                                asChild
                            >
                                <Link href={route.href}>
                                    <route.icon className={cn("h-5 w-5 mr-3", route.color)} />
                                    {route.label}
                                    {route.active && (
                                        <Badge variant="destructive" className="ml-auto text-[10px] h-5 px-1.5 animate-pulse">
                                            LIVE
                                        </Badge>
                                    )}
                                </Link>
                            </Button>
                        ))}
                    </div>
                </div>
            </div>
            <div className="mt-auto px-3 py-4">
                <div className="flex items-center gap-4 px-3 py-2 rounded-lg bg-sidebar-accent/50 border border-sidebar-border/50">
                    <Avatar className="h-9 w-9 border border-sidebar-border">
                        <AvatarImage src="/avatars/01.png" alt="@dispatcher" />
                        <AvatarFallback>DX</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                        <span className="text-xs font-semibold text-foreground">Dispatcher X</span>
                        <span className="text-[10px] text-muted-foreground">Unit: Alpha-1</span>
                    </div>
                    <Settings className="ml-auto h-4 w-4 text-muted-foreground cursor-pointer hover:text-foreground" />
                </div>
            </div>
        </div>
    )
}

export function MobileSidebar() {
    return (
        <Sheet>
            <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                    <Menu />
                </Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0 bg-sidebar w-72">
                <Sidebar className="border-none" />
            </SheetContent>
        </Sheet>
    )
}

export function Header() {
    return (
        <div className="flex items-center p-4 border-b border-sidebar-border/40 bg-background/50 backdrop-blur-md sticky top-0 z-50 h-16">
            <MobileSidebar />
            <div className="ml-auto flex items-center gap-x-4">
                <Badge variant="outline" className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20 px-3 py-1">
                    <span className="relative flex h-2 w-2 mr-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    System Operational
                </Badge>
            </div>
        </div>
    )
}
