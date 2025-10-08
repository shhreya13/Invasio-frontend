import { useParams, useNavigate } from "react-router-dom";

export default function PondList() {
  const { zone } = useParams();
  const navigate = useNavigate();

  // Example ponds
  const ponds = {
    north: ["Pond A", "Pond B"],
    south: ["Pond C", "Pond D"],
    east: ["Pond E", "Pond F"],
    west: ["Pond G", "Pond H"],
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-blue-50">
      <h1 className="text-4xl font-bold mb-6">Ponds in {zone}</h1>
      <div className="flex flex-col gap-4">
        {ponds[zone]?.map((pond) => (
          <button
            key={pond}
            className="bg-blue-600 text-white px-4 py-2 rounded"
            onClick={() => navigate("/upload")}
          >
            {pond}
          </button>
        ))}
      </div>
    </div>
  );
}
