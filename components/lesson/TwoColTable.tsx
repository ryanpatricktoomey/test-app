export default function TwoColTable({
  rows,
  headers = ["English", "Korean"],
}: {
  rows: [string, string][];
  headers?: [string, string];
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className="grid grid-cols-2 bg-slate-100 text-sm font-medium text-slate-700">
        <div className="border-r border-slate-200 px-4 py-3">{headers[0]}</div>
        <div className="px-4 py-3">{headers[1]}</div>
      </div>

      {rows.map(([left, right], idx) => (
        <div key={`${left}-${idx}`} className="grid grid-cols-2 text-sm">
          <div className="border-r border-t border-slate-200 px-4 py-3 text-slate-800">
            {left}
          </div>
          <div className="border-t border-slate-200 px-4 py-3 text-slate-600">
            {right}
          </div>
        </div>
      ))}
    </div>
  );
}