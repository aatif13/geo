import Parser from "rss-parser";

const parser = new Parser();

export interface DisasterNewsItem {
    title: string;
    link: string;
    pubDate: string;
    content: string;
    contentSnippet: string;
    source: string;
    guid: string;
}

const GOOGLE_NEWS_INDIA_RSS = "https://news.google.com/rss/search?q=India+floods+OR+earthquake+OR+cyclone+OR+landslide+when:1d&hl=en-IN&gl=IN&ceid=IN:en";
// Placeholder for a resilient IMD/Government feed if available via RSS
// const IMD_RSS = "https://mausam.imd.gov.in/rss/warning_rss.php"; 

export async function getDisasterFeed(): Promise<DisasterNewsItem[]> {
    try {
        const feed = await parser.parseURL(GOOGLE_NEWS_INDIA_RSS);

        return feed.items.map((item) => ({
            title: item.title || "Untitled Alert",
            link: item.link || "#",
            pubDate: item.pubDate || new Date().toISOString(),
            content: item.content || "",
            contentSnippet: item.contentSnippet || "",
            source: "Google News (India)",
            guid: item.guid || Math.random().toString(36).substring(7),
        }));
    } catch (error) {
        console.error("Failed to fetch RSS feed:", error);
        return [];
    }
}
