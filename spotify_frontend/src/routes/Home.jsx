import React, { useEffect, useState, useContext } from 'react';
import { PlayerContext } from "../context/PlayerContext";
import { useNavigate, Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import PlaylistSlider from '../components/PlaylistSlider';
import PlayerBar from '../components/PlayerBar';
import SongSliderPublic from '../components/SongSliderPublic';
import TextHover from '../components/shared/TextHover';

const Home = () => {
    const [songs, setSongs] = useState([]);
    const [playlists, setPlaylists] = useState([]);
    const { playTrack } = useContext(PlayerContext);
    const navigate = useNavigate();

    useEffect(() => {
        fetch("/songs.json")
            .then(res => res.json())
            .then((data) => {
                const formattedSongs = data.map(song => ({
                    title: song.name,
                    artist: song.artist,
                    imgUrl: song.img,
                    previewUrl: song.src
                }));
                setSongs(formattedSongs);
            })
            .catch(err => console.error("Failed to fetch songs.json", err));

        fetch("/merged_playlists.json")
            .then(res => res.json())
            .then((data) => {
                setPlaylists(data);
            })
            .catch(err => console.error("Failed to fetch playlists", err));
    }, []);

    const handleSongClick = (index) => {
        if (!songs[index].previewUrl) {
            alert("No preview available for this track.");
            return;
        }
        playTrack(songs, index);
    };

    const handlePlaylistClick = (id) => {
        navigate(`/playlist/${id}`);
    };

    return (
        <div className="h-screen w-full flex flex-col">
            {/* Layout */}
            <div className="h-[87%] w-full flex bg-black">
                {/* ✅ Sidebar exactly like LoggedHome */}
                <Sidebar />

                {/* Main content area */}
                <div className="h-[96%] w-[82%] bg-[#1a1919] overflow-auto mt-2 scrollbar-hide rounded-lg mr-2 p-6">
                    {/* Navbar inline for custom links */}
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
                                    <div className="bg-white w-20 h-8 flex items-center justify-center rounded-full font-semibold cursor-pointer">
                                        Log in
                                    </div>
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Playlist & Song Sliders */}
                    <PlaylistSlider playlists={playlists} onClick={handlePlaylistClick} />
                    <SongSliderPublic songs={songs} onClick={handleSongClick} title="Discover Songs" />
                </div>
            </div>

            {/* Player bar */}
            <PlayerBar />
        </div>
    );
};

export default Home;
