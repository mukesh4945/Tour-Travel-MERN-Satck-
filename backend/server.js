require("dotenv").config();   // ✅ .env sabse pehle load hoga

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();


// ✅ Middleware
app.use(cors({
  origin: "http://localhost:5173",   // React/Vite frontend
  credentials: true
}));

app.use(express.json());  // JSON data read karega
app.use(express.urlencoded({ extended: true }));


// ✅ Database connect
connectDB();


// ✅ Routes
const bookingRoutes = require('./routes/bookingRoutes');
const contactRoutes = require('./routes/contactRoutes');

app.use('/api/bookings', bookingRoutes);
app.use('/api/contact', contactRoutes);


// ✅ Test Route
app.get('/', (req, res) => {
  res.send('Tour-Travel Backend is Running 🚀');
});


// ✅ Server start
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});