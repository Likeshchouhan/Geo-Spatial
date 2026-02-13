export function getColor(value) {
  if (value < 0.5) return "#d7191c";
  if (value < 0.75) return "#fdae61";
  if (value < 1) return "#ffffbf";
  if (value < 1.5) return "#a6d96a";
  return "#1a9641";
}
