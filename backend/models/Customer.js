const mongoose = require("mongoose");

const customerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
  },
  phone: {
    type: String,
  },
  brand: {
    type: String,
  },
  model: {
    type: String,
  },
  imei: {
    type: String,
  },
  serviceType: {
    type: String,
    enum: ['Repair', 'Purchase', 'Inquiry', 'Accessory'],
    default: 'Repair',
  },
  status: {
    type: String,
    enum: ['Pending', 'In Progress', 'Completed', 'Delivered', 'Cancelled'],
    default: 'Pending',
  },
  value: {
    type: Number,
    default: 0,
  },
  assignedAgent: {
    type: String,
  },
  notes: {
    type: String,
  }
}, {
  timestamps: true
});

const Customer = mongoose.model("Customer", customerSchema);
module.exports = Customer;
