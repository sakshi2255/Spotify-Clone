import React, { useState, useRef, useEffect } from 'react';
import { useCookies } from 'react-cookie';
import TextHover from '../components/shared/TextHover';
import { Icon } from "@iconify/react";
import { Link } from 'react-router-dom';

export default function Navbar({ setSearchQuery }) {
  const [showMenu, setShowMenu] = useState(false);
  const [searchText, setSearchText] = useState('');
  const avatarRef = useRef(null);
  const [, , removeCookie] = useCookies(['token']);

  const handleLogout = () => {
    removeCookie('token');
    window.location.href = '/login';
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (avatarRef.current && !avatarRef.current.contains(event.target)) {
        setShowMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchKeyDown = (e) => {
    if (e.key === 'Enter' && searchText.trim() !== '') {
      setSearchQuery(searchText.trim());
    }
  };

  return (
    <div className="navbar w-full flex items-center justify-between  text-white px-6">
      <div className="flex items-center ml-[70px] bg-[#2e2e2e] rounded-full px-4 py-2 w-[500px]">
  <Icon icon="mdi:search" className="text-gray-400 mr-2" width="20" height="20" />
  <input
    type="text"
    placeholder="What do you want to play?"
    className="bg-transparent text-white placeholder-gray-400 focus:outline-none w-full text-sm"
    value={searchText}
    onChange={(e) => setSearchText(e.target.value)}
    onKeyDown={handleSearchKeyDown}
  />
</div>

      <div className="flex gap-6 items-center relative" ref={avatarRef}>
        <TextHover displayText="Premium" />
        <TextHover displayText="Support" />
      
        <div className="h-4 border-r border-white"></div>
        <Link to="/uploadsongs">
        <TextHover displayText="Upload Song"  />
        </Link>
        
        <div
          onClick={() => setShowMenu(!showMenu)}
          className="bg-white text-black w-10 h-10 flex items-center justify-center rounded-full font-semibold cursor-pointer"
        >
          US
        </div>
        {showMenu && (
          <div className="absolute right-0 top-12 bg-white text-black rounded shadow-md w-32 z-10">
            <button className="w-full text-left px-4 py-2 hover:bg-gray-200" onClick={handleLogout}>
              Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
