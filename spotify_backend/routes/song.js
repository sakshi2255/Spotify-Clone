const express = require("express");
const router = express.Router();
const Song = require("../models/Song");
const User = require("../models/User");

const passport = require("passport");

// Create song route
router.post(
  "/create",
  passport.authenticate("jwt", { session: false }),
  async (req, res) => {
    const { name, thumbnail, track } = req.body;
    if (!name || !thumbnail || !track) {
      return res.status(400).json({ err: "Insufficient Details" });
    }
    const artist = req.user._id;
    const songDetails = { name, thumbnail, track, artist };
    const createdSong = await Song.create(songDetails);
    return res.status(200).json(createdSong);
  }
);

// Get all songs by the current user
router.get(
  "/get/mysongs",
  passport.authenticate("jwt", { session: false }),
  async (req, res) => {
   const songs = await Song.find({ artist: req.user._id }).populate("artist");

    return res.status(200).json({ data: songs });
  }
);


router.get(
  "/get/artist/:artistId",
  passport.authenticate("jwt", { session: false }),
  async (req, res) => {
    const {artistId} = req.params;
    const artist = await User.find({_id:artistId});
    if(!artist){
      return res.status(301).json({err:"Artist does not exist"});
    }
    const songs = await Song.find({ artist: artistId });
    return res.status(200).json({ data: songs });
  }
);

router.get(
  "/get/songname/:songName",
  passport.authenticate("jwt", { session: false }),
  async (req, res) => {
    const { songName } = req.params;

    try {
      const songs = await Song.find({
        name: { $regex: songName, $options: "i" }, // case-insensitive partial match
      }).populate("artist");

      return res.status(200).json({ data: songs });
    } catch (err) {
      console.error("Error during song search:", err);
      return res.status(500).json({ error: "Internal Server Error" });
    }
  }
);


router.get(
  "/get/song/:id",
  passport.authenticate("jwt", { session: false }),
  async (req, res) => {
    try {
      const song = await Song.findById(req.params.id).populate("artist");
      if (!song) return res.status(404).json({ error: "Song not found" });
      return res.status(200).json(song);
    } catch (err) {
      console.error("Error fetching song:", err);
      return res.status(500).json({ error: "Server error" });
    }
  }
);

// Like a song
router.post("/like/:songId", passport.authenticate("jwt", { session: false }), async (req, res) => {
  try {
    const { songId } = req.params;
    const user = await User.findById(req.user._id);

    if (!user) return res.status(404).json({ error: "User not found" });

    // Ensure likedsongs is initialized
    if (!Array.isArray(user.likedsongs)) {
      user.likedsongs = [];
    }

    // Avoid duplicate likes
    if (!user.likedsongs.includes(songId)) {
      user.likedsongs.push(songId);
      await user.save();
    }

    return res.status(200).json({ success: true, message: "Song liked" });
  } catch (err) {
    console.error("Error in like route:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

// Unlike a song
router.post("/unlike/:songId", passport.authenticate("jwt", { session: false }), async (req, res) => {
  const user = await User.findById(req.user._id);
  const { songId } = req.params;

  user.likedsongs = user.likedsongs.filter(id => id.toString() !== songId);
  await user.save();

  res.status(200).json({ success: true, message: "Song unliked" });
});

// Get liked songs
router.get("/liked", passport.authenticate("jwt", { session: false }), async (req, res) => {
  const user = await User.findById(req.user._id).populate("likedsongs");
  res.status(200).json({ data: user.likedsongs });
});




module.exports = router;
