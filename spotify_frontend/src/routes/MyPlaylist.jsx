import React, { useEffect, useState } from "react";
import axios from "axios";
import { jwtDecode } from "jwt-decode";
import { useCookies } from "react-cookie";
import { useNavigate } from "react-router-dom";
import logo from "../assets/spotify_logo_white.svg";
import IconText from "../components/shared/IconText";
import TextHover from "../components/shared/TextHover";
import PlayerBar from "../components/PlayerBar";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";


const MyPlaylist = () => {
    const [cookies] = useCookies(["token"]);
    const [playlists, setPlaylists] = useState([]);
    const [userId, setUserId] = useState(null);
    const navigate = useNavigate();

    const token = cookies.token;

    useEffect(() => {
        if (token) {
            try {
                const decoded = jwtDecode(token);
                console.log("Decoded token:", decoded);
                setUserId(decoded.sub); // ✅ Use sub instead of _id
            } catch (error) {
                console.error("Invalid token", error);
            }
        }
    }, [token]);


   const [refresh, setRefresh] = useState(false);

useEffect(() => {
  const fetchUserPlaylists = async () => {
    if (!userId) return;
    try {
      const res = await axios.get(`http://localhost:8080/playlist/get/artist/${userId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPlaylists(res.data.data);
    } catch (err) {
      console.error("Error fetching user playlists:", err);
    }
  };

  fetchUserPlaylists();
}, [userId, token, refresh]);

    if (!token) {
        return <div className="text-white p-4">Unauthorized. Please log in.</div>;
    }

    return (

        <div className="h-screen w-full flex flex-col">
            <div className="h-[87%] w-full flex bg-black">
                {/* Sidebar */}
               <Sidebar/>

                {/* Main Content */}
                <div className="h-[96%] w-[82%] bg-[#1a1919] scrollbar-hide overflow-auto mt-2 rounded-lg mr-2 p-6 text-white">
                    {/* Navbar */}
                     <Navbar/>


                    {/* Playlist List */}
                    <div className="p-6 text-white bg-[#121212] min-h-screen">
                        <h1 className="text-3xl font-bold mb-6">Your Playlists</h1>

                        <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 gap-6">
                            {playlists.map((playlist) => (
                                <div
                                    key={playlist._id}
                                    className="bg-[#292929] p-4 rounded hover:bg-[#333] cursor-pointer"
                                  onClick={() => navigate(`/myplaylist/${playlist._id}`)}

                                >
                                    <img
                                        src={playlist.thumbnail}
                                        alt={playlist.name}
                                        className="rounded mb-3 w-full h-40 object-cover"
                                    />
                                    <h3 className="text-lg font-semibold">{playlist.name}</h3>
                                    {/* <p className="text-sm text-gray-400">{playlist.desc || "No description"}</p> */}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            <PlayerBar />
        </div>









    );
};

export default MyPlaylist;
