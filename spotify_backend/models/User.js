const mongoose = require("mongoose");

const User = new mongoose.Schema({
    firstname: {
        type: String,
        required: true,
    },
    lastname: {
        type: String,
        required: false,
    },
    email: {
        type: String,
        required: true,
    },
    username: {
        type: String,
        required: true,
    },
    password: {
        type: String,
        required: true,
        private:true
    },
    likedsongs: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Song"
    }],
    likedplaylist: {
        type: String,
        default: "",
    }
});
const UserModel = mongoose.model("User",User);
module.exports=UserModel;