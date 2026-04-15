const mongoose = require('mongoose');

const EquipmentSchema = new mongoose.Schema({
  // 👇 YAHAN BADLAV KIYA HAI (ownerId -> owner)
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', 
    required: true
  },
  name: { type: String, required: true }, 
  
  // 👇 YAHAN BADLAV KIYA HAI (rentPerDay -> rent)
  rent: { type: Number, required: true }, 
  
  category: { type: String, required: true }, 
  mobile: { type: String, required: true }, 
  image: { type: String, required: true }, 
  description: { type: String }, 
  available: { type: Boolean, default: true } 
}, { timestamps: true });

module.exports = mongoose.model('Equipment', EquipmentSchema);