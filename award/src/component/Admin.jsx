import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaCrown } from "react-icons/fa";

const ADMIN_USERNAME = "habtamu10_";
const ADMIN_PASSWORD = "habtamu20_";

const categories = [
  "best","male","female","social","business","health",
  "edit","dance","musician","traveling","review","informative",
  "emerging","sport","style","artist","inspiration","food",
  "live","memer","mela","dress"
];

const categoryGradients = [
  "from-red-400 via-pink-500 to-purple-500","from-blue-400 via-cyan-400 to-teal-400",
  "from-green-400 via-lime-400 to-yellow-400","from-orange-400 via-amber-400 to-rose-400",
  "from-purple-400 via-fuchsia-400 to-pink-400","from-indigo-400 via-sky-400 to-cyan-400",
  "from-pink-300 via-purple-300 to-indigo-300","from-red-300 via-orange-300 to-amber-300",
  "from-green-300 via-lime-300 to-yellow-300","from-blue-300 via-sky-300 to-indigo-300",
  "from-purple-200 via-pink-200 to-rose-200","from-teal-300 via-cyan-300 to-blue-300",
  "from-red-400 via-orange-400 to-amber-400","from-pink-400 via-purple-400 to-indigo-400",
  "from-yellow-400 via-lime-400 to-green-400","from-cyan-400 via-blue-400 to-indigo-400",
  "from-fuchsia-400 via-purple-400 to-pink-400","from-rose-400 via-red-400 to-orange-400",
  "from-green-400 via-lime-400 to-yellow-400","from-blue-400 via-cyan-400 to-teal-400",
  "from-purple-300 via-fuchsia-300 to-pink-300","from-red-300 via-orange-300 to-amber-300"
];

const Admin = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginFields, setLoginFields] = useState({ username: "", password: "" });
  const [loginError, setLoginError] = useState("");
  const [leaders, setLeaders] = useState({});
  const [loading, setLoading] = useState(true);

  const handleLogin = (e) => {
    e.preventDefault();
    if (
      loginFields.username === ADMIN_USERNAME &&
      loginFields.password === ADMIN_PASSWORD
    ) {
      setIsLoggedIn(true);
      setLoginError("");
    } else {
      setLoginError("❌ Invalid username or password.");
    }
  };

  const formatNumber = (num) => {
    if (!num) return 0;
    if (num >= 1000000) return (num / 1000000).toFixed(1).replace(/\.0$/, "") + "M";
    if (num >= 1000) return (num / 1000).toFixed(1).replace(/\.0$/, "") + "K";
    return num;
  };

  const fetchLeaders = async () => {
    try {
      const newLeaders = {};
      await Promise.all(
        categories.map(async (cat) => {
          try {
            const res = await axios.get(`http://localhost:5000/api/${cat}/all`);
            const nominees = res.data || [];
            const maxVotes = Math.max(...nominees.map((n) => n.vote_count || 0), 0);
            const leader = nominees.find(
              (n) => (n.vote_count || 0) === maxVotes && maxVotes > 0
            );
            newLeaders[cat] = leader || null;
          } catch {
            newLeaders[cat] = null;
          }
        })
      );
      setLeaders(newLeaders);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isLoggedIn) return;
    fetchLeaders();
    const interval = setInterval(fetchLeaders, 5000);
    return () => clearInterval(interval);
  }, [isLoggedIn]);

  const images = import.meta.glob("../assets/*.jpg", {
    eager: true,
    query: "?url",
    import: "default",
  });

  const getLeaderImage = (category, id) => {
    const key = `../assets/${category[0]}${id}.jpg`;
    return (
      images[key] ||
      `https://ui-avatars.com/api/?name=${encodeURIComponent(category)}&background=222&color=fff`
    );
  };

  const totalVotes = Object.values(leaders).reduce(
    (sum, l) => sum + (l?.vote_count || 0),
    0
  );
  const maxGlobalVotes = Math.max(
    ...Object.values(leaders).map((l) => l?.vote_count || 0),
    0
  );

  // ✅ Login screen
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-sm">
          <h2 className="text-2xl font-extrabold text-center mb-1">🔒 Admin Login</h2>
          <p className="text-center text-gray-500 text-sm mb-6">
            Enter your credentials to continue
          </p>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="text"
              placeholder="Username"
              value={loginFields.username}
              onChange={(e) =>
                setLoginFields((prev) => ({ ...prev, username: e.target.value }))
              }
              className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={loginFields.password}
              onChange={(e) =>
                setLoginFields((prev) => ({ ...prev, password: e.target.value }))
              }
              className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
            {loginError && (
              <p className="text-red-500 text-sm text-center">{loginError}</p>
            )}
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition duration-200"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  // ✅ Admin dashboard
  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 px-6 py-10">
      <div className="text-center mb-10">
        <div className="flex items-center justify-center gap-4 mb-2">
          <h1 className="text-4xl font-extrabold">Admin Dashboard</h1>
          <button
            onClick={() => setIsLoggedIn(false)}
            className="text-sm bg-red-500 text-white px-3 py-1 rounded-full hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>
        <p className="text-gray-600 mb-2">Live Leaders Across All Categories</p>
        <p className="text-blue-600 font-bold">
          Total Votes: {formatNumber(totalVotes)}
        </p>
      </div>

      {loading && <p className="text-center text-lg">Loading leaders...</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {categories.map((cat, index) => {
          const leader = leaders[cat];
          const gradient = categoryGradients[index % categoryGradients.length];

          return (
            <div
              key={cat}
              className="rounded-xl shadow-lg p-6 flex flex-col items-center justify-start transition transform hover:scale-105 ring-1 ring-gray-300 bg-white min-h-[350px]"
            >
              <div className="w-full text-center mb-4">
                <span
                  className={`text-white text-sm font-bold uppercase px-3 py-1 rounded-full bg-gradient-to-r ${gradient}`}
                >
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </span>
              </div>

              {leader ? (
                <>
                  <div className="relative mb-3">
                    <img
                      src={getLeaderImage(cat, leader.id)}
                      alt={leader.name}
                      className="w-28 h-28 rounded-full object-cover border-2 border-gray-300 shadow-md"
                    />
                    <FaCrown className="absolute -top-2 -right-2 text-yellow-400 text-lg" />
                  </div>
                  <p className="font-bold text-lg text-center">{leader.name}</p>
                  <p className="text-sm text-gray-600">@{leader.username}</p>
                  <p className="text-sm mt-1">Followers: {formatNumber(leader.followers)}</p>
                  <p className="text-sm font-semibold mt-1 text-blue-600">
                    Votes: {formatNumber(leader.vote_count)}
                  </p>
                </>
              ) : (
                <div className="flex flex-1 items-center justify-center w-full">
                  <p className="text-gray-500 text-sm">No leader yet</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Admin;