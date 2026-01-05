import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import HeroPic from "../assets/HeroPic.png";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [loginError, setLoginError] = useState(""); // replaced firebaseError
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  // -----------------------------
  // VALIDATION HANDLER
  // -----------------------------
  const validateForm = () => {
    let valid = true;

    setEmailError("");
    setPasswordError("");
    setLoginError("");

    // EMAIL
    if (!email.trim()) {
      setEmailError("Email is required");
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setEmailError("Enter a valid email");
      valid = false;
    }

    // PASSWORD
    if (!password.trim()) {
      setPasswordError("Password is required");
      valid = false;
    } else if (password.length < 6) {
      setPasswordError("Password must be at least 6 characters");
      valid = false;
    }

    return valid;
  };

  // -----------------------------
  // LOGIN (NO FIREBASE)
  // -----------------------------
  const handleLogin = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      // 🔥 Replace this later with your backend API call
      // Example:
      // const res = await fetch("/api/login", { method: "POST", body: JSON.stringify({ email, password }) });

      // For now:
      alert("Login submitted (no Firebase). Add backend logic here.");

      navigate("/");
    } catch (err) {
      setLoginError("Login failed. Try again.");
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center relative"
      style={{
        backgroundImage: `url(${HeroPic})`,
      }}
    >
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>

      <div className="relative z-10 w-full max-w-md bg-white/20 backdrop-blur-xl p-10 rounded-3xl border border-white/30 shadow-[0_0_30px_rgba(255,255,255,0.3)]">
        <div className="w-24 h-24 mx-auto rounded-full overflow-hidden border border-white/40 shadow-[0_0_15px_rgba(255,255,255,0.4)] mb-6">
          <img
            src="https://st3.depositphotos.com/9998432/13335/v/450/depositphotos_133351928-stock-illustration-default-placeholder-man-and-woman.jpg"
            alt="profile"
            className="w-full h-full object-cover"
          />
        </div>

        <h2 className="text-3xl text-white text-center font-semibold mb-6 drop-shadow-[0_0_10px_rgba(255,255,255,0.7)]">
          Welcome Back
        </h2>

        {/* Login Error */}
        {loginError && (
          <p className="text-red-400 text-center text-sm mb-4">
            {loginError}
          </p>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          {/* EMAIL */}
          <div>
            <label className="text-white text-sm font-medium">
              Email Address
            </label>
            <input
              type="email"
              placeholder="Enter your email..."
              className="mt-1 w-full px-4 py-3 bg-white/10 text-white border border-white/20 rounded-xl focus:ring-2 focus:ring-white/70 outline-none placeholder-white/50"
              onChange={(e) => setEmail(e.target.value)}
            />
            {emailError && (
              <p className="text-red-300 text-xs mt-1">{emailError}</p>
            )}
          </div>

          {/* PASSWORD */}
          <div className="relative">
            <label className="text-white text-sm font-medium">Password</label>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password..."
              className="mt-1 w-full px-4 py-3 bg-white/10 text-white border border-white/20 rounded-xl focus:ring-2 focus:ring-white/70 outline-none placeholder-white/50"
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 bottom-3 bg-blue-500 text-white px-3 py-1 text-xs rounded-xl backdrop-blur-xl"
            >
              {showPassword ? "Hide" : "Show"}
            </button>

            {passwordError && (
              <p className="text-red-300 text-xs mt-1">{passwordError}</p>
            )}
          </div>

          {/* LOGIN BUTTON */}
          <button className="w-full py-3 bg-blue-500 text-white rounded-xl font-semibold hover:bg-blue-500/80 transition shadow-[0_0_15px_rgba(255,255,255,0.5)] active:scale-95">
            Login
          </button>
        </form>

        <p className="mt-5 text-center text-white">
          Don't have an account?{" "}
          <Link to="/signup" className="text-white font-semibold underline">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
