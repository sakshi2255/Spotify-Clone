import React, { useEffect, useState } from "react";
import CreatePlaylistForm from "./CreatePlaylistForm";
import { useCookies } from "react-cookie";
import { jwtDecode } from "jwt-decode";
import axios from "axios";

import logo from "../assets/spotify_logo_white.svg";
import IconText from "../components/shared/IconText";
import TextHover from "../components/shared/TextHover";
import PlayerBar from "../components/PlayerBar";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

const CreatePlaylist = () => {
  const [cookies] = useCookies(["token"]);
  const token = cookies.token;

  const [userId, setUserId] = useState(null);
  const [playlists, setPlaylists] = useState([]);

  // Decode JWT to get user ID
  useEffect(() => {
    if (token) {
      try {
        const decoded = jwtDecode(token);
        setUserId(decoded._id);
      } catch (error) {
        console.error("Failed to decode token:", error);
      }
    }
  }, [token]);

  // Fetch playlists
  const fetchPlaylists = async () => {
    if (!userId) return;
    try {
      const res = await axios.get(`http://localhost:8080/playlist/get/artist/${userId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPlaylists(res.data.data);
    } catch (err) {
      console.error("Error fetching playlists:", err);
    }
  };

  // Fetch after component mounts and after creation
  useEffect(() => {
    if (userId) fetchPlaylists();
  }, [userId]);

  if (!token) {
    return <div className="text-white p-4">Unauthorized. Please log in.</div>;
  }

  return (
    <div className="h-screen w-full flex flex-col">
      <div className="h-[87%] w-full flex bg-black">
     <Sidebar/>

        {/* Main Content */}
        <div className="h-[96%] w-[82%] bg-[#1a1919] overflow-auto mt-2 rounded-lg mr-2 p-6 text-white">
          {/* Navbar */}
         <Navbar/>

          {/* Create Playlist Form */}
          <div className="w-1/3 border border-white p-6 mb-8 rounded">
            <h2 className="text-2xl font-bold mb-4">Create a New Playlist</h2>
            <CreatePlaylistForm
              token={token}
              onPlaylistCreated={() => {
                alert("Playlist created successfully!");
                fetchPlaylists();
              }}
            />
          </div>

          {/* Playlist List */}
          <div className="grid grid-cols-4 gap-6">
            {playlists.map((playlist) => (
              <div key={playlist._id} className="bg-[#292929] p-4 rounded-lg hover:bg-[#333] transition">
                <img src={playlist.thumbnail} alt={playlist.name} className="rounded mb-3 w-full h-40 object-cover" />
                <h3 className="text-lg font-semibold">{playlist.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </div>
      <PlayerBar />
    </div>
  );
};

export default CreatePlaylist;
