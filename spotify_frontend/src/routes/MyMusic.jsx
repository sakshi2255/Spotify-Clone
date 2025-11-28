import React, { useEffect, useState } from 'react';
import logo from "../assets/spotify_logo_white.svg";
import IconText from '../components/shared/IconText';
import TextHover from '../components/shared/TextHover';
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import { Howl } from 'howler';
import { makeAuthenticatedGETRequest } from '../utils/serverHelper';
import PlayerBar from '../components/PlayerBar';

const MyMusic = () => {
  const [songData, setSongData] = useState([]);
  const [soundPlayed, setSoundPlayed] = useState(null);

  const playSound = (songSrc) => {
    if (soundPlayed) {
      soundPlayed.stop();
    }
    const sound = new Howl({
      src: [songSrc],
      html5: true,
    });
    setSoundPlayed(sound);
    sound.play();
  };

  useEffect(() => {
    const getData = async () => {
      const response = await makeAuthenticatedGETRequest("/song/get/mysongs");

      const formattedSongs = response.data.map((song) => ({
        ...song,
        title: song.name,
        imgUrl: song.thumbnail,
        previewUrl: song.fileUrl,
        artist:
          typeof song.artist === "object"
            ? `${song.artist.firstname || ""} ${song.artist.lastname || ""}`
            : song.artist || "Unknown Artist",
      }));

      setSongData(formattedSongs);
    };

    getData();
  }, []);

  return (
    <div className="h-screen w-full flex flex-col">
          <div className="h-[87%] w-full flex bg-black">
         <Sidebar/>
    
            {/* Main Content */}
            <div className="h-[96%] w-[82%] bg-[#1a1919] scrollbar-hide overflow-auto mt-2 rounded-lg mr-2 p-6 text-white">
              {/* Navbar */}
             <Navbar/>

        {/* Songs List */}
        <div className="content p-8 overflow-auto">
          <div className='text-white text-xl pb-4 pl-2 font-semibold'>My Songs</div>

          {songData.length === 0 ? (
            <div className="text-white text-center mt-10">No songs uploaded yet.</div>
          ) : (
            <div className="space-y-4">
              {songData.map((song, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between bg-black/30 rounded-lg p-3 hover:bg-white/10 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={song.imgUrl}
                      alt={song.title}
                      className="w-14 h-14 rounded-lg object-cover"
                    />
                    <div className="text-white">
                      <div className="font-semibold">{song.title}</div>
                      <div className="text-sm text-gray-400">{song.artist}</div>
                    </div>
                  </div>
                  <button
                    onClick={() => playSound(song.previewUrl)}
                    className="text-white bg-green-600 px-4 py-1 rounded-full hover:bg-green-700"
                  >
                    Play
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
    <PlayerBar/>
    </div>
    
  );
};

export default MyMusic;
