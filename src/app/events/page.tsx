import { fetchRealTimeAlerts } from "@/lib/data/actions"
import EventsList from "@/components/events-list"

export const dynamic = 'force-dynamic'

export default async function EventsPage() {
    console.log("Fetching alerts on server...");
    try {
        const events = await fetchRealTimeAlerts();
        console.log(`Fetched ${events.length} events.`);
        return <EventsList events={events} />;
    } catch (e) {
        console.error("Error in EventsPage:", e);
        return <div className="p-8 text-red-500">Failed to load events. Check server logs.</div>
    }
}
