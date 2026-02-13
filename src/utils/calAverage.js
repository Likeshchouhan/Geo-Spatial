export function calculateAverage(properties, startYear, endYear) {
  const keys = Object.keys(properties).filter(k => k.startsWith("CI_"));

  const filtered = keys.filter(k => {
    const year = k.slice(3);
    if (startYear && year < startYear) return false;
    if (endYear && year > endYear) return false;
    return true;
  });

  const sum = filtered.reduce((acc, key) => acc + Number(properties[key] || 0), 0);
  return filtered.length ? sum / filtered.length : 0;
}
