import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signupUser } from "../utils/api/auth";
import { AuthContext } from "../context/AuthContext";

export default function Signup() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { dispatch } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.name || !form.email || !form.password) {
      setError("All fields are required.");
      return;
    }

    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setIsLoading(true);

    try {
      const data = await signupUser(form);

      if (data.success) {
        dispatch({
          type: "LOGIN_SUCCESS",
          payload: { user: data.data.user, token: data.data.token },
        });
        navigate("/");
      } else {
        setError(data.error || "Signup failed.");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#111111] flex items-center justify-center px-4">
      {/* Subtle background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#312EB5]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-md relative z-10">
        {/* Logo / Brand */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[#312EB5] to-[#4F46E5] mb-4 shadow-lg shadow-[#312EB5]/20">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-white tracking-tight">
            Create Account
          </h1>
          <p className="text-[#7b7b7b] mt-2 text-sm">
            Start organizing your notes today
          </p>
        </div>

        {/* Card */}
        <div className="bg-[#181818] rounded-2xl border border-[#232323] shadow-2xl shadow-black/40 p-6 sm:p-8">
          {error && (
            <div className="mb-5 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm flex items-center gap-2">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="15" y1="9" x2="9" y2="15" />
                <line x1="9" y1="9" x2="15" y2="15" />
              </svg>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-[#a3a3a3] mb-2">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="John Doe"
                autoComplete="name"
                className="w-full bg-[#232323] text-white px-4 py-3 rounded-xl outline-none border border-transparent focus:border-[#312EB5] focus:ring-1 focus:ring-[#312EB5]/50 transition-all duration-200 placeholder:text-[#555]"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-[#a3a3a3] mb-2">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                autoComplete="email"
                className="w-full bg-[#232323] text-white px-4 py-3 rounded-xl outline-none border border-transparent focus:border-[#312EB5] focus:ring-1 focus:ring-[#312EB5]/50 transition-all duration-200 placeholder:text-[#555]"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-[#a3a3a3] mb-2">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Min. 6 characters"
                autoComplete="new-password"
                className="w-full bg-[#232323] text-white px-4 py-3 rounded-xl outline-none border border-transparent focus:border-[#312EB5] focus:ring-1 focus:ring-[#312EB5]/50 transition-all duration-200 placeholder:text-[#555]"
              />
              {form.password && (
                <div className="mt-2 flex items-center gap-2">
                  <div className="flex-1 h-1 rounded-full bg-[#232323] overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        form.password.length < 6
                          ? "w-1/3 bg-red-500"
                          : form.password.length < 10
                          ? "w-2/3 bg-yellow-500"
                          : "w-full bg-green-500"
                      }`}
                    />
                  </div>
                  <span
                    className={`text-xs ${
                      form.password.length < 6
                        ? "text-red-400"
                        : form.password.length < 10
                        ? "text-yellow-400"
                        : "text-green-400"
                    }`}
                  >
                    {form.password.length < 6
                      ? "Weak"
                      : form.password.length < 10
                      ? "Good"
                      : "Strong"}
                  </span>
                </div>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#312EB5] to-[#4F46E5] text-white font-semibold 
                hover:from-[#3d3ad0] hover:to-[#5B54F0] transition-all duration-300 
                shadow-lg shadow-[#312EB5]/25 hover:shadow-[#312EB5]/40
                disabled:opacity-50 disabled:cursor-not-allowed
                active:scale-[0.98] cursor-pointer"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg
                    className="animate-spin h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <circle
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="3"
                      className="opacity-25"
                    />
                    <path
                      d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 00-8 8h4z"
                      fill="currentColor"
                      className="opacity-75"
                    />
                  </svg>
                  Creating account...
                </span>
              ) : (
                "Create Account"
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-[#232323]" />
            <span className="text-xs text-[#555] uppercase tracking-wider">
              or
            </span>
            <div className="flex-1 h-px bg-[#232323]" />
          </div>

          {/* Login Link */}
          <p className="text-center text-[#7b7b7b] text-sm">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-[#6366F1] hover:text-[#818CF8] font-medium transition-colors duration-200"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
