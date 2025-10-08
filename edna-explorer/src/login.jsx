import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-blue-50">
      <h1 className="text-4xl font-bold mb-6">Login</h1>
      <input
        type="email"
        placeholder="Email"
        className="border p-2 mb-4 w-64"
      />
      <input
        type="password"
        placeholder="Password"
        className="border p-2 mb-4 w-64"
      />
      <button
        onClick={() => navigate("/role")}
        className="bg-blue-600 text-white px-4 py-2 rounded mb-4"
      >
        Login
      </button>
      <p>
        Don’t have an account?{" "}
        <Link to="/signup" className="text-blue-600">
          Signup
        </Link>
      </p>
    </div>
  );
}
