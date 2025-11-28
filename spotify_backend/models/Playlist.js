const mongoose = require("mongoose");

const Playlist = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    thumbnail: {
        type: String,
        required: false,
    },
    songs: [
        {
            type: mongoose.Types.ObjectId,
            ref:"song",
            
        }
    ],
    collaborators:[
        {
             type: mongoose.Types.ObjectId,
             ref:"user",

        }
    ],
    owner: {
        type: mongoose.Types.ObjectId,
        ref: "user",
    },
    bgColor: {
        type: String, // e.g., "#ff0000"
        required: true,
         // optional default
    },

});
const PlaylistModel = mongoose.model("Playlist", Playlist);
module.exports = PlaylistModel;