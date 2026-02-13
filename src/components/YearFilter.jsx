export default function YearFilter({ startYear, endYear, setStartYear, setEndYear }) {
  const years = [
    "0506","0607","0708","0809","0910","1011","1112","1213","1314",
    "1415","1516","1617","1718","1819","1920","2021","2122","2223","2324"
  ];

  return (
    <div className="bg-white shadow-md rounded p-3 flex gap-3 items-center">
      <div>
        <label className="text-sm font-medium">Start Year</label>
        <select
          className="border rounded px-2 py-1 ml-2"
          value={startYear}
          onChange={e => setStartYear(e.target.value)}
        >
          <option value="">All</option>
          {years.map(y => <option key={y} value={y}>{y}</option>)}
        </select>
      </div>

      <div>
        <label className="text-sm font-medium">End Year</label>
        <select
          className="border rounded px-2 py-1 ml-2"
          value={endYear}
          onChange={e => setEndYear(e.target.value)}
        >
          <option value="">All</option>
          {years.map(y => <option key={y} value={y}>{y}</option>)}
        </select>
      </div>
    </div>
  );
}
