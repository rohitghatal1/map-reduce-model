import { useState } from "react";

const MapReduce = () => {
  const [input, setInput] = useState<string>(
    "big data needs distributed systems and distributed systems need map reduce"
  );

  const [mapped, setMapped] = useState<any>([]);
  const [shuffled, setShuffled] = useState<any>({});
  const [reduced, setReduced] = useState<any>([]);

  const handleMap = () => {
    const words = input
      .toLocaleLowerCase()
      .replace(/[^a-z\s]/g, "")
      .split(/\s+/)
      .filter(Boolean);

    const pairs = words.map((w) => ({ key: w, value: 1 }));

    setMapped(pairs);
    setShuffled({});
    setReduced([]);
  };

  const handleShuffle = () => {
    const grouped: any = {};
    mapped.forEach(({ key, value }: any) => {
      if (!grouped[key]) grouped[key] = [];
      grouped[key].push(value);
    });

    setShuffled(grouped);
    setReduced([]);
  };

  const handleReduce = () => {
    const result = Object.entries(shuffled).map(([key, values]) => ({
      key,
      value: (values as any[]).reduce((sum: any, v: any) => sum + v, 0),
    }));

    setReduced(result);
  };

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">MapReduce Model</h1>

        <textarea
          rows={4}
          className="w-full p-3 rounded border border-gray-700 bg-gray-900 focus:outline-none focus:ring focus:ring-indigo-500 mb-4"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <div className="flex gap-3 mb-8">
          <button
            onClick={handleMap}
            className="px-4 py-2 rounded bg-indigo-600 hover:bg-indigo-700"
          >
            Map
          </button>

          <button
            onClick={handleShuffle}
            disabled={!mapped.length}
            className={`px-4 py-2 rounded ${
              mapped.length
                ? "bg-blue-600 hover:bg-blue-700"
                : "bg-gray-700 cursor-not-allowed"
            }`}
          >
            Shuffle
          </button>

          <button
            onClick={handleReduce}
            disabled={!Object.keys(shuffled).length}
            className={`px-4 py-2 rounded ${
              Object.keys(shuffled).length
                ? "bg-emerald-600 hover:bg-emerald-700"
                : "bg-gray-700 cursor-not-allowed"
            }`}
          >
            Reduce
          </button>
        </div>

        <div className="space-y-8">
          <section>
            <h2 className="text-xl font-semibold mb-3">1️⃣ Map Output</h2>
            <div className="bg-gray-900 border border-gray-800 rounded p-3 space-y-1">
              {mapped.length === 0 && <div>Run Map first.</div>}
              {mapped.map((p: any, i: any) => (
                <div key={i}>
                  ({p.key}, {p.value})
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">
              2️⃣ Shuffle (Group by Key)
            </h2>
            <div className="bg-gray-900 border border-gray-800 rounded p-3 space-y-1">
              {!Object.keys(shuffled).length && <div>Run Shuffle.</div>}
              {Object.entries(shuffled).map(([k, v]) => (
                <div key={k}>
                  {k}: [{(v as any).join(", ")}]
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">
              3️⃣ Reduce (Aggregate)
            </h2>
            <div className="bg-gray-900 border border-gray-800 rounded p-3 space-y-1">
              {reduced.length === 0 && <div>Run Reduce.</div>}
              {reduced.map((r: any) => (
                <div key={r.key}>
                  ({r.key}, {r.value})
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default MapReduce;
