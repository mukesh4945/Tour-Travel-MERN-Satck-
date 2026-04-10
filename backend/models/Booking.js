const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  travelDate: { type: String, required: true },
  travelers: { type: Number, default: 1 },
  totalAmount: { type: Number, required: true },
  paymentMethod: { type: String },
  status: { type: String, default: 'Pending' },
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);