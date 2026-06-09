import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import apiCall from "../utils/api";
import "./Dashboard.css";

function AddCustomer() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "", email: "", phone: "", brand: "", model: "", imei: "",
    serviceType: "Repair", status: "Pending", value: 0, assignedAgent: "", notes: ""
  });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name) { setError("Name is required."); return; }
    setIsLoading(true);
    setError("");
    try {
      await apiCall("/customers", { method: "POST", body: { ...form, value: Number(form.value) || 0 } });
      navigate("/customers");
    } catch (err) {
      setError(err.message || "Failed to create customer record.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="crm-layout">
      <Sidebar />
      <div className="crm-main">
        <Navbar />
        <main className="crm-content">

          <div className="crm-page-header">
            <div style={{display:'flex', alignItems:'center', gap: 16}}>
              <Link to="/customers" className="crm-back-btn">
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
              </Link>
              <div>
                <h1>Add Device Job / customer</h1>
                <p>Register a new mobile sale, repair order or customer inquiry.</p>
              </div>
            </div>
          </div>

          {error && (
            <div className="crm-error-alert">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {error}
            </div>
          )}

          <div className="crm-form-card">
            <form onSubmit={handleSubmit}>
              <div className="crm-form-grid">
                <div className="crm-field">
                  <label>Customer Name *</label>
                  <input type="text" value={form.name} onChange={set("name")} placeholder="e.g. Deepak Kumar" required />
                </div>
                <div className="crm-field">
                  <label>Phone Number</label>
                  <input type="text" value={form.phone} onChange={set("phone")} placeholder="e.g. +91 98765 43210" />
                </div>
                <div className="crm-field">
                  <label>Email Address</label>
                  <input type="email" value={form.email} onChange={set("email")} placeholder="e.g. deepak@gmail.com" />
                </div>
                <div className="crm-field">
                  <label>Device Brand</label>
                  <input type="text" value={form.brand} onChange={set("brand")} placeholder="e.g. Apple, Samsung, OnePlus" />
                </div>
                <div className="crm-field">
                  <label>Device Model</label>
                  <input type="text" value={form.model} onChange={set("model")} placeholder="e.g. iPhone 15 Pro, Galaxy S24" />
                </div>
                <div className="crm-field">
                  <label>IMEI / Serial Number</label>
                  <input type="text" value={form.imei} onChange={set("imei")} placeholder="e.g. 358273612547192" />
                </div>
                <div className="crm-field">
                  <label>Service Type</label>
                  <select value={form.serviceType} onChange={set("serviceType")}>
                    <option value="Repair">Repair / Service</option>
                    <option value="Purchase">Device Purchase</option>
                    <option value="Inquiry">General Inquiry</option>
                    <option value="Accessory">Accessory Purchase</option>
                  </select>
                </div>
                <div className="crm-field">
                  <label>Status</label>
                  <select value={form.status} onChange={set("status")}>
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>
                <div className="crm-field">
                  <label>Service Cost / Price (₹)</label>
                  <input type="number" value={form.value} onChange={set("value")} placeholder="e.g. 1500" min="0" />
                </div>
                <div className="crm-field crm-field-full">
                  <label>Assigned Technician / Agent</label>
                  <input type="text" value={form.assignedAgent} onChange={set("assignedAgent")} placeholder="e.g. Technician Ragesh" />
                </div>
                <div className="crm-field crm-field-full">
                  <label>Problem Description / Notes</label>
                  <textarea value={form.notes} onChange={set("notes")} placeholder="Describe the fault or transaction details..." rows="4"></textarea>
                </div>
              </div>

              <div className="crm-form-actions">
                <Link to="/customers" className="crm-btn-secondary">Cancel</Link>
                <button type="submit" className="crm-btn-primary" disabled={isLoading}
                  style={{border:'none', cursor: isLoading ? 'not-allowed' : 'pointer', opacity: isLoading ? 0.7 : 1}}>
                  {isLoading ? "Saving..." : "Save Job / customer"}
                </button>
              </div>
            </form>
          </div>

        </main>
      </div>
    </div>
  );
}

export default AddCustomer;