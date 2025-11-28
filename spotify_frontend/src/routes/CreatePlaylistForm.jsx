import { useState } from "react";
import axios from "axios";

const CreatePlaylistForm = ({ token, onPlaylistCreated }) => {
  const [name, setName] = useState("");
  const [thumbnail, setThumbnail] = useState("");
  const [songs, setSongs] = useState([]); // initially empty
  const [bgColor, setBgColor] = useState("#292929");


  const handleSubmit = async (e) => {
    console.log("Token in CreatePlaylistForm:", token);

    e.preventDefault();
    try {
      const res = await axios.post(
  "http://localhost:8080/playlist/create",
  { name, thumbnail, songs, bgColor },
  {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }
);

      onPlaylistCreated(res.data);
      setName("");
      setThumbnail("");
      setBgColor("");
    } catch (err) {
      console.error("Playlist creation failed:", err);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-3 p-4 bg-gray-800 rounded-lg"
    >
      <input
        type="text"
        placeholder="Playlist Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
        className="w-full p-2 rounded text-black" // ✅ moved `text-black` here
      />
      <input
        type="text"
        placeholder="Thumbnail URL"
        value={thumbnail}
        onChange={(e) => setThumbnail(e.target.value)}
        required
        className="w-full p-2 rounded text-black" // ✅ added `text-black` for consistency
      />
      <input
  type="color"
  value={bgColor}
  onChange={(e) => setBgColor(e.target.value)}
  className="w-full p-2 rounded"
/>

      <button type="submit" className="bg-green-500 text-black px-4 py-2 rounded">
        Create Playlist
      </button>
    </form>
    
  );
  
};

export default CreatePlaylistForm;
