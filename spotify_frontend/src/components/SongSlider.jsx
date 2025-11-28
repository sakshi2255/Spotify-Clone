import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { jwtDecode } from "jwt-decode";
import { Icon } from "@iconify/react";
import { useCookies } from "react-cookie";
import { likeSong, unlikeSong } from "../utils/serverHelper";
import { PlayerContext } from "../context/PlayerContext";

const SongSlider = ({ onClick, title, token }) => {
  const [cookies] = useCookies(["token"]);
  const [openMenuIndex, setOpenMenuIndex] = useState(null);
  const [showPlaylistsFor, setShowPlaylistsFor] = useState(null);
  const [playlists, setPlaylists] = useState([]);
  const [songs, setSongs] = useState([]);
  const [userId, setUserId] = useState(null);

  const authToken = token || cookies.token;

  const { likedSongs, setLikedSongs } = useContext(PlayerContext);

  // Decode token to get userId
  useEffect(() => {
    if (authToken) {
      try {
        const decoded = jwtDecode(authToken);
        setUserId(decoded.sub);
      } catch (err) {
        console.error("Invalid token", err);
      }
    }
  }, [authToken]);

  // Fetch playlists for the user
  useEffect(() => {
    const fetchPlaylists = async () => {
      if (!userId) return;
      try {
        const res = await axios.get(
          `http://localhost:8080/playlist/get/artist/${userId}`,
          {
            headers: { Authorization: `Bearer ${authToken}` },
          }
        );
        setPlaylists(res.data.data);
      } catch (err) {
        console.error("Failed to fetch playlists:", err);
      }
    };

    fetchPlaylists();
  }, [userId, authToken]);

  // Fetch user's own songs
  useEffect(() => {
    const fetchSongs = async () => {
      try {
        const res = await axios.get("http://localhost:8080/song/get/mysongs", {
          headers: { Authorization: `Bearer ${authToken}` },
        });

        const formattedSongs = res.data.data.map((song) => ({
          ...song,
          title: song.name,
          imgUrl: song.thumbnail,
          previewUrl: song.fileUrl,
          artist:
            typeof song.artist === "object"
              ? `${song.artist.firstname || ""} ${song.artist.lastname || ""}`
              : song.artist || "Unknown Artist",
        }));

        setSongs(formattedSongs);
      } catch (err) {
        console.error("Failed to fetch songs:", err);
      }
    };

    fetchSongs();
  }, [authToken]);

  const handleAddToPlaylist = async (playlistId, songId) => {
    try {
      await axios.post(
        "http://localhost:8080/playlist/add/song",
        { playlistId, songId },
        {
          headers: {
            Authorization: `Bearer ${authToken}`,
          },
        }
      );
      alert("Song added to playlist!");
      setOpenMenuIndex(null);
      setShowPlaylistsFor(null);
    } catch (err) {
      console.error("Error adding song:", err);
      alert("Failed to add song.");
    }
  };

  const handleLikeToggle = async (e, songId) => {
    e.stopPropagation();
    if (likedSongs.includes(songId)) {
      await unlikeSong(songId);
      setLikedSongs((prev) => prev.filter((id) => id !== songId));
    } else {
      await likeSong(songId);
      setLikedSongs((prev) => [...prev, songId]);
    }
  };

  return (
    <div className="text-white mt-8">
      <div className="text-xl font-bold mb-4">{title || "Songs"}</div>
      <div className="flex overflow-x-auto gap-4 pb-2 scrollbar-hide">
        {songs.map((song, index) => {
          const isLiked = likedSongs.includes(song._id);
          return (
            <div
              key={index}
              className="relative min-w-[200px] bg-[#181818] hover:bg-[#272626] rounded-lg p-3"
            >
              <div onClick={() => onClick(index)} className="cursor-pointer">
                <img
                  src={song.imgUrl}
                  className="rounded-md mb-2 w-full"
                  alt={song.title}
                />
                <div className="font-semibold text-sm truncate w-[140px]">
                  {song.title}
                </div>
                <Icon
                  icon={
                    isLiked
                      ? "icon-park-solid:like"
                      : "icon-park-outline:like"
                  }
                  width="20"
                  height="20"
                  className="ml-[150px] cursor-pointer"
                  onClick={(e) => handleLikeToggle(e, song._id)}
                />
                <div className="text-xs text-gray-400">{song.artist}</div>
              </div>

              {/* ⋮ button */}
              <button
                className="absolute top-2 right-2 text-white"
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenMenuIndex(openMenuIndex === index ? null : index);
                  setShowPlaylistsFor(null);
                }}
              >
                ⋮
              </button>

              {/* Dropdown menu */}
              {openMenuIndex === index && (
                <div
                  className="absolute z-10 top-10 right-2 bg-white text-black p-2 rounded shadow-lg w-48"
                  onClick={(e) => e.stopPropagation()}
                >
                  {!showPlaylistsFor ? (
                    <div
                      className="hover:bg-gray-100 cursor-pointer px-2 py-1 rounded"
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowPlaylistsFor(index);
                      }}
                    >
                      ➕ Add to Playlist
                    </div>
                  ) : playlists.length > 0 ? (
                    playlists.map((pl) => (
                      <div
                        key={pl._id}
                        className="hover:bg-gray-200 cursor-pointer px-2 py-1 rounded"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAddToPlaylist(pl._id, song._id);
                        }}
                      >
                        {pl.name}
                      </div>
                    ))
                  ) : (
                    <div className="text-sm text-gray-500">
                      No playlists found
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SongSlider;
