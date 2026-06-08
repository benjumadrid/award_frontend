// src/component/Winners.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

export default function Winners() {
  const navigate = useNavigate();

  // Example placeholder winners (replace with real data later)
  const winners = [
    { category: "BEST ETHIOPIAN TIKTOK CREATOR AWARD OF THE YEAR 2025", winner: "Luna", prize: "Car + 500K ETB" },
    { category: "FUNNIEST COMEDY CONTENT (MALE)", winner: "Benjamin", prize: "500K ETB" },
    { category: "BEST SOCIAL IMPACT CONTENT", winner: "Alem", prize: "500K ETB" },
    { category: "BEST MUSICIAN OR PRODUCER", winner: "Sara", prize: "500K ETB" },
    // add more winners as needed
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#061a1a] via-[#0b2f2f] to-[#021212] text-white px-6 py-10">
      <h1 className="text-3xl font-bold text-pink-400 mb-6 text-center">
        🏆 Creative Award Ethiopia 2025 Winners
      </h1>

      <p className="text-gray-300 mb-8 text-center max-w-2xl mx-auto">
        Congratulations to all winners! Each category winner receives <span className="text-pink-400 font-semibold">500,000 ETB</span>. 
        The <span className="text-pink-400 font-semibold">Best Ethiopian TikToker of the Year</span> wins a grand prize car! 
        Remember: Each user can only vote once per TikToker.
      </p>

      <div className="space-y-6 max-w-4xl mx-auto">
        {winners.map((w, idx) => (
          <div
            key={idx}
            className="bg-black/40 p-6 rounded-2xl border border-teal-500/20 shadow-lg hover:shadow-[0_0_25px_rgba(255,0,80,0.35)] transition"
          >
            <h2 className="text-xl md:text-2xl font-semibold text-pink-400">{w.category}</h2>
            <p className="text-gray-200 mt-2">Winner: <span className="font-semibold">{w.winner}</span></p>
            <p className="text-gray-200">Prize: <span className="font-semibold">{w.prize}</span></p>
          </div>
        ))}
      </div>

      <div className="mt-10 text-center">
        <button
          onClick={() => navigate("/content")}
          className="px-6 py-3 rounded-full bg-pink-500 hover:bg-pink-600 transition text-white font-semibold shadow-lg"
        >
          Back to Content
        </button>
      </div>
    </div>
  );
}
