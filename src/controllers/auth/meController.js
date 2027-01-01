const User = require('../../models/User');
const Student = require('../../models/Student');

const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    let profile = null;
    if (user.role === 'student') {
      profile = await Student.findOne({ email: user.email });
    }

    res.status(200).json({
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role
      },
      profile
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to load profile.' });
  }
};

module.exports = getMe;
