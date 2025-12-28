"use server"

import { getDisasterFeed, DisasterNewsItem } from "@/lib/data/feeds";
import { summarizeNews, AIAnalysis } from "@/lib/gemini/summarizer";

export interface EnrichedDisasterItem extends DisasterNewsItem {
    ai_analysis?: AIAnalysis;
}

export async function fetchRealTimeAlerts(): Promise<EnrichedDisasterItem[]> {
    const news = await getDisasterFeed();

    // Limit AI processing to first 5 items to save tokens/time for this demo
    const recentNews = news.slice(0, 5);

    const enrichedNews = await Promise.all(recentNews.map(async (item) => {
        const analysis = await summarizeNews(item.title, item.contentSnippet);
        return { ...item, ai_analysis: analysis };
    }));

    return enrichedNews;
}
