const router = require('express').Router();
const User = require('../models/User');

// 1. REGISTER API
router.post('/register', async (req, res) => {
  try {
    // Naya user create karein
    const newUser = new User({
      name: req.body.name,
      email: req.body.email, // Frontend se mobile/email aayega
      password: req.body.password,
      role: req.body.role, // 'kisan' ya 'owner'
    });

    // Database me save karein
    const user = await newUser.save();
    res.status(200).json(user);
    
  } catch (err) {
    console.log(err);
    res.status(500).json(err);
  }
});

// 2. LOGIN API
router.post('/login', async (req, res) => {
  try {
    // User dhundhein
    const user = await User.findOne({ email: req.body.email });
    
    // Agar user nahi mila
    if (!user) {
        return res.status(404).json("User nahi mila!");
    }

    // Password check karein (Abhi simple check, baad me encrypt karenge)
    if (user.password !== req.body.password) {
        return res.status(400).json("Password galat hai!");
    }

    // Sab sahi hai to user bhej dein
    res.status(200).json(user);

  } catch (err) {
    res.status(500).json(err);
  }
});

// 👇 3. UPDATE PROFILE PICTURE API (Ye naya joda hai)
router.put('/update-profile', async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.body.id, 
      { profilePic: req.body.profilePic }, // Photo update karein
      { new: true } // Return updated data
    );
    res.status(200).json(user);
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;