const passport = require("passport");
const GoogleStrategy = require("passport-google-oauth20").Strategy;
const User = require("../models/User");
const { getToken } = require("../utils/helper");

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: process.env.GOOGLE_CALLBACK_URL,
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        const email = profile.emails[0].value;
        let user = await User.findOne({ email });

        if (!user) {
          user = await User.create({
            email,
            firstname: profile.name.givenName || "",
            lastname: profile.name.familyName || "",
            username: profile.displayName.replace(/\s/g, "").toLowerCase(),
            password: "google_auth", // dummy password for Google users
          });
        }

        const token = await getToken(email, user);
        const userToReturn = { ...user.toJSON(), token };
        delete userToReturn.password;

        return done(null, userToReturn);
      } catch (err) {
        return done(err, null);
      }
    }
  )
);

passport.serializeUser((user, done) => {
  done(null, user);
});
passport.deserializeUser((obj, done) => {
  done(null, obj);
});
