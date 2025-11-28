import React, { useState } from "react";
import { makeAuthenticatedGETRequest } from "../serverHelper";
import { useNavigate } from "react-router-dom";

const SearchResultsPage = () => {
  const [searchText, setSearchText] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isInputFocused, setIsInputFocused] = useState(false);
  const navigate = useNavigate();

  const handleSearch = async () => {
    if (!searchText.trim()) return;

    try {
      const res = await makeAuthenticatedGETRequest(
        `/song/get/songname/${encodeURIComponent(searchText)}`
      );

      setSearchResults(res.data || []);
    } catch (error) {
      console.error("Search failed:", error);
      setSearchResults([]);
    }
  };

  return (
    <div className="p-8 text-white">
      <div
        className={`w-1/2 mx-auto flex items-center bg-gray-800 px-5 py-3 rounded-full space-x-3 ${
          isInputFocused ? "border border-white" : ""
        }`}
      >
        <span className="text-lg">🔍</span>
        <input
          type="text"
          placeholder="Search for a song..."
          className="w-full bg-gray-800 text-white focus:outline-none"
          onFocus={() => setIsInputFocused(true)}
          onBlur={() => setIsInputFocused(false)}
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSearch();
          }}
        />
      </div>

      {searchResults.length > 0 ? (
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6">
          {searchResults.map((song) => (
            <div
              key={song._id}
              className="bg-[#181818] hover:bg-[#272626] rounded-lg p-3 cursor-pointer"
              onClick={() => navigate(`/myMusic`)} // You can change this behavior
            >
              <img
                src={song.thumbnail}
                alt={song.name}
                className="w-full rounded-md mb-2"
              />
              <div className="text-sm font-semibold truncate">{song.name}</div>
              <div className="text-xs text-gray-400">
                {song.artist?.firstname || "Unknown Artist"}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center text-gray-400 mt-10">Nothing to show.</div>
      )}
    </div>
  );
};

export default SearchResultsPage;
