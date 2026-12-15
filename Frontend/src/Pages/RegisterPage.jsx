import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import ApiRequest from "../Services/ApiHelper";

export default function RegisterPage() {
  const navigate = useNavigate();
  // Register-Input-states
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  // Loading,Success and Error states for Register
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  // Basic Form Validation
  const validateForm = () => {
    if (!username.trim()) {
      return "Username cannot be empty.";
    }
    if (!email.trim()) {
      return "Email address cannot be empty.";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return "Please enter a valid email address.";
    }
    if (!password) {
      return "Password cannot be empty.";
    }
    if (password.length < 8) {
      return "Password must be at least 8 characters long.";
    }
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const validateError = validateForm();
    if (validateError) {
      setError(validateError);
      return;
    }

    setLoading(true);
    try {
      await ApiRequest("/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: username.trim(),
          email: email.trim(),
          password,
        }),
      });

      setSuccess("Account created successfully! Redirecting to login...");
      setUsername("");
      setEmail("");
      setPassword("");
      setTimeout(() => {
        navigate("/");
      }, 1500);
    } catch (error) {
      setError(
        error.message ||
          "Registration failed. Username or email may already exist.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main
      id="register-container"
      className="min-h-screen bg-linear-to-br from-purple-200 via-purple-300 to-indigo-200 flex items-center justify-center px-4 py-8"
    >
      <div className="w-full max-w-md p-7 bg-white/80 backdrop-blur-md border border-purple-200 rounded-2xl shadow-xl">
        <h1 className="text-3xl text-purple-950 font-bold mb-1.5 text-center">
          Mini-Message-Box
        </h1>
        <p className="text-sm text-purple-800 text-center mb-6">
          Register your information for your account
        </p>
        {/* Success and error banners */}
        {error && (
          <div
            role="alert"
            className="px-4 py-3 rounded-lg bg-red-50 border border-red-300 text-red-700 text-sm font-medium"
          >
            {error}
          </div>
        )}
        {success && (
          <div
            role="status"
            className="px-4 py-3 rounded-lg bg-green-50 border border-green-300 text-green-700 text-sm font-medium"
          >
            {success}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex flex-col gap-4"
        >
          <div>
            <label className="block text-xs font-medium text-purple-900 mb-1">
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your Username"
              className="w-full bg-white/70 text-purple-950 placeholder:text-purple-400 border border-purple-300 px-3.5 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-purple-900 mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your Email"
              className="w-full bg-white/70 text-purple-950 placeholder:text-purple-400 border border-purple-300 px-3.5 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-purple-900 mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password (at least 8 characters)"
              className="w-full bg-white/70 text-purple-950 placeholder:text-purple-400 border border-purple-300 px-3.5 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-2 w-full bg-purple-700 hover:bg-purple-800 active:scale-[0.99] text-white font-semibold py-2.5 rounded-xl shadow-md transition cursor-pointer"
          >
            {loading ? "Creating Account" : "Create Account"}
          </button>
        </form>

        <p className="mt-5 text-sm text-purple-800 text-center">
          Already have an account?{" "}
          <Link
            to="/"
            className="text-purple-950 font-semibold underline underline-offset-2 hover:text-purple-700"
          >
            Login
          </Link>
        </p>
      </div>
    </main>
  );
}
