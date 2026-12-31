const bcrypt = require('bcrypt');
const User = require('../../models/User');
const generateToken = require('../../utils/generateToken');

// Log in: compare the entered password with the stored hash
const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const cleanEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';

    const user = await User.findOne({ email: cleanEmail });
    const passwordMatches = user && (await bcrypt.compare(password || '', user.password));

    if (!passwordMatches) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const token = generateToken(user);

    res.status(200).json({
      message: 'Login successful.',
      token,
      user: { id: user._id, fullName: user.fullName, email: user.email, role: user.role }
    });
  } catch (error) {
    res.status(500).json({ message: 'Login failed.' });
  }
};

module.exports = login;
