import { MapContainer, TileLayer, GeoJSON } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect, useState } from "react";
import { calculateAverage } from "../utils/calAverage";
import { getColor } from "../utils/colorScale";

export default function MapView({ startYear, endYear }) {
  const [geoData, setGeoData] = useState(null);

useEffect(() => {
  console.log("Fetching GeoJSON...");

  fetch("/data/Raichur_CI.geojson")
    .then(res => {
      console.log("Response status:", res.status);
      return res.json();
    })
    .then(data => {
      console.log("GeoJSON Data:", data);
      setGeoData(data);
    })
    .catch(err => {
      console.error("Fetch error:", err);
    });
}, []);

  function style(feature) {
    const avg = calculateAverage(feature.properties, startYear, endYear);
    return {
      fillColor: getColor(avg),
      weight: 1,
      opacity: 1,
      color: "#555",
      fillOpacity: 0.75
    };
  }

  function onEachFeature(feature, layer) {
    const avg = calculateAverage(feature.properties, startYear, endYear);
    layer.bindPopup(`
      <strong>${feature.properties.VILLAGE || "Village"}</strong><br/>
      Avg CI: ${avg.toFixed(2)}
    `);
  }

  if (!geoData) return <div className="p-4">Loading map...</div>;

  return (
    <MapContainer
      center={[16.2, 77.3]}
      zoom={9}
      className="h-full w-full"
    >
      <TileLayer
        attribution='&copy; OpenStreetMap contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <GeoJSON
        data={geoData}
        style={style}
        onEachFeature={onEachFeature}
        key={`${startYear}-${endYear}`} // force re-render
      />
    </MapContainer>
  );
}
