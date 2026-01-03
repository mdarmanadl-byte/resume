import { FaBook, FaHome, FaSignInAlt, FaSignOutAlt, FaUserPlus } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";

function Navbar({ isAuth, setIsAuth }) {
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("token");
    setIsAuth(false);
    navigate("/login");
  }

  return (
    <nav className="flex justify-between items-center px-6 py-4 border-b-2 border-amber-500 bg-gradient-to-r from-amber-400 to-amber-500 shadow-lg">
      <Link to="/" className="flex items-center space-x-2 text-white font-bold text-xl hover:text-amber-100 transition-colors">
        <FaBook className="text-2xl" />
        <span>Khatabook</span>
      </Link>

      <div className="flex items-center space-x-6">
        {!isAuth ? (
          <>
            <Link
              to="/login"
              className="flex items-center space-x-2 text-white hover:text-amber-100 transition-colors font-medium"
            >
              <FaSignInAlt />
              <span>Login</span>
            </Link>
            <Link
              to="/signup"
              className="flex items-center space-x-2 bg-white text-amber-600 px-4 py-2 rounded-lg hover:bg-amber-100 transition-colors font-medium"
            >
              <FaUserPlus />
              <span>Signup</span>
            </Link>
          </>
        ) : (
          <>
            <Link
              to="/"
              className="flex items-center space-x-2 text-white hover:text-amber-100 transition-colors font-medium"
            >
              <FaHome />
              <span>Home</span>
            </Link>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors font-medium"
            >
              <FaSignOutAlt />
              <span>Logout</span>
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
