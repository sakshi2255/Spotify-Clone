import React, { useEffect, useState, useContext } from "react";
import { makeAuthenticatedGETRequest } from "../utils/serverHelper";
import { PlayerContext } from "../context/PlayerContext";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import PlayerBar from "../components/PlayerBar";

const LikedSongsPage = () => {
  const [likedSongs, setLikedSongs] = useState([]);
  const { playTrack } = useContext(PlayerContext);

  useEffect(() => {
    makeAuthenticatedGETRequest("/song/liked").then((res) => {
      setLikedSongs(res.data);
    });
  }, []);

  const handlePlay = (index) => {
    const formatted = likedSongs.map((song) => ({
      title: song.name,
      artist:
        typeof song.artist === "object"
          ? `${song.artist.firstname} ${song.artist.lastname}`
          : "Unknown",
      imgUrl: song.thumbnail,
      previewUrl: song.track,
    }));
    playTrack(formatted, index);
  };

  return (
    <div className="h-screen w-full flex flex-col">
      <div className="h-[87%] w-full flex bg-black">
        <Sidebar />
        <div className="h-[96%] w-[82%] bg-[#1a1919] scrollbar-hide overflow-auto mt-2 rounded-lg mr-2 p-6">
          <div className="w-full h-14 flex items-center justify-between mb-6">
            <Navbar />
          </div>

          <div className="text-white text-2xl font-bold mb-4">Liked Songs</div>
          {likedSongs.length === 0 ? (
            <div className="text-gray-400">No liked songs yet.</div>
          ) : (
            <div className="grid gap-4 grid-cols-6 md:grid-cols-6">
              {likedSongs.map((song, index) => (
                <div
                  key={song._id}
                  className="bg-[#181818] p-4 rounded hover:bg-[#282828] cursor-pointer"
                  onClick={() => handlePlay(index)}
                >
                  <img
                    src={song.thumbnail}
                    alt={song.name}
                    className="rounded mb-2"
                  />
                  <div className="text-sm font-semibold text-white">{song.name}</div>
                
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <PlayerBar />
    </div>
  );
};

export default LikedSongsPage;
