import { Link, useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { LogIn } from "lucide-react";
import { auth, googleProvider } from "@/lib/firebase";
import { signInWithPopup } from "firebase/auth";
import { toast } from "sonner";

const Login = () => {
  const navigate = useNavigate();

  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;

      // We will sync with database in a separate step or via a hook/effect
      toast.success(`Welcome back, ${user.displayName}!`);
      navigate("/");
    } catch (error) {
      console.error("Login failed:", error);
      toast.error(error instanceof Error ? error.message : "Failed to sign in. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="flex items-center justify-center px-6 py-20">
        <div className="w-full max-w-md">
          <div className="startup-card text-center">
            <h1 className="text-3xl font-black mb-2">Welcome Back</h1>
            <p className="text-muted-foreground mb-8">
              Sign in to submit your startup and connect with entrepreneurs.
            </p>

            <button
              onClick={handleGoogleLogin}
              className="w-full flex items-center justify-center gap-3 bg-foreground text-background font-bold py-3.5 px-6 rounded-full text-base hover:opacity-80 transition-opacity"
            >
              <LogIn size={22} />
              Sign in with Google
            </button>

            <p className="text-xs text-muted-foreground mt-6">
              By signing in, you agree to our{" "}
              <span className="underline cursor-pointer">Terms of Service</span> and{" "}
              <span className="underline cursor-pointer">Privacy Policy</span>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
