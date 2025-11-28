import { createContext, useRef, useState, useEffect } from "react";
import { makeAuthenticatedGETRequest } from "../utils/serverHelper";

export const PlayerContext = createContext();

const PlayerContextProvider = ({ children }) => {
  const audioRef = useRef(null);
  const [playlist, setPlaylist] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoop, setIsLoop] = useState(false);
  const [isShuffle, setIsShuffle] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [likedSongs, setLikedSongs] = useState([]);

  const currentTrack = playlist[currentIndex];

  const play = () => {
    if (audioRef.current) {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const pause = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  const playTrack = (tracks, index, silent = false) => {
    setPlaylist(tracks);
    setCurrentIndex(index);
    const selectedTrack = tracks[index];
    localStorage.setItem("lastPlayedTrack", JSON.stringify({ tracks, index }));

    if (!silent) {
      setTimeout(() => {
        if (audioRef.current) {
          audioRef.current.src = selectedTrack.previewUrl;
          audioRef.current.play();
          setIsPlaying(true);
        }
      }, 100);
    } else {
      if (audioRef.current) {
        audioRef.current.src = selectedTrack.previewUrl;
        setIsPlaying(false);
      }
    }
  };

  const next = () => {
    if (playlist.length === 0) return;
    if (isShuffle) {
      let rand = currentIndex;
      while (rand === currentIndex && playlist.length > 1) {
        rand = Math.floor(Math.random() * playlist.length);
      }
      setCurrentIndex(rand);
    } else {
      setCurrentIndex((prev) => (prev + 1) % playlist.length);
    }
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev === 0 ? playlist.length - 1 : prev - 1));
  };

  const toggleLoop = () => setIsLoop((prev) => !prev);
  const toggleShuffle = () => setIsShuffle((prev) => !prev);

  const seekTo = (time) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  useEffect(() => {
    if (playlist.length && audioRef.current) {
      audioRef.current.src = playlist[currentIndex].previewUrl;
      if (isPlaying) {
        audioRef.current.play();
      }
    }
  }, [currentIndex]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.loop = isLoop;
    }
  }, [isLoop]);

  useEffect(() => {
    const audioEl = audioRef.current;
    if (!audioEl) return;

    const handleTimeUpdate = () => setCurrentTime(audioEl.currentTime);
    const handleLoadedMetadata = () => setDuration(audioEl.duration);
    const handleEnded = () => {
      if (!isLoop) next();
    };

    audioEl.addEventListener("timeupdate", handleTimeUpdate);
    audioEl.addEventListener("loadedmetadata", handleLoadedMetadata);
    audioEl.addEventListener("ended", handleEnded);

    return () => {
      audioEl.removeEventListener("timeupdate", handleTimeUpdate);
      audioEl.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audioEl.removeEventListener("ended", handleEnded);
    };
  }, [isLoop, playlist, currentIndex]);

  useEffect(() => {
    const last = localStorage.getItem("lastPlayedTrack");
    if (last) {
      const { tracks, index } = JSON.parse(last);
      playTrack(tracks, index, true);
    }
  }, []);

  // ✅ SAFELY fetch liked songs
  useEffect(() => {
    const fetchLiked = async () => {
      try {
        const res = await makeAuthenticatedGETRequest("/song/liked");
        if (res && Array.isArray(res.data)) {
          setLikedSongs(res.data.map((s) => s._id));
        } else {
          console.warn("Unexpected liked songs response:", res);
          setLikedSongs([]);
        }
      } catch (err) {
        console.error("Failed to fetch liked songs:", err);
        setLikedSongs([]);
      }
    };

    fetchLiked();
  }, []);

  return (
    <PlayerContext.Provider
      value={{
        playlist,
        currentTrack,
        isPlaying,
        play,
        pause,
        playTrack,
        next,
        prev,
        isLoop,
        isShuffle,
        toggleLoop,
        toggleShuffle,
        audioRef,
        currentTime,
        duration,
        seekTo,
        likedSongs,
        setLikedSongs,
      }}
    >
      {children}
      <audio ref={audioRef} src={currentTrack?.previewUrl} />
    </PlayerContext.Provider>
  );
};

export default PlayerContextProvider;
