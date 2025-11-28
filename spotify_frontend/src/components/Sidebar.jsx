import React, { useEffect, useState, useContext } from 'react';
import logo from "../assets/spotify_logo_white.svg";
import IconText from '../components/shared/IconText';
import TextHover from '../components/shared/TextHover';
import { Link } from 'react-router-dom';
export default function Sidebar() {
  return (
    <div className="h-[96%] w-1/5 bg-[#1b1a1a] flex flex-col justify-between pb-10 rounded-lg m-2 text-white">
      <div>
        <div className="logo p-5">
          <img src={logo} alt="Logo" width={130} />
        </div>
        <div className="py-5">
          <Link to="/home">
            <IconText iconName="material-symbols:home" displayText="Home" />
          </Link>
          <Link to="/search">
            <IconText iconName="material-symbols:search-rounded" displayText="Search" />
          </Link>
          <Link to="/myplaylist">
            <IconText iconName="icomoon-free:books" displayText="Library" />
          </Link>
          <Link to="/myMusic">
            <IconText iconName="ic:round-library-music" displayText="My Music" />
          </Link>
        </div>
        <div className="pt-6">
          <Link to="/createplaylist">
            <IconText iconName="ic:round-add-box" displayText="Create Playlist" />
          </Link>
          <Link to="/liked">
            <IconText iconName="bxs:heart-square" displayText="Liked Songs" />
          </Link>
        </div>
      </div>
      <div className="px-5 pt-6">
        <div className="border border-gray-400 text-white w-2/5 flex items-center justify-center px-2 py-1 rounded-full hover:border-white cursor-pointer">
          <IconText iconName="lsicon:earth-outline" displayText="English" active compact />
        </div>
      </div>
    </div>
  );
}