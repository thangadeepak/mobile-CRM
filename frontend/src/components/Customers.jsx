import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import apiCall from "../utils/api";
import "./Dashboard.css";

function Customers() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => { fetchCustomers(); }, []);

  const fetchCustomers = async () => {
    try {
      setLoading(true);
      const data = await apiCall("/customers");
      setCustomers(data);
    } catch (err) {
      setError(err.message || "Failed to load customers.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete record for "${name}"?`)) return;
    try {
      await apiCall(`/customers/${id}`, { method: "DELETE" });
      setCustomers(customers.filter((c) => c._id !== id));
    } catch (err) {
      alert(err.message || "Failed to delete record.");
    }
  };

  const fmt = (val) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(val);

  const getBadgeClass = (status) => {
    const map = {
      'Pending': "crm-badge-lead",
      'In Progress': "crm-badge-prospect",
      'Completed': "crm-badge-customer",
      'Delivered': "crm-badge-contact",
      'Cancelled': "crm-badge-inactive"
    };
    return map[status] || "crm-badge-inactive";
  };

  const filtered = customers.filter((c) => {
    const q = search.toLowerCase();
    const matchSearch =
      c.name.toLowerCase().includes(q) ||
      (c.phone || "").toLowerCase().includes(q) ||
      (c.brand || "").toLowerCase().includes(q) ||
      (c.model || "").toLowerCase().includes(q) ||
      (c.imei || "").toLowerCase().includes(q) ||
      (c.email || "").toLowerCase().includes(q);
    const matchStatus = statusFilter === "All" || c.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div className="crm-layout">
      <Sidebar />
      <div className="crm-main">
        <Navbar />
        <main className="crm-content">

          <div className="crm-page-header">
            <div>
              <h1>Device Jobs & Customers</h1>
              <p>Manage, track and filter all your mobile shop service tickets and sales.</p>
            </div>
            <Link to="/add-customer" className="crm-btn-primary">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
              </svg>
              Add Job / Customer
            </Link>
          </div>

          {error && (
            <div className="crm-error-alert">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {error}
            </div>
          )}

          {/* Filters */}
          <div className="crm-filter-bar">
            <div className="crm-search-wrapper">
              <svg className="crm-search-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                className="crm-search-input"
                placeholder="Search by name, phone, brand, model or IMEI..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <select
              className="crm-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
              <option value="Delivered">Delivered</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>

          {/* Table */}
          <div className="crm-panel">
            {loading ? (
              <div className="crm-spinner-center">
                <div className="crm-spinner"></div>
                <p>Fetching records...</p>
              </div>
            ) : filtered.length === 0 ? (
              <div className="crm-empty">No device jobs match your filters.</div>
            ) : (
              <div className="crm-table-wrapper">
                <table className="crm-table">
                  <thead>
                    <tr>
                      <th>Customer / Phone</th>
                      <th>Device Brand & Model</th>
                      <th>IMEI / Serial</th>
                      <th>Service Type</th>
                      <th>Status</th>
                      <th>Price / Cost</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((c) => (
                      <tr key={c._id}>
                        <td>
                          <span className="crm-customer-name">{c.name}</span>
                          <span className="crm-customer-email">{c.phone || "—"}</span>
                        </td>
                        <td>
                          <div style={{fontWeight: 600, color: '#e2e8f0'}}>{c.brand || "—"} {c.model || ""}</div>
                          <span className="crm-customer-email" style={{whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden', maxWidth: '200px', display: 'block'}}>
                            {c.notes || "No extra details"}
                          </span>
                        </td>
                        <td>{c.imei || "—"}</td>
                        <td>
                          <span style={{fontSize: '0.85rem', color: '#cbd5e1', fontWeight: 550}}>{c.serviceType || 'Repair'}</span>
                        </td>
                        <td><span className={`crm-badge ${getBadgeClass(c.status)}`}>{c.status}</span></td>
                        <td style={{fontWeight: 600, color: '#e2e8f0'}}>{fmt(c.value)}</td>
                        <td>
                          <div className="crm-action-btns">
                            <Link to={`/edit-customer/${c._id}`} className="crm-action-btn crm-action-btn-edit" title="Edit">
                              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                              </svg>
                            </Link>
                            <button
                              className="crm-action-btn crm-action-btn-delete"
                              onClick={() => handleDelete(c._id, c.name)}
                              title="Delete"
                            >
                              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

        </main>
      </div>
    </div>
  );
}

export default Customers;