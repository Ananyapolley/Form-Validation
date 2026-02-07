import { useState } from "react";

const LoginForm = () => {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setErrors({});
    setSuccess("");
  };

  const validateForm = () => {
    const newErrors = {};

    // Username
    if (!form.username.trim()) {
      newErrors.username = "Username is required";
    } else {
      const parts = form.username.trim().split(" ");
      if (parts.length !== 2) {
        newErrors.username = "Username must contain exactly two words";
      } else {
        for (let part of parts) {
          if (!/^[A-Z][a-zA-Z]{0,9}$/.test(part)) {
            newErrors.username =
              "Each word must start with Capital & max 10 characters";
          }
        }
      }
    }

    // Email
    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[a-z0-9._%+-]+@gmail\.com$/.test(form.email)) {
      newErrors.email = "Email must be lowercase and end with @gmail.com";
    }

    // Password
    if (!form.password) {
      newErrors.password = "Password is required";
    } else if (
      !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{6,12}$/.test(
        form.password,
      )
    ) {
      newErrors.password = "Password must meet all requirements";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      if (validateForm()) {
        setSuccess("🎉 Login successful!");
        setForm({ username: "", email: "", password: "" });
      }
      setLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-orange-500 to-violet-600 px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6 space-y-5"
      >
        <h1 className="text-2xl font-bold text-center text-purple-800">
          Login Form
        </h1>

        {/* Username */}
        <div>
          <label className="block font-medium text-gray-700">Username</label>
          <input
            type="text"
            name="username"
            value={form.username}
            onChange={handleChange}
            className="mt-1 w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <p className="text-xs text-gray-500 mt-1">
            Two words, Capitalized, max 10 characters each
          </p>
          {errors.username && (
            <p className="text-sm text-red-500 mt-1">{errors.username}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="block font-medium text-gray-700">Email</label>
          <input
            type="text"
            name="email"
            value={form.email}
            onChange={handleChange}
            className="mt-1 w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <p className="text-xs text-gray-500 mt-1">
            Lowercase only, must end with @gmail.com
          </p>
          {errors.email && (
            <p className="text-sm text-red-500 mt-1">{errors.email}</p>
          )}
        </div>

        {/* Password */}
        <div>
          <label className="block font-medium text-gray-700">Password</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            className="mt-1 w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <p className="text-xs text-gray-500 mt-1">
            6–12 chars, uppercase, lowercase, number, special char
          </p>
          {errors.password && (
            <p className="text-sm text-red-500 mt-1">{errors.password}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-purple-800 hover:bg-purple-500 py-2 font-semibold text-white transition"
        >
          {loading ? "Checking..." : "Login"}
        </button>

        {success && (
          <p className="text-center text-green-600 font-semibold text-xl">
            {success}
          </p>
        )}
      </form>
    </div>
  );
};

export default LoginForm;
