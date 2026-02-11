import { Link } from "react-router-dom";
import { LogIn, LogOut, Plus } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { auth } from "@/lib/firebase";
import { signOut } from "firebase/auth";
import { toast } from "sonner";

const Navbar = () => {
  const { user } = useAuth();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast.success("Successfully logged out");
      window.location.href = "/";
    } catch (error) {
      toast.error("Failed to log out");
    }
  };

  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-background border-b">
      <Link to="/" className="text-2xl font-black tracking-tight">
        <span className="text-primary">YC</span>
        <span>Directory</span>
        <span className="text-primary">'/~</span>
      </Link>
      <div className="flex items-center gap-3">
        {user ? (
          <>
            <Link
              to="/create"
              className="flex items-center gap-2 bg-primary text-primary-foreground rounded-lg px-4 py-2 font-semibold text-sm hover:opacity-90 transition-opacity"
            >
              <Plus size={18} />
              Create
            </Link>
            <Link to={`/profile/${user.uid}`}>
              <img
                src={user.photoURL || `https://api.dicebear.com/9.x/adventurer/svg?seed=${user.displayName}`}
                alt={user.displayName || "User"}
                className="w-9 h-9 rounded-full bg-muted hover:ring-2 hover:ring-primary transition-all"
              />
            </Link>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 border-2 border-foreground rounded-lg px-4 py-2 font-semibold text-sm hover:bg-muted transition-colors"
            >
              <LogOut size={18} />
              Logout
            </button>
          </>
        ) : (
          <Link
            to="/login"
            className="flex items-center gap-2 border-2 border-foreground rounded-lg px-4 py-2 font-semibold text-sm hover:bg-muted transition-colors"
          >
            <LogIn size={18} />
            Login
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
