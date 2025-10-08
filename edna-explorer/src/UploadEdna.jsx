import { useNavigate } from "react-router-dom";

export default function UploadEdna() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-green-50">
      <h1 className="text-4xl font-bold mb-6">Upload eDNA File</h1>
      <input type="file" className="mb-4" />
      <button
        className="bg-green-600 text-white px-4 py-2 rounded mb-4"
        onClick={() => navigate("/map")}
      >
        Submit
      </button>
      <button
        className="text-green-600 underline"
        onClick={() => navigate("/guidelines")}
      >
        How to use
      </button>
    </div>
  );
}
