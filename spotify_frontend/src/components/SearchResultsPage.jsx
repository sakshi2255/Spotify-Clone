import React, { useEffect, useState } from "react";
import { makeAuthenticatedGETRequest } from "../utils/serverHelper";
import { useNavigate } from "react-router-dom";

const SearchResultsPage = ({ query }) => {
  const [searchResults, setSearchResults] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchResults = async () => {
      if (!query.trim()) return;
      try {
        const res = await makeAuthenticatedGETRequest(
          `/song/get/songname/${encodeURIComponent(query)}`
        );
        setSearchResults(res.data || []);
      } catch (error) {
        console.error("Search failed:", error);
        setSearchResults([]);
      }
    };
    fetchResults();
  }, [query]);

  return (
    <div className="p-4 text-white">
      {searchResults.length > 0 ? (
        <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-6">
          {searchResults.map((song) => (
            <div
              key={song._id}
              className="bg-[#181818] hover:bg-[#272626] rounded-lg p-3 cursor-pointer"
              onClick={() => navigate(`/myMusic`)}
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
