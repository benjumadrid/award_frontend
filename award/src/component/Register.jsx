import { useState } from "react";
import axios from "axios";
import { FaEye, FaEyeSlash, FaTiktok } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const adminAccounts = [
    { username: "Admin@21", password: "Admin@12" },
    { username: "Admin@1221", password: "Admin@1221" },
  ];

  const getUsernameMessage = () => {
    if (username.length > 0 && username.length < 6) return "Username must be more than 6 characters";
    if (/^[a-zA-Z]+$/.test(username) && username.length >= 6) return "Include at least 1 symbol";
    return "Don't forget the username to login";
  };

  const getPasswordMessage = () => {
    if (password.length > 0 && password.length < 6) return "Password must be more than 6 characters";
    if (/^[a-zA-Z]+$/.test(password) && password.length >= 6) return "Include at least 1 symbol";
    return "Don't forget the password for login";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (username.length < 6) {
      setMessage("Username must be more than 6 characters ❌");
      return;
    }
    if (password.length < 6) {
      setMessage("Password must be more than 6 characters ❌");
      return;
    }

    const letterPattern = /^[a-zA-Z]+$/;
    if (letterPattern.test(username)) {
      setMessage("Username must include at least 1 symbol ❌");
      return;
    }
    if (letterPattern.test(password)) {
      setMessage("Password must include at least 1 symbol ❌");
      return;
    }

    const isAdmin = adminAccounts.some(
      (admin) => admin.username === username && admin.password === password
    );

    try {
      setLoading(true);
      const res = await axios.post("http://localhost:5000/api/users", { username, password });
      setMessage(
        `User added successfully ✅ (ID: ${res.data.id || "N/A"}) ${
          isAdmin ? "You registered as Admin!" : ""
        }`
      );
      setUsername("");
      setPassword("");
      setShowPassword(false);
      setTimeout(() => navigate("/login"), 1000);
    } catch (err) {
      console.error(err);
      setMessage("Registration failed ❌");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0b0f14] relative">
      <div className="relative w-[1000px] h-[600px] flex rounded-xl overflow-hidden border border-cyan-400 shadow-[0_0_35px_#22d3ee]">
        {/* Left Side */}
        <div className="w-1/2 bg-gradient-to-br from-cyan-500/30 to-cyan-900/40 flex flex-col items-center justify-center skew-x-[-10deg] origin-bottom">
          <div className="skew-x-[10deg] text-center mb-6">
            <div className="flex items-center justify-center gap-3">
              <FaTiktok className="text-pink-500 text-4xl drop-shadow-lg" />
              <span className="text-white text-2xl font-bold">Creative Awards</span>
            </div>
            <p className="text-sm tracking-widest mt-1 font-bold">
              <span className="text-green-500">E</span>
              <span className="text-yellow-400">T</span>
              <span className="text-red-500">H</span>
              <span className="text-green-500">I</span>
              <span className="text-yellow-400">O</span>
              <span className="text-red-500">P</span>
              <span className="text-green-500">I</span>
              <span className="text-yellow-400">A</span>
              <span className="text-gray-400 ml-2">2025</span>
            </p>
          </div>
          <h1 className="text-6xl font-bold text-white skew-x-[10deg]">WELCOME!</h1>
        </div>

        {/* Right Side */}
        <div className="w-1/2 bg-[#0f172a] flex flex-col justify-center px-20">
          <h2 className="text-4xl text-white font-semibold mb-10">Register</h2>

          <form onSubmit={handleSubmit} className="space-y-10" autoComplete="off">
            {/* Username */}
            <div>
              <label className="text-2xl text-gray-400 block mb-1 font-bold">Username</label>
              <input
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                autoComplete="off"
                className="w-full text-xl font-bold placeholder-normal bg-transparent border-b-2 border-gray-500 text-white py-4 outline-none focus:border-cyan-400 transition"
              />
              <p className="text-gray-500 text-sm mt-1 italic">{getUsernameMessage()}</p>
            </div>

            {/* Password */}
            <div className="relative">
              <label className="text-2xl text-gray-400 block mb-1 font-bold">Password</label>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="new-password"
                className="w-full text-xl font-bold placeholder-normal bg-transparent border-b-2 border-gray-500 text-white py-4 outline-none focus:border-cyan-400 transition pr-10"
              />
              <span
                className="absolute right-0 top-1/2 transform -translate-y-1/2 pr-2 text-gray-400 cursor-pointer"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEye size={22} /> : <FaEyeSlash size={22} />}
              </span>
              <p className="text-gray-500 text-sm mt-1 italic">{getPasswordMessage()}</p>
            </div>

            <button
              type="submit"
              className="w-full mt-8 py-4 rounded-full bg-gradient-to-r from-cyan-400 to-cyan-600 text-black font-semibold hover:opacity-90 shadow-[0_0_20px_#22d3ee]"
            >
              Register
            </button>
          </form>

          {message && <p className="mt-8 text-lg text-cyan-400">{message}</p>}
        </div>
      </div>

      {/* Loading Overlay */}
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-white/30 backdrop-blur-sm z-50">
          <div className="flex flex-col items-center gap-6">
            <FaTiktok className="text-pink-500 text-6xl animate-bounce" />
            <p className="text-white text-2xl font-semibold tracking-wider">register...</p>
            <div className="w-32 h-2 bg-cyan-400 rounded-full relative overflow-hidden">
              <div className="absolute w-16 h-2 bg-pink-500 animate-loading"></div>
            </div>
          </div>
          <style>{`
            @keyframes loading {
              0% { left: -50%; }
              50% { left: 50%; }
              100% { left: 100%; }
            }
            .animate-loading {
              animation: loading 1.5s infinite;
            }
          `}</style>
        </div>
      )}
    </div>
  );
};

export default Register;