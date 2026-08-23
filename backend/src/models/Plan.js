import mongoose from 'mongoose';

const planSchema = new mongoose.Schema({
  name: { type: String, required: true }, // Free, Pro, Enterprise
  priceMonthly: { type: Number, required: true, default: 0 },
  requestLimit: { type: Number, default: null }, // null = unlimited
});

export const Plan = mongoose.model('Plan', planSchema);
