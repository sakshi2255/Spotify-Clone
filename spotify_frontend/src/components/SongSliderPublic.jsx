import React from "react";

const SongSliderPublic = ({ songs = [], onClick, title }) => {
  return (
    <div className="text-white mt-8">
      <div className="text-xl font-bold mb-4">{title || "Songs"}</div>
      <div className="flex overflow-x-auto gap-4 pb-2 scrollbar-hide">
        {songs.map((song, index) => (
          <div
            key={index}
            className="relative min-w-[200px] bg-[#181818] hover:bg-[#272626] rounded-lg p-3"
            onClick={() => onClick(index)}
          >
            <img
              src={song.imgUrl}
              className="rounded-md mb-2 w-full"
              alt={song.title}
            />
            <div className="font-semibold text-sm truncate w-[140px]">
              {song.title}
            </div>
            <div className="text-xs text-gray-400">{song.artist}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SongSliderPublic;
