# Raichur Cropping Intensity Interactive Map

This project visualizes village-level cropping intensity data for Raichur District from hydrological year 2005–06 to 2023–24 using an interactive web map.

# Tech Stack
- React (Vite)
- Leaflet.js
- Tailwind CSS
- GeoJSON (client-side processing)

# Features
- Interactive zoomable map of villages
- Color-coded polygons based on cropping intensity legend
- Default view shows average cropping intensity across all years
- User can select start year and end year to dynamically recalculate averages
- Popups show village name and computed average

# Development Process
1. Loaded the GeoJSON file containing village boundaries and yearly cropping intensity values.
2. Implemented a utility function to calculate average cropping intensity for a given year range.
3. Created a color scale function based on the provided legend.
4. Rendered GeoJSON layers using Leaflet and styled each feature dynamically.
5. Added year-range input controls to allow interactive filtering.
6. Optimized map re-rendering using controlled component updates.

# Challenges Faced
- Handling missing or zero values in some year fields.
- Mapping legend color ranges correctly to computed averages.
- Ensuring GeoJSON re-rendered cleanly on filter change.

# Solutions
- Used defensive numeric parsing and fallback values.
- Centralized color logic in a utility function.
- Forced GeoJSON layer re-render using React keys.

#  How to Run Locally
```bash
npm install
npm run dev
