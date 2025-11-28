import React, { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import { useCookies } from "react-cookie";
import axios from "axios";
import { PlayerContext } from "../context/PlayerContext";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import PlayerBar from "../components/PlayerBar";
import TextHover from "../components/shared/TextHover";

const MyPlaylistPage = () => {
  const { id } = useParams();
  const { playTrack } = useContext(PlayerContext);
  const [cookies] = useCookies(["token"]);
  const token = cookies.token;
  const [playlist, setPlaylist] = useState(null);

  useEffect(() => {
    const fetchPlaylist = async () => {
      try {
        const res = await axios.get(`http://localhost:8080/playlist/get/playlist/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const playlistData = res.data;

        // Populate songs if not already populated
        if (playlistData.songs.length > 0 && typeof playlistData.songs[0] === "string") {
          const songDetails = await Promise.all(
            playlistData.songs.map(songId =>
              axios.get(`http://localhost:8080/song/get/song/${songId}`, {
                headers: { Authorization: `Bearer ${token}` },
              }).then(res => res.data)
            )
          );
          playlistData.songs = songDetails;
        }

        setPlaylist(playlistData);
      } catch (error) {
        console.error("Error fetching playlist:", error);
      }
    };

    if (token && id) fetchPlaylist();
  }, [token, id]);

  const handlePlay = (index) => {
    const songs = playlist.songs.map((song) => ({
      title: song.name,
      artist:
        typeof song.artist === "object"
          ? `${song.artist.firstname || ""} ${song.artist.lastname || ""}`
          : song.artist || "Unknown Artist",
      imgUrl: song.thumbnail,
      previewUrl: song.fileUrl,
    }));
    playTrack(songs, index);
  };

  if (!playlist) {
    return <div className="text-white p-4">Loading playlist...</div>;
  }

  return (
    <div className="h-screen w-full flex flex-col">
      <div className="h-[87%] w-full flex bg-black">
        <Sidebar />

        <div
          className="h-[96%] w-[82%] overflow-auto mt-2  scrollbar-hide rounded-lg mr-2 p-6 text-white"
          style={{
            backgroundImage: `linear-gradient(${playlist.bgColor}, #121212)`,
          }}
        >
          <Navbar />

          {/* Playlist Header */}
          <div className="mt-10 flex gap-8 flex-col md:flex-row md:items-end">
            <img
              className="w-48 h-48 object-cover rounded"
              src={playlist.thumbnail}
              alt={playlist.name}
            />
            <div className="flex flex-col">
              <p className="text-sm">Playlist</p>
              <h2 className="text-5xl font-bold mb-4 md:text-7xl">{playlist.name}</h2>
              <p className="mt-1 text-sm text-gray-400">
                <b>You</b> • {playlist.songs.length} Songs
              </p>
            </div>
          </div>

          {/* Column Headers */}
          <div className="grid grid-cols-3 sm:grid-cols-4 mt-10 mb-4 pl-2 text-[#a7a7a7] text-sm">
            <p><b className="mr-4">#</b>Title</p>
            <p>Artist</p>
            <p className="hidden sm:block">Date Added</p>
            <p className="text-center">Play</p>
          </div>
          <hr className="border-gray-600 mb-2" />

          {/* Songs */}
          {playlist.songs.map((song, index) => (
            <div
              key={index}
              onClick={() => handlePlay(index)}
              className="grid grid-cols-3 sm:grid-cols-4 gap-2 p-2 items-center text-[#a7a7a7] hover:bg-[#ffffff2b] cursor-pointer rounded"
            >
              <p className="text-white">
                <b className="mr-4 text-[#a7a7a7]">{index + 1}</b>
                <img className="inline w-10 mr-5 rounded" src={song.thumbnail} alt={song.name} />
                {song.name.length > 20 ? song.name.slice(0, 20) + "..." : song.name}
              </p>
              <p className="text-[15px]" title={song.artist?.firstname || song.artist}>
                {typeof song.artist === "object"
                  ? `${song.artist.firstname || ""} ${song.artist.lastname || ""}`
                  : song.artist || "Unknown"}
              </p>
              <p className="text-[15px] hidden sm:block">7 days ago</p>
              <p className="text-center text-green-400 text-[18px]">▶</p>
            </div>
          ))}
        </div>
      </div>
      <PlayerBar />
    </div>
  );
};

export default MyPlaylistPage;
