const { OAuth2Client } = require('google-auth-library');
const User = require('../../models/User');
const generateToken = require('../../utils/generateToken');

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// Sign up / log in with a Google ID token sent by the frontend
const googleAuth = async (req, res) => {
  try {
    const { credential } = req.body;
    if (!credential) {
      return res.status(400).json({ message: 'Google credential is required.' });
    }

    const ticket = await client.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID
    });

    const { sub: googleId, email, name, email_verified } = ticket.getPayload();

    if (!email || !email_verified) {
      return res.status(400).json({ message: 'Google account email is not verified.' });
    }

    const cleanEmail = email.toLowerCase();
    let user = await User.findOne({ email: cleanEmail });

    if (user) {
      // Link Google to an existing email account if it is not linked yet
      if (!user.googleId) {
        user.googleId = googleId;
        await user.save();
      }
    } else {
      // New user via Google — no password required
      user = await User.create({
        fullName: name || cleanEmail.split('@')[0],
        email: cleanEmail,
        googleId
      });
    }

    const token = generateToken(user);

    res.status(200).json({
      message: 'Google sign-in successful.',
      token,
      user: { id: user._id, fullName: user.fullName, email: user.email, role: user.role }
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: 'This Google account is already linked to another user.' });
    }
    res.status(401).json({ message: 'Google sign-in failed. Please try again.' });
  }
};

module.exports = googleAuth;
