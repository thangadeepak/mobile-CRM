const Customer = require("../models/Customer");

// Get all customers
const getCustomers = async (req, res) => {
  try {
    const customers = await Customer.find({}).sort({ createdAt: -1 });
    res.json(customers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single customer
const getCustomerById = async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) {
      return res.status(404).json({ message: "Customer not found" });
    }
    res.json(customer);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create new customer
const createCustomer = async (req, res) => {
  try {
    const { name, email, phone, brand, model, imei, serviceType, status, value, assignedAgent, notes } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Name is required" });
    }

    const customer = await Customer.create({
      name,
      email,
      phone,
      brand,
      model,
      imei,
      serviceType,
      status,
      value: Number(value) || 0,
      assignedAgent,
      notes
    });

    res.status(201).json(customer);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update customer
const updateCustomer = async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);

    if (!customer) {
      return res.status(404).json({ message: "Customer not found" });
    }

    const { name, email, phone, brand, model, imei, serviceType, status, value, assignedAgent, notes } = req.body;

    customer.name = name || customer.name;
    customer.email = email !== undefined ? email : customer.email;
    customer.phone = phone !== undefined ? phone : customer.phone;
    customer.brand = brand !== undefined ? brand : customer.brand;
    customer.model = model !== undefined ? model : customer.model;
    customer.imei = imei !== undefined ? imei : customer.imei;
    customer.serviceType = serviceType || customer.serviceType;
    customer.status = status || customer.status;
    customer.value = value !== undefined ? Number(value) : customer.value;
    customer.assignedAgent = assignedAgent !== undefined ? assignedAgent : customer.assignedAgent;
    customer.notes = notes !== undefined ? notes : customer.notes;

    const updatedCustomer = await customer.save();
    res.json(updatedCustomer);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete customer
const deleteCustomer = async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);

    if (!customer) {
      return res.status(404).json({ message: "Customer not found" });
    }

    await Customer.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Customer deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getCustomers,
  getCustomerById,
  createCustomer,
  updateCustomer,
  deleteCustomer
};
