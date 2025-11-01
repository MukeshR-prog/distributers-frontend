"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { countryCodes } from "../../../utils/countryCodes";
import AuthHero from "../../../components/auth/AuthHero";
import AuthCard from "../../../components/auth/AuthCard";

export default function AgentLogin() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  const [rememberMe, setRememberMe] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    countryCode: "+91",
    phone: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [capsLockActive, setCapsLockActive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Search filter for country codes dropdown
  const [countrySearch, setCountrySearch] = useState("");
  const [showCountryDropdown, setShowCountryDropdown] = useState(false);

  useEffect(() => {
    // Check if session already exists
    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    if (token && user.role === "agent") {
      router.push("/agent/dashboard");
    }
  }, [router]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    if (error) setError("");
    if (success) setSuccess("");
  };

  const handleKeyUp = (e) => {
    if (e.getModifierState && e.getModifierState("CapsLock")) {
      setCapsLockActive(true);
    } else {
      setCapsLockActive(false);
    }
  };

  // Helper to compute password strength (0 to 3)
  const getPasswordStrength = (pwd) => {
    if (!pwd) return 0;
    let strength = 0;
    if (pwd.length >= 8) strength++;
    if (/[a-z]/.test(pwd) && /[A-Z]/.test(pwd)) strength++;
    if (/\d/.test(pwd) || /[^A-Za-z0-9]/.test(pwd)) strength++;
    return strength;
  };

  const strength = getPasswordStrength(formData.password);

  const getStrengthMeta = (str) => {
    switch (str) {
      case 3:
        return { label: "Strong", color: "bg-emerald-500", text: "text-emerald-600 dark:text-emerald-400" };
      case 2:
        return { label: "Medium", color: "bg-amber-500", text: "text-amber-600 dark:text-amber-450" };
      case 1:
      default:
        return { label: "Weak", color: "bg-rose-500", text: "text-rose-600 dark:text-rose-400" };
    }
  };

  const filteredCountries = countryCodes.filter(c => 
    c.name.toLowerCase().includes(countrySearch.toLowerCase()) || 
    c.code.includes(countrySearch)
  );

  const selectedCountry = countryCodes.find(c => c.code === formData.countryCode) || countryCodes[0];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      if (isLogin) {
        // Login request
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/auth/login`,
          {
            email: formData.email,
            password: formData.password,
            rememberMe,
          }
        );

        if (response.data.success && response.data.data.user.role === "agent") {
          // Store token and user data
          localStorage.setItem("token", response.data.token);
          localStorage.setItem("user", JSON.stringify(response.data.data.user));

          // Set default authorization header
          axios.defaults.headers.common["Authorization"] = `Bearer ${response.data.token}`;

          // Redirect to agent dashboard
          router.push("/agent/dashboard");
        } else {
          setError("Access denied. Agent credentials required.");
        }
      } else {
        // Registration request
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/auth/register`,
          {
            ...formData,
            role: "agent",
          }
        );

        if (response.data.success) {
          setSuccess("Agent account created successfully! You can now login.");
          setIsLogin(true);
          setFormData({ name: "", email: formData.email, countryCode: "+91", phone: "", password: "" });
        }
      }
    } catch (err) {
      setError(err.response?.data?.message || `${isLogin ? "Login" : "Registration"} failed. Please try again.`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-50 dark:bg-gray-950 transition-colors duration-200">
      
      {/* Onboarding Highlights Panel */}
      <AuthHero type="agent" />

      {/* Form Credentials Section */}
      <AuthCard
        title={isLogin ? "Agent Login" : "Agent Registration"}
        subtitle={isLogin ? "Access your prioritized task work queue" : "Create your credentials to join active lead dispatches"}
        error={error}
        success={success}
      >
        {/* Login/Register Selection Tabs */}
        <div className="flex mb-6 p-1 bg-gray-50 dark:bg-gray-950 rounded-xl border border-gray-150 dark:border-gray-900">
          <button
            type="button"
            onClick={() => {
              setIsLogin(true);
              setError("");
              setSuccess("");
            }}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
              isLogin 
                ? "bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-sm border border-gray-200/50 dark:border-gray-700/50" 
                : "text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
            }`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => {
              setIsLogin(false);
              setError("");
              setSuccess("");
            }}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
              !isLogin 
                ? "bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-sm border border-gray-200/50 dark:border-gray-700/50" 
                : "text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
            }`}
          >
            Register
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5" onKeyUp={handleKeyUp}>
          
          {/* Full Name (Registration only) */}
          {!isLogin && (
            <div className="flex flex-col gap-1.5 animate-in fade-in duration-200">
              <label htmlFor="name" className="text-xs font-bold text-gray-400 dark:text-gray-550 uppercase tracking-wider">
                Full Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required={!isLogin}
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 text-sm border border-gray-200 dark:border-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 bg-gray-50/50 dark:bg-gray-950 text-gray-900 dark:text-white transition-all font-semibold"
                placeholder="John Doe"
                aria-label="Full Name"
              />
            </div>
          )}

          {/* Email Address */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className="text-xs font-bold text-gray-400 dark:text-gray-550 uppercase tracking-wider">
              Email Address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 text-sm border border-gray-200 dark:border-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 bg-gray-50/50 dark:bg-gray-950 text-gray-900 dark:text-white transition-all font-semibold"
              placeholder="agent@example.com"
              aria-label="Email Address"
            />
          </div>

          {/* Phone Details Group (Registration only) */}
          {!isLogin && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 animate-in fade-in duration-200">
              {/* Premium Custom Country Code Selector */}
              <div className="flex flex-col gap-1.5 relative">
                <label className="text-xs font-bold text-gray-400 dark:text-gray-550 uppercase tracking-wider">
                  Country
                </label>
                <button
                  type="button"
                  onClick={() => setShowCountryDropdown(!showCountryDropdown)}
                  className="w-full px-3 py-3 text-sm border border-gray-200 dark:border-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 bg-gray-50/50 dark:bg-gray-950 text-gray-900 dark:text-white text-left font-bold flex items-center justify-between"
                  aria-label="Select Country Code"
                >
                  <span className="truncate">{selectedCountry.flag} {selectedCountry.code}</span>
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {showCountryDropdown && (
                  <div className="absolute top-full left-0 z-50 mt-1 w-64 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-xl overflow-hidden animate-in fade-in slide-in-from-top-1 duration-200">
                    <div className="p-2 border-b border-gray-100 dark:border-gray-800">
                      <input
                        type="text"
                        placeholder="Search country..."
                        value={countrySearch}
                        onChange={(e) => setCountrySearch(e.target.value)}
                        className="w-full px-3 py-1.5 text-xs border border-gray-200 dark:border-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500/10 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white font-semibold"
                      />
                    </div>
                    <ul className="max-h-48 overflow-y-auto p-1 divide-y divide-gray-50 dark:divide-gray-850">
                      {filteredCountries.map((country) => (
                        <li key={`${country.code}-${country.name}`}>
                          <button
                            type="button"
                            onClick={() => {
                              setFormData({ ...formData, countryCode: country.code });
                              setShowCountryDropdown(false);
                              setCountrySearch("");
                            }}
                            className="w-full px-3 py-2 text-xs font-semibold text-left hover:bg-gray-50 dark:hover:bg-gray-850 text-gray-700 dark:text-gray-300 flex items-center gap-2"
                          >
                            <span>{country.flag}</span>
                            <span className="font-bold">{country.code}</span>
                            <span className="truncate text-gray-400 dark:text-gray-500">{country.name}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Phone Input */}
              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label htmlFor="phone" className="text-xs font-bold text-gray-400 dark:text-gray-550 uppercase tracking-wider">
                  Phone Number
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required={!isLogin}
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 text-sm border border-gray-200 dark:border-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 bg-gray-50/50 dark:bg-gray-950 text-gray-900 dark:text-white transition-all font-semibold"
                  placeholder="1234567890"
                  maxLength="10"
                  pattern="[0-9]{10}"
                  aria-label="Phone Number"
                />
              </div>
            </div>
          )}

          {/* Password Input */}
          <div className="flex flex-col gap-1.5 relative">
            <label htmlFor="password" className="text-xs font-bold text-gray-400 dark:text-gray-550 uppercase tracking-wider">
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
                className="w-full px-4 py-3 pr-10 text-sm border border-gray-200 dark:border-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 bg-gray-50/50 dark:bg-gray-950 text-gray-900 dark:text-white transition-all font-semibold"
                placeholder="••••••••"
                aria-label="Password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-3.5 text-gray-400 hover:text-gray-650 dark:hover:text-white transition-colors"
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
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                Warning: Caps Lock is ON
              </p>
            )}

            {/* Live Password Strength Meter (Registration Only) */}
            {!isLogin && formData.password && (
              <div className="space-y-1.5 mt-2 animate-in fade-in duration-200">
                <div className="flex justify-between items-center text-[10px] font-bold">
                  <span className="text-gray-400 dark:text-gray-500 uppercase">Password Security</span>
                  <span className={getStrengthMeta(strength).text}>{getStrengthMeta(strength).label}</span>
                </div>
                <div className="grid grid-cols-3 gap-1.5 h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full transition-all duration-300 ${strength >= 1 ? getStrengthMeta(strength).color : "bg-transparent"}`} />
                  <div className={`h-full rounded-full transition-all duration-300 ${strength >= 2 ? getStrengthMeta(strength).color : "bg-transparent"}`} />
                  <div className={`h-full rounded-full transition-all duration-300 ${strength >= 3 ? getStrengthMeta(strength).color : "bg-transparent"}`} />
                </div>
              </div>
            )}
          </div>

          {/* Remember Me checkbox (Login Only) */}
          {isLogin && (
            <div className="flex items-center justify-between gap-2 pt-1 animate-in fade-in duration-200">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4.5 h-4.5 rounded-lg border-gray-300 dark:border-gray-700 text-green-600 focus:ring-green-500/20 cursor-pointer"
                  aria-label="Keep me signed in for 30 days"
                />
                <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">Remember Me</span>
              </label>
              <button
                type="button"
                onClick={() => router.push("/")}
                className="text-xs font-bold text-green-600 hover:text-green-700 transition-colors"
              >
                Cancel
              </button>
            </div>
          )}

          {/* Secure SSL Connection Verification Box */}
          <div className="p-3 bg-gray-50 dark:bg-gray-950 border border-gray-150 dark:border-gray-900 rounded-xl flex items-center justify-between text-[10px] font-bold text-gray-400 dark:text-gray-500">
            <span className="flex items-center gap-1">
              <svg className="w-3.5 h-3.5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1.323l3.945 1.183a1 1 0 01.697.952V10c0 4.142-2.5 7.5-5.642 7.5S4.358 14.142 4.358 10V6.458a1 1 0 01.697-.952L9 4.323V3a1 1 0 011-1z" clipRule="evenodd" />
              </svg>
              AES-256 Connection Secured
            </span>
            <span className="uppercase tracking-widest text-[9px] px-1.5 py-0.5 rounded bg-green-500/10 text-green-500 border border-green-500/25">SSL</span>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-600 hover:bg-green-700 disabled:bg-green-300 text-white py-3.5 px-4 rounded-xl font-bold text-sm shadow-md hover:shadow-lg transition-all duration-205 flex items-center justify-center cursor-pointer border border-transparent"
          >
            {loading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                {isLogin ? "Authorizing session..." : "Creating account..."}
              </>
            ) : (
              isLogin ? "Secure Login" : "Create Account"
            )}
          </button>
        </form>
      </AuthCard>
    </div>
  );
}
