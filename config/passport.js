// Imports Passport and authentication strategies
var passport = require('passport');
var GoogleStrategy = require('passport-google-oauth20').Strategy;
var GitHubStrategy = require('passport-github2').Strategy;

// Google authentication
passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: '/auth/google/callback',
    state: true
}, function(accessToken, refreshToken, profile, done) {
    return done(null, profile);
}));

// GitHub authentication
passport.use(new GitHubStrategy({
    clientID: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET,
    callbackURL: '/auth/github/callback',
    state: true
}, function(accessToken, refreshToken, profile, done) {
    return done(null, profile);
}));

// Saves the user in the session
passport.serializeUser(function(user, done) {
    done(null, user);
});

// Retrieves the user from the session
passport.deserializeUser(function(user, done) {
    done(null, user);
});

module.exports = passport;