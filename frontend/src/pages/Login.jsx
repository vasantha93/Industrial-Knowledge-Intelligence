import { useState } from "react";
import { Mail, Lock, Factory, CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://127.0.0.1:5000/login",
        {
          email,
          password,
        }
      );

      if (response.data.success) {
        alert("Login Successful!");
        navigate("/dashboard");
      }
    } catch (error) {
      alert("Invalid Email or Password");
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* LEFT PANEL */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-slate-900 via-blue-900 to-blue-600 text-white relative overflow-hidden">
        <div className="absolute w-72 h-72 bg-cyan-400/20 rounded-full -top-20 -left-20 blur-3xl"></div>
        <div className="absolute w-96 h-96 bg-blue-400/20 rounded-full bottom-0 right-0 blur-3xl"></div>

        <div className="relative z-10 flex flex-col justify-center px-20">
          <div className="w-20 h-20 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center mb-8">
            <Factory size={42} />
          </div>

          <h1 className="text-6xl font-extrabold leading-tight">
            Industrial
            <br />
            Knowledge
            <br />
            Intelligence
          </h1>

          <p className="mt-6 text-xl text-blue-100">
            AI-powered platform for searching manuals, SOPs,
            industrial documents and technical knowledge instantly.
          </p>

          <div className="mt-12 space-y-4">
            <div className="flex items-center gap-3">
              <CheckCircle />
              <span>AI Knowledge Search</span>
            </div>

            <div className="flex items-center gap-3">
              <CheckCircle />
              <span>Equipment Manuals</span>
            </div>

            <div className="flex items-center gap-3">
              <CheckCircle />
              <span>Industrial Reports</span>
            </div>

            <div className="flex items-center gap-3">
              <CheckCircle />
              <span>Predictive Insights</span>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="w-full lg:w-1/2 bg-gray-100 flex items-center justify-center p-10">
        <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-10">
          <h2 className="text-4xl font-bold text-gray-800">
            Welcome Back
          </h2>

          <p className="text-gray-500 mt-2 mb-8">
            Sign in to continue
          </p>

          <form onSubmit={handleLogin}>
            <div className="mb-5">
              <label className="block mb-2 font-semibold">
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={20}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border rounded-xl pl-12 py-3 pr-4 focus:ring-2 focus:ring-blue-600 outline-none"
                />
              </div>
            </div>

            <div className="mb-8">
              <label className="block mb-2 font-semibold">
                Password
              </label>

              <div className="relative">
                <Lock
                  size={20}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border rounded-xl pl-12 py-3 pr-4 focus:ring-2 focus:ring-blue-600 outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition"
            >
              Sign In
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;