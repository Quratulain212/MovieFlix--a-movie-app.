import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/firebase";
import { setUser } from "../features/authSlice";

export default function Navbar({ search, setSearch }) {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth); 
      dispatch(setUser(null)); 
      navigate("/login");
    } catch (error) {
      console.log("Logout failed:", error);
    }
  };

  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-black text-white shadow-md">
      
      {/* Logo */}
      <Link to="/" className="text-2xl font-bold text-red-600">
        MovieFlix
      </Link>

      {/* Search */}
      <input
        type="text"
        placeholder="Search movies..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="px-3 py-1 rounded bg-gray-800 text-white outline-none w-[250px]"
      />

      {/* Auth */}
      <div className="flex gap-4">
        {user ? (
          <button
            onClick={handleLogout} // ✅ Correct handler
            className="bg-red-600 px-4 py-1 rounded hover:bg-red-500 transition"
          >
            Logout
          </button>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup" className="bg-red-600 px-4 py-1 rounded">
              Signup
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}