import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import HeroPic from "../assets/HeroPic.png";

export default function AestheticSignup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });

  const [touched, setTouched] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const [valid, setValid] = useState({
    name: false,
    email: false,
    password: false,
    confirm: false,
  });

  const [isFormValid, setIsFormValid] = useState(false);

  // ---------- VALIDATORS ----------
  const validateName = (v) => v.trim().length >= 2;
  const validateEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  const validatePassword = (v) =>
    v.length >= 8 && /[A-Z]/.test(v) && /[0-9]/.test(v);
  const validateConfirm = (v) => v === form.password && v !== "";

  useEffect(() => {
    setValid({
      name: validateName(form.name),
      email: validateEmail(form.email),
      password: validatePassword(form.password),
      confirm: validateConfirm(form.confirm),
    });
  }, [form]);

  useEffect(() => {
    setIsFormValid(Object.values(valid).every(Boolean));
  }, [valid]);

  // ---------- HANDLERS ----------
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleBlur = (e) => {
    setTouched({ ...touched, [e.target.name]: true });
  };

  // ---------- NO FIREBASE SUBMIT ----------
  const handleSubmit = (e) => {
    e.preventDefault();

    setTouched({
      name: true,
      email: true,
      password: true,
      confirm: true,
    });

    if (!isFormValid) return;

    alert("Form submitted (no Firebase). Implement backend here.");

    setForm({ name: "", email: "", password: "", confirm: "" });
    setShowPassword(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative">
      <div
        className="absolute inset-0 bg-cover bg-center -z-10 before:absolute before:inset-0 before:bg-black/45"
        style={{
          backgroundImage: `url(${HeroPic})`,
        }}
      />

      <div className="max-w-md w-full mx-4 p-8 rounded-3xl shadow-2xl bg-white/30 backdrop-blur-md border border-white/20">
        <h2 className="text-2xl font-semibold mb-2 text-white drop-shadow">
          Create account
        </h2>

        <form onSubmit={handleSubmit} noValidate>
          {/* NAME */}
          <label className="block mb-4">
            <span className="text-sm text-white/90">Full name</span>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="FullName"
              className="mt-2 w-full rounded-xl px-4 py-2 bg-white/60 outline-none focus:ring-2 focus:ring-indigo-300"
            />
            {!valid.name && touched.name && (
              <p className="text-xs text-red-200 mt-1">
                Please enter at least 2 characters.
              </p>
            )}
          </label>

          {/* EMAIL */}
          <label className="block mb-4">
            <span className="text-sm text-white/90">Email</span>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="you@company.com"
              className="mt-2 w-full rounded-xl px-4 py-2 bg-white/60 outline-none focus:ring-2 focus:ring-indigo-300"
            />
            {!valid.email && touched.email && (
              <p className="text-xs text-red-200 mt-1">
                Enter a valid email address.
              </p>
            )}
          </label>

          {/* PASSWORD */}
          <label className="block mb-4 relative">
            <span className="text-sm text-white/90">Password</span>

            <div className="relative mt-2">
              <input
                name="password"
                type={showPassword ? "text" : "password"}
                value={form.password}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="At least 8 chars, 1 uppercase, 1 number"
                className="w-full rounded-xl px-4 py-2 bg-white/60 outline-none focus:ring-2 focus:ring-indigo-300"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/30 px-3 py-1 rounded-full text-sm backdrop-blur-md"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            {touched.password && (
              <p className="text-xs text-red-200 mt-1">
                {valid.password
                  ? "Strong password"
                  : "Must contain 8+ chars, uppercase & number"}
              </p>
            )}
          </label>

          {/* CONFIRM */}
          <label className="block mb-6">
            <span className="text-sm text-white/90">Confirm password</span>
            <input
              name="confirm"
              type={showPassword ? "text" : "password"}
              value={form.confirm}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Re-type your password"
              className="mt-2 w-full rounded-xl px-4 py-2 bg-white/60 outline-none focus:ring-2 focus:ring-indigo-300"
            />
            {!valid.confirm && touched.confirm && (
              <p className="text-xs text-red-200 mt-1">
                Passwords do not match.
              </p>
            )}
          </label>

          {/* SUBMIT */}
          <button
            disabled={!isFormValid}
            className={`w-full py-2 rounded-xl font-semibold transition ${
              isFormValid
                ? "bg-indigo-600 text-white hover:scale-[1.01]"
                : "bg-white/40 text-white cursor-not-allowed"
            }`}
          >
            Sign up
          </button>
        </form>

        <p className="text-xs mt-4 text-white/80">
          Already have an account?{" "}
          <Link to="/login" className="underline">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
