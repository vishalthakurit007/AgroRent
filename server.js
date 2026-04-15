const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const authRoute = require('./routes/auth'); // ✅ Import Auth Route

const app = express();

// 👇 PHOTO UPLOAD ERROR HATANE KE LIYE SIZE BADHAYA HAI
app.use(express.json({ limit: '50mb' })); 
app.use(express.urlencoded({ limit: '50mb', extended: true }));

app.use(cors());

// MongoDB Connect (Local Database)
mongoose.connect("mongodb://127.0.0.1:27017/AgroRentDB")
  .then(() => console.log("✅ Database Connected"))
  .catch((err) => console.log(err));

// Routes Import
app.use('/api/auth', authRoute); // ✅ Auth ka rasta
app.use('/api/equipment', require('./routes/equipment')); // ✅ Equipment ka rasta

app.listen(5000, () => {
  console.log("🚀 Server running on Port 5000");
});