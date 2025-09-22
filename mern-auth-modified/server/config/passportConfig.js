import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import { Strategy as LinkedInStrategy } from "passport-linkedin-oauth2";
import User from "../models/userModel.js";
import jwt from "jsonwebtoken";

export default function setupPassport() {
  // Google Strategy
  passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID || "",
    clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
    callbackURL: process.env.GOOGLE_CALLBACK_URL || "/api/auth/google/callback"
  }, async (accessToken, refreshToken, profile, done) => {
    try {
      const email = profile.emails && profile.emails[0] && profile.emails[0].value;
      let user = null;
      if (email) user = await User.findOne({ email });
      if (!user) {
        user = await User.create({
          name: profile.displayName || "Google User",
          email: email || `google_${profile.id}@noemail.com`,
          password: Math.random().toString(36).slice(-8),
          profileImage: profile.photos && profile.photos[0] && profile.photos[0].value || ""
        });
      }
      return done(null, user);
    } catch (err) {
      return done(err, null);
    }
  }));

  // LinkedIn Strategy
  passport.use(new LinkedInStrategy({
    clientID: process.env.LINKEDIN_CLIENT_ID || "",
    clientSecret: process.env.LINKEDIN_CLIENT_SECRET || "",
    callbackURL: process.env.LINKEDIN_CALLBACK_URL || "/api/auth/linkedin/callback",
    scope: ['r_emailaddress', 'r_liteprofile']
  }, async (accessToken, refreshToken, profile, done) => {
    try {
      const email = profile.emails && profile.emails[0] && profile.emails[0].value;
      let user = null;
      if (email) user = await User.findOne({ email });
      if (!user) {
        user = await User.create({
          name: profile.displayName || "LinkedIn User",
          email: email || `linkedin_${profile.id}@noemail.com`,
          password: Math.random().toString(36).slice(-8),
          profileImage: profile.photos && profile.photos[0] && profile.photos[0].value || ""
        });
      }
      return done(null, user);
    } catch (err) {
      return done(err, null);
    }
  }));
}
