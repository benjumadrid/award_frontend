// src/component/About.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#061a1a] via-[#0b2f2f] to-[#021212] text-white p-6">

      {/* HEADER */}
      <div className="max-w-4xl mx-auto text-center mt-6">
        <h1 className="text-3xl sm:text-4xl font-bold text-pink-400 drop-shadow-lg">
          About Creative Award Ethiopia
        </h1>
        <p className="mt-4 text-gray-300 text-sm sm:text-base">
          Welcome to the official TikTok Creative Awards Ethiopia 2025! Explore top TikTok creators,
          vote for your favorites, and see who wins the amazing prizes.
        </p>

        {/* ✅ Added notice */}
        <p className="mt-4 text-yellow-300 text-sm sm:text-base">
          ⚠️ Note: Sometimes profile pictures may change across categories, but the nominees remain the same.
        </p>
      </div>

      {/* HOW TO ENTER */}
      <div className="max-w-4xl mx-auto mt-10 space-y-4 bg-black/40 p-6 rounded-2xl border border-teal-500/30 shadow-lg">
        <h2 className="text-2xl font-bold text-pink-400">📝 How to Enter the System</h2>
        <ol className="list-decimal list-inside text-gray-200 space-y-2">
          <li>First, create an account using a valid username and password.</li>
          <li>Then login using your registered credentials.</li>
          <li>After login, browse the award categories.</li>
          <li>Select a category to view TikTokers.</li>
          <li>
            Vote for your favorite creator — 
            <span className="font-semibold text-pink-300">
              you cannot vote more than once for the same TikToker.
            </span>
          </li>
        </ol>
      </div>

      {/* ACCOUNT RULES */}
      <div className="max-w-4xl mx-auto mt-8 space-y-4 bg-black/40 p-6 rounded-2xl border border-teal-500/30 shadow-lg">
        <h2 className="text-2xl font-bold text-pink-400">🔐 Account Rules & Access Flow</h2>

        <ul className="list-disc list-inside text-gray-200 space-y-3">
          <li>Each user can register only once.</li>
          <li>Duplicate usernames are not allowed.</li>
          <li>If you already registered before — go directly to login.</li>

          <li>
            Already registered users →  
            <Link
              to="/login"
              className="ml-2 text-teal-300 underline hover:text-pink-400 font-semibold"
            >
              Go to Login Page
            </Link>
          </li>

          <li>
            New users →  
            <Link
              to="/"
              className="ml-2 text-teal-300 underline hover:text-pink-400 font-semibold"
            >
              Go to Register Page
            </Link>
          </li>
        </ul>
      </div>

      {/* CATEGORIES */}
      <div className="max-w-4xl mx-auto mt-8 space-y-4 bg-black/40 p-6 rounded-2xl border border-teal-500/30 shadow-lg" id="categories">
        <h2 className="text-2xl font-bold text-pink-400">📂 Categories</h2>

        <ul className="list-disc list-inside text-gray-200 space-y-1 text-sm">
          <li>Best Ethiopian TikTok Creator of the Year</li>
          <li>Funniest Comedy Content (Male & Female)</li>
          <li>Social Impact Content</li>
          <li>Health & Medical Information</li>
          <li>Creative Editing & Effects</li>
          <li>Dancer / Performer</li>
          <li>Musician / Producer</li>
          <li>Travel Content</li>
          <li>Review Content</li>
          <li>Educational / Informative</li>
          <li>Sports Information</li>
          <li>Emerging TikToker</li>
          <li>Fitness & Health</li>
          <li>Lifestyle</li>
          <li>Artist / Poet / Painter</li>
          <li>TikTok Chef</li>
          <li>Live Streamer</li>
          <li>Memer Award</li>
          <li>Best Dressed</li>
          <li>Inspiration Content</li>
          <li>Mela Award</li>
        </ul>

        <div className="mt-6 p-4 bg-gradient-to-br from-green-900/80 via-green-800/70 to-green-900/80 border-2 border-green-600/50 rounded-3xl shadow-lg text-center">
          <p className="text-yellow-300 font-semibold text-lg">
            ⚠️ The "Best Dressed (Event Day)" module will be active only during the live event on 28 Mar 2026. Stay tuned to participate!
          </p>
        </div>
      </div>

      {/* FOLLOWERS APPROXIMATION */}
      <div className="max-w-4xl mx-auto mt-8 space-y-4 bg-black/40 p-6 rounded-2xl border border-teal-500/30 shadow-lg">
        <h2 className="text-2xl font-bold text-pink-400">📊 Followers Approximation</h2>
        <p className="text-gray-200 text-sm sm:text-base">
          To make follower counts easier to read, we approximate the numbers:
          <ul className="list-disc list-inside mt-2 text-gray-300 ml-4">
            <li>For follower counts with decimal part <strong>from 0.1 up to 0.8</strong> (e.g., 341.1K, 341.5K, 341.8K), we round down → displayed as <strong>341K</strong>.</li>
            <li>For follower counts with decimal part <strong>0.9 or higher</strong> (e.g., 341.9K), we round up → displayed as <strong>342K</strong>.</li>
            <li>This way, you get an approximate number that is easy to read but still reflects the creator’s popularity accurately.</li>
          </ul>
        </p>
      </div>

      {/* PRIZES */}
      <div className="max-w-4xl mx-auto mt-8 space-y-4 bg-black/40 p-6 rounded-2xl border border-teal-500/30 shadow-lg">
        <h2 className="text-2xl font-bold text-pink-400">🏆 Prizes</h2>

        <p className="text-gray-200">
          Each category winner receives:
          <span className="text-teal-300 font-semibold"> 500,000 ETB</span>
        </p>

        <p className="text-gray-200">
          Best Ethiopian TikToker of the Year also wins:
          <span className="text-teal-300 font-semibold"> a brand new car 🚗</span>
        </p>
      </div>

      {/* FOOTER NOTE */}
      <div className="max-w-4xl mx-auto mt-8 text-center text-gray-300">
        <p className="text-sm sm:text-base">
          Vote fairly, support creators honestly, and enjoy discovering Ethiopia’s best TikTok talent.
        </p>
      </div>

    </div>
  );
}