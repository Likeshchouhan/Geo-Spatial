export default function Legend() {
  const items = [
    { color: "#d7191c", label: "0 - 0.5" },
    { color: "#fdae61", label: "0.5 - 0.75" },
    { color: "#ffffbf", label: "0.75 - 1" },
    { color: "#a6d96a", label: "1 - 1.5" },
    { color: "#1a9641", label: "1.5 - 2" }
  ];

  return (
    <div className="bg-white shadow-md rounded p-3 text-sm">
      <h3 className="font-semibold mb-2">Cropping Intensity</h3>
      {items.map(item => (
        <div key={item.label} className="flex items-center gap-2 mb-1">
          <span className="w-4 h-4 inline-block rounded" style={{ background: item.color }} />
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  );
}
