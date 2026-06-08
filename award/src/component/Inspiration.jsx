import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft, FaTiktok, FaTimes, FaTrophy, FaSearch } from "react-icons/fa";

export default function Inspiration() {
  const navigate = useNavigate();

  const [nominees, setNominees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [voting, setVoting] = useState(false);
  const [selectedNominee, setSelectedNominee] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [votedFor, setVotedFor] = useState(null);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [showUndo, setShowUndo] = useState(false);
  const [undoTimer, setUndoTimer] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      navigate("/login");
      return;
    }
    setCurrentUser(user);
    fetchNominees();
    checkIfVoted(user.id);
  }, []);

  const fetchNominees = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/inspiration/all");
      const data = await response.json();
      setNominees(data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching nominees:", error);
      setLoading(false);
    }
  };

  const checkIfVoted = async (userId) => {
    try {
      const response = await fetch(`http://localhost:5000/api/inspiration/check/${userId}`);
      const data = await response.json();
      if (data.hasVoted) setVotedFor(data.votedFor);
    } catch (error) {
      console.error("Error checking vote:", error);
    }
  };

  const formatFollowers = (count) => {
    const num = parseFloat(count);
    if (isNaN(num)) return count;
    if (num < 100 && num % 1 !== 0) return num.toFixed(1) + "M";
    if (num >= 1000000) return (num / 1000000).toFixed(num % 1000000 === 0 ? 0 : 1) + "M";
    if (num >= 1000) return (num / 1000).toFixed(num % 1000 === 0 ? 0 : 1) + "K";
    return num;
  };

  const formatVotes = (count) => {
    const num = Number(count);
    if (num >= 1000000) {
      const value = num / 1000000;
      return value % 1 === 0 ? value + "M" : value.toFixed(1) + "M";
    }
    if (num >= 1000) {
      const value = num / 1000;
      return value % 1 === 0 ? value + "K" : value.toFixed(1) + "K";
    }
    return num;
  };

  const getImagePath = (id) => {
    if ([8, 10, 13, 20].includes(id)) return null;
    if (id < 1 || id > 23) return null;
    try {
      return new URL(`../assets/ii${id}.jpg`, import.meta.url).href;
    } catch {
      return null;
    }
  };

  const showToastMessage = (message) => {
    setToastMessage(message);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleVoteClick = (nominee) => {
    if (votedFor) {
      showToastMessage(`You already voted once for ${votedFor}`);
      return;
    }
    setSelectedNominee(nominee);
    setShowConfirm(true);
  };

  const confirmVote = async () => {
    if (!selectedNominee || !currentUser) return;
    setVoting(true);

    try {
      const response = await fetch(
        `http://localhost:5000/api/inspiration/vote/${selectedNominee.id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId: currentUser.id,
            nomineeName: selectedNominee.name,
          }),
        }
      );

      if (!response.ok) throw new Error("Vote failed");

      setVotedFor(selectedNominee.name);
      setShowConfirm(false);
      fetchNominees();
      setShowUndo(true);
      const timer = setTimeout(() => setShowUndo(false), 3000);
      setUndoTimer(timer);
    } catch (error) {
      console.error("Error voting:", error);
      showToastMessage("Failed to submit vote. Please try again.");
    } finally {
      setVoting(false);
    }
  };

  const handleUndo = async () => {
    if (undoTimer) clearTimeout(undoTimer);

    try {
      const response = await fetch(`http://localhost:5000/api/inspiration/unvote/${currentUser.id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
      });

      if (response.ok) {
        setVotedFor(null);
        setShowUndo(false);
        fetchNominees();
        showToastMessage("Vote undone successfully!");
      }
    } catch (error) {
      console.error("Error undoing vote:", error);
      showToastMessage("Failed to undo vote.");
    }
  };

  const cancelVote = () => {
    setShowConfirm(false);
    setSelectedNominee(null);
  };

  const filteredNominees = nominees.filter(
    (nominee) =>
      nominee.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      nominee.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const maxVotes = Math.max(...nominees.map((n) => n.vote_count || 0), 0);
  const topNominees = nominees.filter((n) => (n.vote_count || 0) === maxVotes && maxVotes > 0);

  return (
    <div className="min-h-screen text-white bg-gradient-to-br from-[#061a1a] via-[#0b2f2f] to-[#021212] relative">
      {(showToast || showUndo) && <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-[105]" />}

      {/* Header */}
      <div className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 border-b border-teal-700/40 bg-black/30 backdrop-blur">
        <div className="flex items-center gap-3">
          <FaArrowLeft
            onClick={() => navigate("/content")}
            className="text-2xl text-teal-300 cursor-pointer hover:scale-110 transition"
          />
          <FaTiktok className="text-pink-500 text-3xl drop-shadow-[0_0_15px_#ff0050]" />
          <h1 className="text-lg md:text-xl font-bold tracking-wide">Best Inspirational Creator 2025</h1>
        </div>
      </div>

      {/* Banner */}
      <div className="relative px-6 py-12 bg-gradient-to-r from-pink-900/40 via-purple-900/40 to-pink-900/40 border-b border-pink-500/30">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex flex-wrap items-center justify-center gap-4 mb-4">
            <FaTrophy className="text-yellow-400 text-5xl drop-shadow-[0_0_20px_#fbbf24]" />
            {topNominees.length > 0 ? (
              <div className="flex flex-wrap items-center justify-center gap-4">
                <span className="text-lg text-gray-300">
                  {topNominees.length === 1 ? "Current Leader:" : "Current Leaders:"}
                </span>
                {topNominees.map((n) => (
                  <div key={n.id} className="flex items-center gap-2 bg-black/50 px-2 py-1 rounded-xl shadow-md">
                    <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-white/40 shadow-md">
                      <img
                        src={getImagePath(n.id)}
                        alt={n.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                            n.name
                          )}&size=128&background=ff0050&color=fff&bold=true`;
                        }}
                      />
                    </div>
                    <div className="flex flex-col text-white text-left">
                      <span className="font-semibold text-lg">{n.name}</span>
                      <span className="text-yellow-400 font-bold">{formatVotes(n.vote_count || 0)} votes</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-pink-400 to-yellow-400">
                No Votes Yet
              </span>
            )}
          </div>

          <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">BEST INSPIRATIONAL CREATOR AWARD</h3>
          <p className="text-lg text-gray-300 mb-2">OF THE YEAR 2025</p>
          <div className="flex items-center justify-center gap-2 text-sm text-gray-400">
            <span className="px-4 py-1 bg-pink-500/20 rounded-full border border-pink-500/40">{nominees.length} Nominees</span>
            <span className="px-4 py-1 bg-yellow-500/20 rounded-full border border-yellow-500/40">
              {formatVotes(nominees.reduce((sum, n) => sum + (n.vote_count || 0), 0))} Total Votes
            </span>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="px-6 py-6 flex justify-center">
        <div className="relative w-full max-w-md">
          <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name or username..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-full bg-black/50 border border-teal-500/50 text-white placeholder-gray-400 focus:border-pink-400 focus:ring-2 focus:ring-pink-400 outline-none transition-all duration-300 shadow-md hover:shadow-lg"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition"
            >
              <FaTimes />
            </button>
          )}
        </div>
      </div>

      {/* Nominees Grid */}
      <div className="px-4 py-8">
        {loading ? (
          <div className="flex items-center justify-center min-h-[60vh]">
            <div className="flex flex-col items-center gap-4">
              <FaTiktok className="text-pink-500 text-6xl animate-bounce drop-shadow-[0_0_20px_#ff0050]" />
              <p className="text-white text-2xl font-bold tracking-wider animate-pulse">Loading Nominees...</p>
            </div>
          </div>
        ) : filteredNominees.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-2xl text-gray-400">No nominees found matching "{searchQuery}"</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {filteredNominees.map((nominee) => (
              <div
                key={nominee.id}
                className="relative group bg-gradient-to-b from-gray-900/80 to-black/90 rounded-2xl overflow-hidden border border-teal-500/30 hover:border-pink-500/60 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,0,80,0.4)]"
              >
                <div className="relative w-full pt-8 pb-4 bg-black flex items-center justify-center">
                  <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-pink-500/50 shadow-2xl bg-gray-800">
                    <img
                      src={getImagePath(nominee.id)}
                      alt={nominee.name}
                      className="w-full h-full object-cover object-center"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                          nominee.name
                        )}&size=256&background=ff0050&color=fff&bold=true`;
                      }}
                    />
                  </div>
                </div>
                <div className="p-5 space-y-2 text-center">
                  <h3 className="text-xl font-bold text-white">{nominee.name}</h3>
                  <p className="text-base text-gray-300">
                    Followers - <span className="text-pink-400 font-semibold text-lg">{formatFollowers(nominee.followers)}</span>
                  </p>
                  <p className="text-base text-gray-300">
                    Username - <span className="text-teal-400 font-semibold text-lg">{nominee.username}</span>
                  </p>
                  <p className="text-sm text-gray-300">
                    Vote count - <span className="text-yellow-400 font-bold">{formatVotes(nominee.vote_count || 0)}</span>
                  </p>
                  <button
                    onClick={() => handleVoteClick(nominee)}
                    className="w-full mt-4 py-3 rounded-lg font-semibold text-white flex items-center justify-center gap-2 bg-gradient-to-r from-pink-500 to-red-600 hover:from-pink-600 hover:to-red-700 hover:shadow-lg"
                  >
                    ❤️ Vote Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Confirmation Modal */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100] flex items-end justify-center pb-6 px-4">
          <div className="relative bg-gradient-to-br from-green-900/90 via-green-800/80 to-green-900/90 backdrop-blur-md border-2 border-green-600/50 rounded-3xl p-8 w-full max-w-md shadow-2xl animate-slide-up">
            <button onClick={cancelVote} className="absolute top-4 right-4 text-gray-300 hover:text-white transition">
              <FaTimes className="text-xl" />
            </button>
            <h2 className="text-2xl font-bold text-white mb-4 text-center">Confirm Your Vote</h2>
            <p className="text-gray-200 text-center mb-8 text-base leading-relaxed">
              Are you sure you want to vote for this nominee <span className="text-yellow-300 font-bold">({selectedNominee?.name})</span>?
            </p>
            <div className="flex gap-4 justify-center">
              <button
                onClick={cancelVote}
                disabled={voting}
                className="px-8 py-3 bg-red-600 hover:bg-red-700 rounded-full font-semibold text-white transition-all duration-300 shadow-lg disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={confirmVote}
                disabled={voting}
                className="px-8 py-3 bg-green-600 hover:bg-green-700 rounded-full font-semibold text-white transition-all duration-300 shadow-lg disabled:opacity-50"
              >
                {voting ? "Voting..." : "Vote"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {showToast && (
        <div className="fixed top-20 left-1/2 transform -translate-x-1/2 bg-red-600 text-white px-6 py-3 rounded-lg shadow-2xl z-[110] text-lg font-semibold animate-slide-down">
          {toastMessage}
        </div>
      )}

      {/* Undo */}
      {showUndo && (
        <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 bg-gray-900 border border-green-500 text-white px-6 py-4 rounded-lg shadow-2xl z-[110] flex items-center gap-4">
          <span>Vote submitted successfully!</span>
          <button onClick={handleUndo} className="px-4 py-2 bg-yellow-600 hover:bg-yellow-700 rounded-full font-semibold transition">
            Undo
          </button>
        </div>
      )}
    </div>
  );
}