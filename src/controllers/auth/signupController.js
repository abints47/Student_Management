const bcrypt = require('bcrypt');
const User = require('../../models/User');
const generateToken = require('../../utils/generateToken');

// Sign up: validate the details, hash the password, and create a new user
const signup = async (req, res) => {
  try {
    const { fullName, email, password } = req.body;
    const cleanEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';

    if (!fullName || !cleanEmail || typeof password !== 'string' || password.length < 8) {
      return res.status(400).json({
        message: 'Full name, valid email, and password (8+ characters) are required.'
      });
    }

    const exists = await User.findOne({ email: cleanEmail });
    if (exists) {
      return res.status(409).json({ message: 'Email is already registered.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      fullName: fullName.trim(),
      email: cleanEmail,
      password: hashedPassword
    });

    const token = generateToken(user);

    res.status(201).json({
      message: 'Account created successfully.',
      token,
      user: { id: user._id, fullName: user.fullName, email: user.email, role: user.role }
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: 'Email is already registered.' });
    }
    res.status(500).json({ message: 'Signup failed.' });
  }
};

module.exports = signup;
