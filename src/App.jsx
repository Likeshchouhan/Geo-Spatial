import { useState } from "react";
import MapView from "./components/mapview";
import Legend from "./components/Legend";
import YearFilter from "./components/YearFilter";

export default function App() {
  const [startYear, setStartYear] = useState("");
  const [endYear, setEndYear] = useState("");

  return (
    <div className="h-screen w-screen flex flex-col">
      <header className="p-3 bg-slate-900 text-white font-semibold">
        Raichur District Cropping Intensity Map
      </header>

      <div className="p-3 flex gap-4 bg-gray-100">
        <YearFilter
          startYear={startYear}
          endYear={endYear}
          setStartYear={setStartYear}
          setEndYear={setEndYear}
        />
        <Legend />
      </div>

      <div className="flex-1">
        <MapView startYear={startYear} endYear={endYear} />
      </div>
    </div>
  );
}
