import React, { useContext } from "react";
import { PlayerContext } from "../context/PlayerContext";
import { Icon } from "@iconify/react";
import playIcon from "@iconify-icons/ic/round-play-arrow";
import pauseIcon from "@iconify-icons/ic/round-pause";
import skipNext from "@iconify-icons/ic/round-skip-next";
import skipPrev from "@iconify-icons/ic/round-skip-previous";
import shuffleIcon from "@iconify-icons/ic/round-shuffle";
import repeatIcon from "@iconify-icons/ic/round-repeat";

const PlayerBar = () => {
  const {
    currentTrack,
    isPlaying,
    play,
    pause,
    next,
    prev,
    toggleLoop,
    toggleShuffle,
    isLoop,
    isShuffle,
    currentTime,
    duration,
    seekTo,
  } = useContext(PlayerContext);

  const isEmpty = !currentTrack;

  const formatTime = (time) => {
    if (isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60).toString().padStart(2, "0");
    return `${minutes}:${seconds}`;
  };

  return (
    <div className="w-full bg-[#0f0f0f] text-white flex flex-col items-center px-6 py-3 space-y-2">
      {/* Top Row */}
      <div className="w-full flex justify-between items-center">
        {/* Song Info */}
        <div className="flex items-center space-x-4 w-1/3">
          <img
            src={
              isEmpty
                ? "https://via.placeholder.com/48x48?text=🎵"
                : currentTrack.imgUrl
            }
            alt="track"
            className="w-12 h-12 rounded"
          />
          <div>
            <div className="font-semibold text-sm truncate max-w-[160px]">
              {isEmpty ? "No song selected" : currentTrack.title}
            </div>
            <div className="text-xs text-gray-400 truncate max-w-[160px]">
              {isEmpty ? "Please select a song to begin" : currentTrack.description}
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex justify-center items-center space-x-5 w-1/3">
          <button onClick={toggleShuffle} className={isShuffle ? "text-green-400" : ""}>
            <Icon icon={shuffleIcon} width="24" height="24" />
          </button>
          <button onClick={prev} disabled={isEmpty} className={isEmpty ? "opacity-50" : ""}>
            <Icon icon={skipPrev} width="28" height="28" />
          </button>
          <button onClick={isEmpty ? null : (isPlaying ? pause : play)} className="text-white">
            <Icon icon={isPlaying ? pauseIcon : playIcon} width="36" height="36" />
          </button>
          <button onClick={next} disabled={isEmpty} className={isEmpty ? "opacity-50" : ""}>
            <Icon icon={skipNext} width="28" height="28" />
          </button>
          <button onClick={toggleLoop} className={isLoop ? "text-green-400" : ""}>
            <Icon icon={repeatIcon} width="24" height="24" />
          </button>
        </div>

        {/* Branding */}
        <div className="w-1/3 text-right text-xs text-gray-400">
          Powered by Spotify API
        </div>
      </div>

      {/* Seek Bar */}
      {!isEmpty && (
        <div className="w-[95%] flex items-center justify-center px-6 text-xs text-gray-400 mt-2 mb-4">
          <span className="w-12 text-right">{formatTime(currentTime)}</span>
          <input
            type="range"
            min={0}
            max={duration || 0}
            value={currentTime}
            onChange={(e) => seekTo(Number(e.target.value))}
            className="mx-4 w-80 h-1 rounded-lg appearance-none bg-gray-700 accent-green-500"
            style={{
              background: `linear-gradient(to right, #1db954 ${(currentTime / duration) * 100}%, #4b5563 ${(currentTime / duration) * 100}%)`,
            }}
          />
          <span className="w-12">{formatTime(duration)}</span>
        </div>
      )}
    </div>
  );
};

export default PlayerBar;
