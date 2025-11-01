"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import AuthHero from "../../../components/auth/AuthHero";
import AuthCard from "../../../components/auth/AuthCard";

export default function AdminLogin() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [capsLockActive, setCapsLockActive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    // Check if session already exists
    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    if (token && user.role === "admin") {
      router.push("/admin/dashboard");
    }
  }, [router]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    if (error) setError("");
  };

  const handleKeyUp = (e) => {
    if (e.getModifierState && e.getModifierState("CapsLock")) {
      setCapsLockActive(true);
    } else {
      setCapsLockActive(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    setLoading(true);
    setError("");

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/auth/login`,
        {
          email: formData.email,
          password: formData.password,
          rememberMe,
        }
      );

      if (response.data.success && response.data.data.user.role === "admin") {
        // Store token and user data
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("user", JSON.stringify(response.data.data.user));

        // Set default authorization header
        axios.defaults.headers.common["Authorization"] = `Bearer ${response.data.token}`;

        // Redirect to admin dashboard
        router.push("/admin/dashboard");
      } else {
        setError("Access denied. Admin privileges required.");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-50 dark:bg-gray-950 transition-colors duration-200">
      
      {/* Visual Branding Section */}
      <AuthHero type="admin" />

      {/* Form Credentials Section */}
      <AuthCard
        title="Admin Login"
        subtitle="Access the central administration control dashboard"
        error={error}
      >
        <form onSubmit={handleSubmit} className="space-y-5" onKeyUp={handleKeyUp}>
          
          {/* Email Address */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
              Email Address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 text-sm border border-gray-200 dark:border-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-gray-50/50 dark:bg-gray-950 text-gray-900 dark:text-white transition-all font-semibold"
              placeholder="admin@example.com"
              aria-label="Email Address"
              aria-required="true"
            />
          </div>

          {/* Password */}
          <div className="flex flex-col gap-1.5 relative">
            <label htmlFor="password" className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                required
                value={formData.password}
                onChange={handleChange}
                className="w-full px-4 py-3 pr-10 text-sm border border-gray-200 dark:border-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-gray-50/50 dark:bg-gray-950 text-gray-900 dark:text-white transition-all font-semibold"
                placeholder="••••••••"
                aria-label="Password"
                aria-required="true"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-3.5 text-gray-400 hover:text-gray-600 dark:hover:text-white transition-colors"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                )}
              </button>
            </div>

            {/* Caps Lock warning indicator */}
            {capsLockActive && (
              <p className="text-[10px] font-bold text-amber-600 dark:text-amber-450 mt-1 flex items-center gap-1">
                <svg className="w-3 h-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                Warning: Caps Lock is ON
              </p>
            )}
          </div>

          {/* Remember Me and Actions */}
          <div className="flex items-center justify-between gap-2 pt-1">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4.5 h-4.5 rounded-lg border-gray-300 dark:border-gray-700 text-blue-600 focus:ring-blue-500/20 cursor-pointer"
                aria-label="Keep me signed in for 30 days"
              />
              <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">Remember Me</span>
            </label>
            <button
              type="button"
              onClick={() => router.push("/")}
              className="text-xs font-bold text-blue-600 hover:text-blue-700 transition-colors"
            >
              Cancel
            </button>
          </div>

          {/* Secure Login Badge */}
          <div className="p-3 bg-gray-50 dark:bg-gray-950 border border-gray-150 dark:border-gray-900 rounded-xl flex items-center justify-between text-[10px] font-bold text-gray-400 dark:text-gray-500">
            <span className="flex items-center gap-1">
              <svg className="w-3.5 h-3.5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1.323l3.945 1.183a1 1 0 01.697.952V10c0 4.142-2.5 7.5-5.642 7.5S4.358 14.142 4.358 10V6.458a1 1 0 01.697-.952L9 4.323V3a1 1 0 011-1z" clipRule="evenodd" />
              </svg>
              AES-256 Connection Secured
            </span>
            <span className="uppercase tracking-widest text-[9px] px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-500 border border-blue-500/25">SSL</span>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white py-3.5 px-4 rounded-xl font-bold text-sm shadow-md hover:shadow-lg transition-all duration-205 flex items-center justify-center cursor-pointer border border-transparent"
          >
            {loading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Authorizing session...
              </>
            ) : (
              "Secure Login"
            )}
          </button>
        </form>

        {/* Demo Credentials */}
        <div className="mt-6 p-4 bg-gray-50/50 dark:bg-gray-950/40 border border-gray-150 dark:border-gray-900 rounded-2xl">
          <h3 className="text-xs font-bold text-gray-550 dark:text-gray-400 mb-2 uppercase tracking-wider">Demo Admin Credentials:</h3>
          <p className="text-xs font-semibold text-gray-500 dark:text-gray-400">Email: <span className="text-gray-900 dark:text-white font-bold">admin@example.com</span></p>
          <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mt-1">Password: <span className="text-gray-900 dark:text-white font-bold">Password123</span></p>
        </div>
      </AuthCard>
    </div>
  );
}
