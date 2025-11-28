import React, { useEffect, useState } from "react";
import axios from "axios";
import CreatePlaylistForm from "../routes/CreatePlaylistForm";
import SongSlider from "./SongSlider"; // already updated

const PlaylistManager = ({ songs, token, title }) => {
  const [playlists, setPlaylists] = useState([]);

  const fetchPlaylists = async () => {
    try {
      const res = await axios.get("/api/playlist/get/artist/me", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPlaylists(res.data.data); // assuming playlists come in `data`
    } catch (err) {
      console.error("Failed to load playlists", err);
    }
  };

  useEffect(() => {
    fetchPlaylists();
  }, []);

  const handlePlaylistCreated = () => {
    fetchPlaylists(); // refresh playlists after creating new one
  };

  return (
    <div className="space-y-6">
      <CreatePlaylistForm token={token} onPlaylistCreated={handlePlaylistCreated} />

      <SongSlider
        songs={songs}
        title={title}
        token={token}
        playlists={playlists}
        onClick={(index) => console.log("Play song at index", index)}
      />
    </div>
  );
};

export default PlaylistManager;
