import { Link, useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-green-50">
      <h1 className="text-4xl font-bold mb-6">Signup</h1>
      <input type="text" placeholder="Name" className="border p-2 mb-4 w-64" />
      <input type="email" placeholder="Email" className="border p-2 mb-4 w-64" />
      <input
        type="password"
        placeholder="Password"
        className="border p-2 mb-4 w-64"
      />
      <button
        onClick={() => navigate("/role")}
        className="bg-green-600 text-white px-4 py-2 rounded mb-4"
      >
        Signup
      </button>
      <p>
        Already have an account?{" "}
        <Link to="/" className="text-green-600">
          Login
        </Link>
      </p>
    </div>
  );
}
