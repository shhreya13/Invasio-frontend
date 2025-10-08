import { useNavigate } from "react-router-dom";

export default function RoleSelection() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-yellow-50">
      <h1 className="text-4xl font-bold mb-6">Select Your Role</h1>
      <button
        className="bg-yellow-600 text-white px-4 py-2 rounded mb-4 w-48"
        onClick={() => navigate("/zone")}
      >
        Scientist
      </button>
      <button
        className="bg-yellow-600 text-white px-4 py-2 rounded mb-4 w-48"
        onClick={() => navigate("/zone")}
      >
        Ecologist
      </button>
      <button
        className="bg-yellow-600 text-white px-4 py-2 rounded w-48"
        onClick={() => navigate("/zone")}
      >
        Other
      </button>
    </div>
  );
}
