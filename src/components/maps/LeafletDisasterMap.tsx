"use client"

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet"
import "leaflet/dist/leaflet.css"
import L from "leaflet"
import { useEffect } from "react"

// Fix for default Leaflet marker icons in Next.js
const iconUrl = "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png";
const iconRetinaUrl = "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png";
const shadowUrl = "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png";

const DefaultIcon = L.icon({
    iconUrl,
    iconRetinaUrl,
    shadowUrl,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

export default function LeafletDisasterMap() {
    // Center: India
    const position: [number, number] = [20.5937, 78.9629]

    return (
        <MapContainer center={position} zoom={5} style={{ height: "100%", width: "100%" }} className="outline-none">
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                className="map-tiles"
            />

            {/* Markers for Key Zones */}
            <Marker position={[28.6139, 77.2090]}>
                <Popup>New Delhi - Monitoring Zone</Popup>
            </Marker>
            <Marker position={[19.0760, 72.8777]}>
                <Popup>Mumbai - Coastal Watch</Popup>
            </Marker>
            <Marker position={[13.0827, 80.2707]}>
                <Popup>Chennai - Cyclone Risk</Popup>
            </Marker>
            <Marker position={[22.5726, 88.3639]}>
                <Popup>Kolkata - Flood Alert</Popup>
            </Marker>
        </MapContainer>
    )
}
