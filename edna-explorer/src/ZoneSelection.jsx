import { useNavigate } from "react-router-dom";

export default function ZoneSelection() {
  const navigate = useNavigate();
  const zones = ["North", "South", "East", "West"];
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-purple-50">
      <h1 className="text-4xl font-bold mb-6">Select Zone</h1>
      <div className="flex gap-4">
        {zones.map((zone) => (
          <button
            key={zone}
            className="bg-purple-600 text-white px-4 py-2 rounded"
            onClick={() => navigate(`/ponds/${zone.toLowerCase()}`)}
          >
            {zone}
          </button>
        ))}
      </div>
    </div>
  );
}
