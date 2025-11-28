import React from "react";

const PlaylistSlider = ({ playlists, onClick }) => (
  <div className="text-white mt-8">
    <div className="text-xl font-bold mb-4">Featured Playlists</div>
    <div className="flex overflow-x-auto gap-4 pb-2">
      {playlists.map((playlist, index) => (
        <div key={playlist.id} className="min-w-[150px] hover:bg-[#272626]  bg-[#181818] rounded-lg p-3 cursor-pointer" onClick={() => onClick(playlist.id)}>
          <img src={playlist.image} className="rounded-md mb-2 w-full" alt={playlist.name} />
          <div className="font-semibold text-sm">{playlist.name}</div>
        </div>
      ))}
    </div>
  </div>
);

export default PlaylistSlider;
