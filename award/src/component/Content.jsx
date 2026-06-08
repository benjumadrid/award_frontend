// src/component/Content.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaBars,
  FaTiktok,
  FaMusic,
  FaPlane,
  FaLaugh,
  FaHeart,
  FaNotesMedical,
  FaMagic,
  FaRunning,
  FaBook,
  FaDumbbell,
  FaRocket,
  FaFutbol,
  FaLeaf,
  FaPalette,
  FaLightbulb,
  FaUtensils,
  FaBroadcastTower,
  FaGrinSquint,
  FaTshirt,
  FaRainbow,
  FaMask,
  FaStar,
  FaHome,
  FaInfoCircle,
  FaTimes
} from "react-icons/fa";
import carGift from "../assets/car.jpg";

export default function Content() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const categories = [
    { id: 1, title: "BEST ETHIOPIAN TIKTOK CREATOR AWARD OF THE YEAR 2025", icon: FaTiktok, route: "/best-creator" },
    { id: 2, title: "FUNNIEST COMEDY CONTENT (MALE)", icon: FaLaugh, route: "/male" },
    { id: 3, title: "FUNNIEST COMEDY CONTENT (FEMALE)", icon: FaGrinSquint, route: "/funny-female" },
    { id: 4, title: "BEST SOCIAL IMPACT CONTENT", icon: FaHeart, route: "/social-impact" },
    { id: 5, title: "BEST HEALTH AND MEDICAL INFORMATIVE CONTENT", icon: FaNotesMedical, route: "/medical" },
    { id: 6, title: "CREATIVE EDITING AND EFFECT", icon: FaMagic, route: "/editing" },
    { id: 7, title: "BEST DANCER / PERFORMER", icon: FaRunning, route: "/dance" },
    { id: 8, title: "BEST MUSICIAN OR PRODUCER", icon: FaMusic, route: "/Musician" },
    { id: 9, title: "BEST TRAVELING CONTENT", icon: FaPlane, route: "/Travel" },
    { id: 10, title: "BEST REVIEW CONTENT", icon: FaStar, route: "/review" },
    { id: 11, title: "BEST INFORMATIVE CONTENT", icon: FaBook, route: "/info" },
    { id: 12, title: "BEST SPORT AND FITNESS CONTENT", icon: FaDumbbell, route: "/sport-info" },
    { id: 13, title: "BEST EMERGING TIKTOKER CONTENT", icon: FaRocket, route: "/emerging" },
    { id: 14, title: "BEST SPORT INFORMATIVE CONTENT ", icon: FaFutbol, route: "/fitness" },
    { id: 15, title: "BEST LIFESTYLE CONTENT", icon: FaLeaf, route: "/lifestyle" },
    { id: 16, title: "BEST ARTIST / PAINTER / POET", icon: FaPalette, route: "/artist" },
    { id: 18, title: "BEST TIKTOK CHEF", icon: FaUtensils, route: "/chef" },
    { id: 19, title: "BEST LIVE STREAMER", icon: FaBroadcastTower, route: "/live" },
    { id: 20, title: "BEST MEMER AWARD", icon: FaMask, route: "/memer" },
    { id: 21, title: "BEST DRESSED (EVENT DAY)", icon: FaTshirt, route: "/best-dressed" },
    { id: 22, title: "BEST INSPIRATION CONTENT", icon: FaRainbow, route: "/inspiration" },
    { id: 23, title: "BEST MELA AWARD", icon: FaStar, route: "/mela" },
  ];

  const filtered = categories.filter((c) =>
    c.title.toLowerCase().includes(search.toLowerCase())
  );

  const handleNavigate = (path) => {
    if (path === "/best-dressed") {
      setShowConfirm(true);
      return;
    }
    setLoading(true);
    setTimeout(() => {
      navigate(path);
      setLoading(false);
    }, 800);
  };

  const goLearnMore = () => {
    setShowConfirm(false);
    navigate("/about#categories");
  };

  return (
    <div className="min-h-screen text-white bg-gradient-to-br from-[#061a1a] via-[#0b2f2f] to-[#021212] relative">
      {/* NAVBAR */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-teal-700/40 bg-black/30 backdrop-blur sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <FaTiktok className="text-pink-500 text-4xl drop-shadow-[0_0_15px_#ff0050]" />
          <h1 className="text-xl font-bold tracking-wide">
            Creative Award Ethiopia
          </h1>
        </div>

        <div className="relative">
          <FaBars
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-2xl text-teal-300 cursor-pointer hover:scale-110 transition"
          />
          {menuOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-black/90 border border-teal-500/40 rounded-lg shadow-lg z-50">
              <ul className="flex flex-col p-2 space-y-2 text-gray-200">
                <li onClick={() => { handleNavigate("/"); setMenuOpen(false); }} className="flex items-center gap-2 px-3 py-2 hover:bg-teal-700/30 rounded cursor-pointer">
                  <FaHome /> Log Out
                </li>
                <li onClick={() => { handleNavigate("/about"); setMenuOpen(false); }} className="flex items-center gap-2 px-3 py-2 hover:bg-teal-700/30 rounded cursor-pointer">
                  <FaInfoCircle /> About
                </li>
                <li onClick={() => setMenuOpen(false)} className="px-3 py-2 hover:bg-red-600/30 rounded cursor-pointer text-red-400 text-center">
                  Close
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* CAR BANNER */}
      <div className="px-6 mt-8 flex justify-center">
        <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-pink-500/40 max-w-4xl w-full">
          <img src={carGift} alt="Grand Prize Car" className="w-full h-48 sm:h-56 md:h-64 lg:h-72 object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
          <div className="absolute bottom-4 left-6 right-6">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-pink-400">
              🏆 Grand Prize Reward
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-gray-200 mt-1">
              Best ethiopian tiktok creative awards will win this a brand new car!
            </p>
          </div>
        </div>
      </div>

      {/* SEARCH */}
      <div className="px-6 mt-6 flex justify-center">
        <input
          type="text"
          placeholder="Search categories..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-md px-5 py-3 rounded-full bg-black/50 border border-teal-500/50 text-white
          placeholder-gray-400 focus:border-pink-400 focus:ring-2 focus:ring-pink-400 outline-none"
        />
      </div>

      {/* LIST */}
      <div className="px-6 py-10 space-y-6">
        {filtered.map((cat) => {
          const Icon = cat.icon;
          return (
            <div key={cat.id} onClick={() => handleNavigate(cat.route)} className="group cursor-pointer p-8 rounded-2xl bg-black/40 border border-teal-500/20 hover:border-pink-500/60 transition hover:-translate-y-1 w-full max-w-6xl mx-auto">
              <div className="flex items-center gap-8">
                <div className="w-20 h-20 rotate-45 bg-gradient-to-br from-pink-500 to-red-600 rounded-xl flex items-center justify-center">
                  <Icon className="-rotate-45 text-3xl text-white" />
                </div>
                <h3 className="font-semibold text-lg md:text-xl">{cat.title}</h3>
              </div>
            </div>
          );
        })}
      </div>

      {/* Confirmation-style Modal for Best Dressed */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100] flex items-end justify-center pb-6 px-4">
          <div className="relative bg-gradient-to-br from-green-900/90 via-green-800/80 to-green-900/90 backdrop-blur-md border-2 border-green-600/50 rounded-3xl p-8 w-full max-w-md shadow-2xl animate-slide-up text-center">
            <button onClick={() => setShowConfirm(false)} className="absolute top-4 right-4 text-gray-300 hover:text-white transition">
              <FaTimes className="text-xl" />
            </button>
            <h2 className="text-2xl font-bold text-white mb-4">Module Coming Soon</h2>
            <p className="text-gray-200 text-center mb-8 text-base leading-relaxed">
              This <span className="text-yellow-300 font-bold">Best Dressed (Event Day)</span> category will be active on the live event.
            </p>
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => setShowConfirm(false)}
                className="px-8 py-3 bg-red-600 hover:bg-red-700 rounded-full font-semibold text-white transition-all duration-300 shadow-lg"
              >
                Close
              </button>
              <button
                onClick={goLearnMore}
                className="px-8 py-3 bg-green-600 hover:bg-green-700 rounded-full font-semibold text-white transition-all duration-300 shadow-lg"
              >
                Learn More
              </button>
            </div>
          </div>
        </div>
      )}

      {/* LOADING */}
      {loading && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-md z-[100]">
          <div className="flex flex-col items-center gap-4">
            <FaTiktok className="text-pink-500 text-6xl animate-bounce" />
            <p className="text-white text-2xl font-bold">Loading...</p>
          </div>
        </div>
      )}
    </div>
  );
}