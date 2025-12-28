# Geo-Sentinel India 🇮🇳

**Geo-Sentinel India** is a next-generation **Disaster Intelligence Platform** designed to provide real-time situational awareness for emergency responders in India. It aggregates live data from verifiable sources, uses AI to summarize and localize intelligence, and offers a resilient, offline-ready command center.

![Geo-Sentinel Dashboard](https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbm90Zm91bmQ/giphy.gif)
*(Replace with actual screenshot)*

## 🚀 Key Features

*   **📡 Real-Time Intelligence Feed**: Aggregates live disaster news impacting India (Floods, Earthquakes, Cyclones) from Google News and official sources.
*   **🧠 AI Command Center (Gemini 1.5 Pro)**:
    *   **Summarization**: Condenses complex reports into actionable briefs.
    *   **Localization**: Instantly translates summaries between **English** and **Hindi**.
    *   **Risk Assessment**: Auto-classes events as CRITICAL, HIGH, or MODERATE.
*   **🗺️ Resilient Mapping**:
    *   **primary**: Google Maps Platform with advanced markers (Online).
    *   **fallback**: **Leaflet (OpenStreetMap)** auto-activates if API keys are missing/offline.
*   **🔌 Offline/Fallback Mode**: Fully functional "Passthrough Mode" that works without API keys, using heuristic keyword analysis and open-source maps.
*   **🚑 Resource Tracker**: Monitor and dispatch mock emergency units (Ambulance, Fire, Drone) with interactive controls.

## 🛠️ Tech Stack

*   **Framework**: Next.js 15 (App Router)
*   **Language**: TypeScript
*   **Styling**: Tailwind CSS + shadcn/ui (Crisis-Ready Dark Mode)
*   **AI**: Google Gemini 1.5 Pro
*   **Maps**: Google Maps JS API + Leaflet/React-Leaflet
*   **Data**: RSS Parser (Google News India Feed)

## 🏁 Getting Started

### 1. Clone the Repository
```bash
git clone https://github.com/aatif13/geo-sentinal.git
cd geo-sentinal
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment (Optional)
The app runs in **Offline Mode** out of the box. For full features, set up your keys:

1.  Copy the example file:
    ```bash
    cp env.example .env
    ```
2.  Add your keys (get them from [Google AI Studio](https://aistudio.google.com/) and [Google Cloud Console](https://console.cloud.google.com/)):
    ```env
    GEMINI_API_KEY="your_gemini_key"
    NEXT_PUBLIC_GOOGLE_MAPS_API_KEY="your_maps_key"
    ```

### 4. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the dashboard.

## ⚠️ Offline / Fallback Mode
If no API keys are provided:
*   **Map**: Switches to OpenStreetMap (Leaflet).
*   **Insights**: Uses keyword heuristics (e.g., "killed" = Critical) instead of LLM analysis.
*   **Feed**: Displays raw news snippets instead of AI summaries.

## 🤝 Contributing
Contributions are welcome! Please focus on adding more regional Indian data sources (IMD, CWC) to `src/lib/data/feeds.ts`.

---
*Built for the safety of 1.4 Billion.*
