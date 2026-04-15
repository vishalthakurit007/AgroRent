const router = require('express').Router();
const Equipment = require('../models/Equipment');

// 1. ADD Equipment
router.post('/add', async (req, res) => {
  try {
    const newEquipment = new Equipment(req.body);
    await newEquipment.save();
    res.status(200).json("Equipment Added Successfully");
  } catch (err) { 
    console.log("❌ Error in Add Equipment:", err); // <-- Ye line Error batayegi
    res.status(500).json(err); 
  }
});

// 2. GET All Equipment
router.get('/all', async (req, res) => {
  try {
    const equipments = await Equipment.find();
    res.status(200).json(equipments);
  } catch (err) { 
    console.log("❌ Error in Get All:", err);
    res.status(500).json(err); 
  }
});

// 3. UPDATE Rent API
router.put('/update/:id', async (req, res) => {
    try {
        await Equipment.findByIdAndUpdate(req.params.id, { 
            rent: req.body.rent // Database me 'rent' naam hai
        });
        res.status(200).json("Rent Updated Successfully");
    } catch (err) {
        console.log("❌ Error in Update Rent:", err);
        res.status(500).json(err);
    }
});

// 4. 🔥 TOGGLE STATUS API (Available / Not Available)
router.put('/status/:id', async (req, res) => {
    try {
        const equipment = await Equipment.findById(req.params.id);
        // Jo bhi abhi status hai, uska ulta kar do (True -> False)
        equipment.available = !equipment.available;
        await equipment.save();
        res.status(200).json(equipment);
    } catch (err) {
        console.log("❌ Error in Status Toggle:", err);
        res.status(500).json(err);
    }
});

// 5. DELETE Equipment
router.delete('/delete/:id', async (req, res) => {
  try {
    await Equipment.findByIdAndDelete(req.params.id);
    res.status(200).json("Equipment Deleted Successfully");
  } catch (err) {
    console.log("❌ Error in Delete:", err);
    res.status(500).json(err);
  }
});

module.exports = router;