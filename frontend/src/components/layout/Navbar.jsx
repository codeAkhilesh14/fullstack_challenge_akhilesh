import { useDispatch, useSelector } from "react-redux";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { FiLogOut, FiUser, FiZap } from "react-icons/fi";
import { logout } from "../../features/auth/authSlice.js";
import { APP_NAME } from "../../constants/app.js";

export const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const handleLogout = async () => {
    await dispatch(logout());
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link to={user ? "/app" : "/"} className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-400 text-slate-950">
            <FiZap />
          </span>
          <span className="hidden text-sm font-bold text-white sm:inline">{APP_NAME}</span>
          <span className="text-sm font-bold text-white sm:hidden">Peblo</span>
        </Link>

        {user ? (
          <nav className="flex items-center gap-2">
            {["Dashboard", "Workspace", "Archive"].map((item) => (
              <NavLink
                key={item}
                to={item === "Dashboard" ? "/app" : `/app/${item.toLowerCase()}`}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm transition ${isActive ? "bg-cyan-300/15 text-cyan-200" : "text-slate-300 hover:bg-white/5"}`
                }
              >
                {item}
              </NavLink>
            ))}
            <NavLink to="/app/profile" className="btn-secondary !px-3" title="Profile">
              <FiUser />
            </NavLink>
            <button className="btn-secondary !px-3" onClick={handleLogout} title="Logout">
              <FiLogOut />
            </button>
          </nav>
        ) : (
          <nav className="flex items-center gap-2">
            <Link className="btn-secondary" to="/login">
              Login
            </Link>
            <Link className="btn-primary" to="/signup">
              Signup
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
};
