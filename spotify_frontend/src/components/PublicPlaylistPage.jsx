import React, { useEffect, useState, useRef, useContext } from "react";
import { useParams,  Link } from "react-router-dom";
import { PlayerContext } from "../context/PlayerContext";
import PlayerBar from "./PlayerBar";
import TextHover from "./shared/TextHover";
import Sidebar from "./Sidebar";

const PublicPlaylistPage = () => {
  const { id } = useParams();
  const { playTrack } = useContext(PlayerContext);
  const [playlist, setPlaylist] = useState(null);
  const displayRef = useRef(null);

  useEffect(() => {
    fetch("/merged_playlists.json")
      .then((res) => res.json())
      .then((data) => {
        const found = data.find((p) => p.id === parseInt(id));
        setPlaylist(found);
        if (found && displayRef.current) {
          displayRef.current.style.backgroundImage = `linear-gradient(${found.bgColor}, #121212)`;
        }
      });
  }, [id]);

  if (!playlist) {
    return <div className="text-white p-4">Loading playlist...</div>;
  }

  const handlePlay = (index) => {
    const songs = playlist.songs.map((song) => ({
      title: song.name,
      artist: song.artist,
      imgUrl: song.img,
      previewUrl: song.src,
    }));
    playTrack(songs, index);
  };

  return (
    <div className="h-screen w-full flex flex-col">
      <div className="h-[87%] w-full flex bg-black">
        <Sidebar />

            <div
  className="h-[96%] w-[82%] overflow-auto mt-2  scrollbar-hide rounded-lg mr-2 p-6 text-white"
  style={{
    backgroundImage: playlist ? `linear-gradient(${playlist.bgColor}, #121212)` : undefined
  }}
>

          {/* Navbar */}
          <div className="navbar w-full h-14 flex items-center justify-end mb-6">
                        <div className="w-1/2 flex h-full">
                            <div className="w-2/3 flex justify-around items-center">
                                <Link to="/premium"><TextHover displayText="Premium" /></Link>
                                <Link to="/support"><TextHover displayText="Support" /></Link>
                                <Link to="/download"><TextHover displayText="Download" /></Link>
                                <div className="h-1/2 border-r border-white"></div>
                            </div>
                            <div className="w-1/3 flex justify-around h-full items-center">
                                <Link to="/signup"><TextHover displayText="Sign up" /></Link>
                                <Link to="/login">
                                    <div className="bg-white w-20 h-8 flex items-center  text-black justify-center rounded-full font-semibold cursor-pointer">
                                        Log in
                                    </div>
                                </Link>
                            </div>
                        </div>
                    </div>

          {/* Playlist Info */}
          <div className="mt-10 flex gap-8 flex-col md:flex-row md:items-end">
            <img
              className="w-48 h-48 object-cover rounded"
              src={`/${playlist.image}`}
              alt={playlist.name}
            />
            <div className="flex flex-col">
              <p className="text-sm">Playlist</p>
              <h2 className="text-5xl font-bold mb-4 md:text-7xl">{playlist.name}</h2>
              <h4 className="text-gray-300">{playlist.desc}</h4>
              <p className="mt-1 text-sm text-gray-400">
                <b>Spotify</b> • {playlist.songs.length} Songs • approx 2 hr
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
                <img className="inline w-10 mr-5 rounded" src={song.img} alt={song.name} />
                {song.name.length > 20 ? song.name.slice(0, 20) + "..." : song.name}
              </p>
              <p className="text-[15px]" title={song.artist}>
                {song.artist.split("/").slice(0, 2).join(", ")}{song.artist.split("/").length > 2 ? "..." : ""}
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

export default PublicPlaylistPage;
