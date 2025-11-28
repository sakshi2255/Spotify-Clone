import React, { useEffect, useState, useContext } from 'react';
import { useCookies } from "react-cookie";
import { useNavigate, Outlet, useLocation } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import PlaylistSlider from "../components/PlaylistSlider";
import SongSlider from "../components/SongSlider";
import PlayerBar from "../components/PlayerBar";
import { PlayerContext } from "../context/PlayerContext";
import SearchResultsPage from '../components/SearchResultsPage'; // ✅ Import it

const LoggedHome = () => {
  const { playTrack } = useContext(PlayerContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [cookies, , removeCookie] = useCookies(["token"]);
  const [playlistRows, setPlaylistRows] = useState([]);
  const [playlists, setPlaylists] = useState([]);
  const [searchQuery, setSearchQuery] = useState(""); // ✅ Search state

  useEffect(() => {
    fetch("/songs.json")
      .then(res => res.json())
      .then((data) => {
        const allSongs = data.map((song) => ({
          title: song.name,
          artist: song.artist,
          imgUrl: song.img,
          previewUrl: song.src
        }));
        setPlaylistRows([{ name: "Explore Music", songs: allSongs }]);
      });

    fetch("/merged_playlists.json")
      .then(res => res.json())
      .then((data) => {
        setPlaylists(data);
      });
  }, []);

  const handleSongClick = (songs, index) => {
    if (!songs[index].previewUrl) {
      alert("No preview available for this track.");
      return;
    }
    playTrack(songs, index);
  };

  const handlePlaylistClick = (id) => {
    navigate(`/playlist/${id}`);
  };

  const isPlaylistRoute = location.pathname.startsWith("/playlist/");

  return (
    <div className="h-screen w-full flex flex-col">
      <div className="h-[87%] w-full flex bg-black">
        <Sidebar />
        <div className='h-[96%] w-[82%] bg-[#1a1919] scrollbar-hide overflow-auto mt-2 rounded-lg mr-2 p-6'>
          <div className="w-full h-14 flex items-center justify-between mb-6">
            <Navbar setSearchQuery={setSearchQuery} />
          </div>

          {searchQuery ? (
            <SearchResultsPage query={searchQuery} />
          ) : isPlaylistRoute ? (
            <Outlet />
          ) : (
            <>
              <PlaylistSlider playlists={playlists} onClick={handlePlaylistClick} />
              {playlistRows.map((row, i) => (
                <SongSlider
                  key={i}
                  songs={row.songs}
                  onClick={(index) => handleSongClick(row.songs, index)}
                  title={row.name}
                />
              ))}
            </>
          )}
        </div>
      </div>
      <PlayerBar />
    </div>
  );
};

export default LoggedHome;
