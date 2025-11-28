const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const passport = require("passport");
const { getToken } = require("../utils/helper");
const User = require("../models/User");

// Registration route
router.post("/register", async (req, res) => {
  const { email, password, username, firstname, lastname } = req.body;

  const user = await User.findOne({ email });
  if (user) {
    return res.status(403).json({ error: "User already exists" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const newUserData = {
    email,
    password: hashedPassword,
    firstname,
    lastname,
    username,
  };

  const newUser = await User.create(newUserData);
  const token = await getToken(email, newUser);
  const userToReturn = { ...newUser.toJSON(), token };
  delete userToReturn.password;

  return res.status(200).json(userToReturn);
});

// Login route
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    return res.status(403).json({ err: "Invalid Credentials" });
  }

  const isPasswordCorrect = await bcrypt.compare(password, user.password);
  if (!isPasswordCorrect) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = await getToken(user.email, user);
  const userToReturn = { ...user.toJSON(), token };
  delete userToReturn.password;

  return res.status(200).json(userToReturn);
});

// GOOGLE AUTH ROUTES

// Redirect to Google
router.get("/google", passport.authenticate("google", { scope: ["profile", "email"] }));

// Callback after Google login
router.get(
  "/google/callback",
  passport.authenticate("google", { session: false, failureRedirect: "http://localhost:5173/login" }),
  (req, res) => {
    res.cookie("token", req.user.token, {
  httpOnly: false, // allow React to read it
  secure: false,   // set true in production over HTTPS
  sameSite: "Lax",
});


    res.redirect("http://localhost:5173/home");
  }
);

module.exports = router;
