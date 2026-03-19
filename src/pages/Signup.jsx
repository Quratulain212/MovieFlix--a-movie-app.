import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

export default function Signup() {
  const user = useSelector((state) => state.auth.user);

  if (user) {
    return <Navigate to="/" />; 
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f0f0f]">
      <div className="bg-[#1a1a1a] p-8 rounded-lg shadow-lg w-[350px]">
        <h2 className="text-2xl font-bold text-white mb-6 text-center">
          Sign Up
        </h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full mb-4 p-2 rounded bg-gray-800 text-white"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full mb-4 p-2 rounded bg-gray-800 text-white"
        />

        <button className="w-full bg-green-600 py-2 rounded hover:bg-green-500">
          Sign Up
        </button>
      </div>
    </div>
  );
}