import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import ApiRequest from "../Services/ApiHelper";

export default function LoginPage() {
  const navigate = useNavigate();
  // Login-Input-states
  const [loginIdentifier, setLoginIdentifier] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // Success, Loading and Error States for login
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginSuccess, setLoginSuccess] = useState("");
  const [loginError, setLoginError] = useState("");

  // Validation for login-inputs
  const validateLogin = () => {
    if (!loginIdentifier.trim()) {
      return "Username or email cannot be empty.";
    }
    if (!loginPassword) {
      return "Password cannot be empty.";
    }
    return null;
  };

  // handleLogin
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginSuccess("");
    setLoginError("");

    const validateError = validateLogin();
    if (validateError) {
      setLoginError(validateError);
      return;
    }

    setLoginLoading(true);
    try {
      const data = await ApiRequest("/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          identifier: loginIdentifier.trim(),
          password: loginPassword,
        }),
      });

      setLoginSuccess("Logged in successfully! Redirecting to home page...");
      setLoginIdentifier("");
      setLoginPassword("");
      // Navigate to home-page
      setTimeout(() => {
        navigate("/home", { state: { user: data?.user ?? null } });
      }, 1500);
    } catch (error) {
      setLoginError(
        error.message ||
          "Login failed! Please check your credentials and try again.",
      );
    } finally {
      setLoginLoading(false);
    }
  };

  return (
    <main
      id="login-container"
      className="min-h-screen bg-linear-to-br from-purple-200 via-purple-300 to-indigo-200 flex items-center justify-center px-4"
    >
      <div className="w-full max-w-xl p-7 bg-white/80 backdrop-blur-md border border-purple-200 rounded-2xl shadow-xl">
        <h1 className="text-3xl text-purple-950 font-bold mb-1.5 text-center">
          Welcome to Mini-Message-Box
        </h1>
        <p className="text-sm text-purple-800 text-center mb-6">
          Please log in to your account
        </p>

        {/* Error & Success Alert Banners */}
        {loginError && (
          <div
            role="alert"
            className="mb-4 px-4 py-3 rounded-lg bg-red-50 border border-red-300 text-red-700 text-sm font-medium"
          >
            {loginError}
          </div>
        )}
        {loginSuccess && (
          <div
            role="status"
            className="mb-4 px-4 py-3 rounded-lg bg-green-50 border border-green-300 text-green-700 text-sm font-medium"
          >
            {loginSuccess}
          </div>
        )}

        {/* Login-form */}
        <form onSubmit={handleLogin} noValidate className="flex flex-col gap-4">
          <div>
            <label
              htmlFor="login-identifier"
              className="block text-xs font-medium text-purple-900 mb-1"
            >
              Username or Email
            </label>
            <input
              id="login-identifier"
              type="text"
              value={loginIdentifier}
              onChange={(e) => setLoginIdentifier(e.target.value)}
              placeholder="Enter your username or email"
              className="w-full bg-white/70 text-purple-950 placeholder:text-purple-400 border border-purple-300 px-3.5 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
            />
          </div>

          <div>
            <label
              htmlFor="login-password"
              className="block text-xs font-medium text-purple-900 mb-1"
            >
              Password
            </label>
            <input
              id="login-password"
              type="password"
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full bg-white/70 text-purple-950 placeholder:text-purple-400 border border-purple-300 px-3.5 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
            />
          </div>

          <button
            type="submit"
            disabled={loginLoading}
            className="mt-2 w-full bg-purple-700 hover:bg-purple-800 disabled:opacity-60 active:scale-[0.99] text-white font-semibold py-2.5 rounded-xl shadow-md transition cursor-pointer"
          >
            {loginLoading ? "Logging In..." : "Log In"}
          </button>
        </form>

        <p className="mt-5 text-sm text-purple-800 text-center">
          Don&apos;t have an account?{" "}
          <Link
            to="/register"
            className="text-purple-950 font-semibold underline underline-offset-2 hover:text-purple-700"
          >
            Register
          </Link>
        </p>
      </div>
    </main>
  );
}
