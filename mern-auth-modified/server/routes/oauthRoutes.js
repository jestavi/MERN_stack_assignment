import express from "express";
import passport from "passport";
import jwt from "jsonwebtoken";

const router = express.Router();

// Google OAuth
router.get("/google", passport.authenticate("google", { scope: ["profile", "email"] }));

router.get("/google/callback", passport.authenticate("google", { session: false, failureRedirect: "/login" }), (req, res) => {
  // successful auth, issue token and redirect to frontend with token
  const token = jwt.sign({ id: req.user._id }, process.env.JWT_SECRET || "secret", { expiresIn: "7d" });
  const redirectUrl = `${process.env.CLIENT_URL || "http://localhost:5173"}/?token=${token}`;
  res.redirect(redirectUrl);
});

// LinkedIn OAuth
router.get("/linkedin", passport.authenticate("linkedin", { state: true }));

router.get("/linkedin/callback", passport.authenticate("linkedin", { session: false, failureRedirect: "/login" }), (req, res) => {
  const token = jwt.sign({ id: req.user._id }, process.env.JWT_SECRET || "secret", { expiresIn: "7d" });
  const redirectUrl = `${process.env.CLIENT_URL || "http://localhost:5173"}/?token=${token}`;
  res.redirect(redirectUrl);
});

export default router;
