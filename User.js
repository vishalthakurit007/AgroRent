const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: { // Isme Mobile number ya Email dono aa sakta hai
    type: String,
    required: true,
    unique: true, // Ek number se ek hi account banega
  },
  password: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    enum: ['kisan', 'owner'], // Sirf ye do options ho sakte hain
    default: 'kisan',
  },
  
  // 👇 Ye Nayi Line Jodi hai Photo ke liye
  profilePic: { 
    type: String, 
    default: "" 
  },

}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);