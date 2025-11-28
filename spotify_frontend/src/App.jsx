import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Login from "./routes/Login";
import "./index.css";
import SignUp from "./routes/SignUp";
import Home from "./routes/Home";
import LoggedHome from "./routes/LoggedHome";
import UploadSongs from "./routes/UploadSongs";
import CreatePlaylist from "./routes/CreatePlaylist";
import MyPlaylist from "./routes/MyPlaylist";
import MyMusic from "./routes/MyMusic";
import { useCookies } from "react-cookie";
import PlaylistPage from "./components/PlaylistPage";
import PublicPlaylistPage from "./components/PublicPlaylistPage"; // Adjust path
import LikedSongsPage from './components/LikedSongsPage';
import SearchResultsPage from './components/SearchResultsPage';
import MyPlaylistPage from "./components/MyPlaylistPage";




export default function App() {
  const [cookie] = useCookies(["token"]);

  return (
    <div className="s-screen h-screen overflow-hidden">
      <BrowserRouter>
        {cookie.token ? (
          <Routes>


            <Route path="/liked" element={<LikedSongsPage />} />
            <Route path="/search" element={<SearchResultsPage />} />


            <Route path="/home" element={<LoggedHome />} />
            <Route path="/uploadsongs" element={<UploadSongs />} />
            <Route path="/createplaylist" element={<CreatePlaylist />} />
            <Route path="/myplaylist/:id" element={<MyPlaylistPage />} />

            <Route path="/myplaylist" element={<MyPlaylist />} />
            <Route path="/playlist/:id" element={<PlaylistPage />} />

            <Route path="/myMusic" element={<MyMusic />} />
            <Route path="*" element={<Navigate to="/home" />} />
          </Routes>
        ) : (
          <Routes>
            <Route path="/home" element={<Home />} />
            <Route path="/playlist/:id" element={<PublicPlaylistPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="*" element={<Navigate to="/login" />} />
          </Routes>
        )}
      </BrowserRouter>
    </div>
  );
}
