const express = require("express");
const router = express.Router();
const Song = require("../models/Song");
const passport = require("passport");
const Playlist = require("../models/Playlist");
const User = require("../models/User");
// Create song route
router.post(
  "/create",
  passport.authenticate("jwt", { session: false }),
  async (req, res) => {
    try {
      const currentUser = req.user;
      const { name, thumbnail, songs, bgColor } = req.body;

      if (!name || !thumbnail || !songs) {
        return res.status(400).json({ err: "Insufficient data" });
      }

      const playlistData = {
        name,
        thumbnail,
        songs,
        owner: currentUser._id,
        collaborators: [],
        bgColor: bgColor || "#292929", // use default if not provided
      };

      const playlist = await Playlist.create(playlistData);
      return res.status(200).json(playlist);
    } catch (err) {
      console.error("Error creating playlist:", err);
      return res.status(500).json({ err: "Server error" });
    }
  }
);


// Get all songs by the current user
router.get(
  "/get/playlist/:playlistID",
  passport.authenticate("jwt", { session: false }),
  async (req, res) => {
    const playlistId = req.params.playlistID;

    const playlist = await Playlist.findOne({ _id:playlistId });
     if(!playlist){
      return res.status(301).json({err:"Invalid ID"});
    }
    return res.status(200).json(playlist);
  }
);

router.get(
  "/get/artist/:artistId", // lowercase here
  passport.authenticate("jwt", { session: false }),
  async (req, res) => {
    const artistId = req.params.artistId; // and here

    const artist = await User.findById(artistId);
    if (!artist) {
      return res.status(404).json({ err: "Invalid artist" });
    }

    const playlist = await Playlist.find({ owner: artistId });
    return res.status(200).json({ data: playlist });
  }
);


router.post(
  "/add/song",
  passport.authenticate("jwt", { session: false }),
  async (req, res) => {
    try {
      const currentUser = req.user;
      const { playlistId, songId } = req.body;

      const playlist = await Playlist.findById(playlistId);
      if (!playlist) return res.status(404).json({ err: "Invalid playlist" });

      const isOwner = playlist.owner.toString() === currentUser._id.toString();
      const isCollaborator = playlist.collaborators.includes(currentUser._id.toString());

      if (!isOwner && !isCollaborator) {
        return res.status(403).json({ err: "Not allowed" });
      }

      const song = await Song.findById(songId);
      if (!song) return res.status(404).json({ err: "Invalid Song" });

      playlist.songs.push(songId); // Make sure 'songs' is the correct field in your schema
      await playlist.save();

      return res.status(200).json({ data: playlist });
    } catch (error) {
      console.error("Error in /get/add/song:", error);
      return res.status(500).json({ err: "Server error" });
    }
  }
);




module.exports = router;
