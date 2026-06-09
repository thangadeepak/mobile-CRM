import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import apiCall from "../utils/api";
import "./Dashboard.css";

function Dashboard() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await apiCall("/customers");
        setCustomers(data);
      } catch (err) {
        setError(err.message || "Failed to load dashboard data.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const totalJobs = customers.length;
  const pendingCount = customers.filter((c) => c.status === "Pending").length;
  const inProgressCount = customers.filter((c) => c.status === "In Progress").length;
  const totalRevenue = customers.reduce((s, c) => s + (c.value || 0), 0);

  const recentCustomers = customers.slice(0, 5);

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

  return (
    <div className="crm-layout">
      <Sidebar />
      <div className="crm-main">
        <Navbar />
        <main className="crm-content">

          {/* Header */}
          <div className="crm-page-header">
            <div>
              <h1>Mobile Shop Dashboard</h1>
              <p>Overview of active device repairs, sales operations, and revenue.</p>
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

          {/* Stats Grid */}
          <div className="crm-stats-grid">
            {loading ? (
              [0,1,2,3].map(i => (
                <div key={i} className="crm-skeleton" style={{height: 120}}></div>
              ))
            ) : (
              <>
                <div className="crm-stat-card">
                  <div className="crm-stat-card-glow" style={{background: 'rgba(99,102,241,0.5)'}}></div>
                  <div className="crm-stat-label">Total Jobs</div>
                  <div className="crm-stat-value">{totalJobs}</div>
                  <div className="crm-stat-sub">All repair & sales jobs</div>
                </div>
                <div className="crm-stat-card">
                  <div className="crm-stat-card-glow" style={{background: 'rgba(245,158,11,0.5)'}}></div>
                  <div className="crm-stat-label">Pending Repairs</div>
                  <div className="crm-stat-value">{pendingCount}</div>
                  <div className="crm-stat-sub">Awaiting technician review</div>
                </div>
                <div className="crm-stat-card">
                  <div className="crm-stat-card-glow" style={{background: 'rgba(16,185,129,0.5)'}}></div>
                  <div className="crm-stat-label">In Progress</div>
                  <div className="crm-stat-value">{inProgressCount}</div>
                  <div className="crm-stat-sub">Currently under service</div>
                </div>
                <div className="crm-stat-card">
                  <div className="crm-stat-card-glow" style={{background: 'rgba(139,92,246,0.5)'}}></div>
                  <div className="crm-stat-label">Total Volume (INR)</div>
                  <div className="crm-stat-value" style={{color: '#818cf8', fontSize: 26}}>{fmt(totalRevenue)}</div>
                  <div className="crm-stat-sub">Gross sales & repairs size</div>
                </div>
              </>
            )}
          </div>

          {/* Bottom Grid */}
          <div className="crm-dash-grid">
            {/* Recent Customers Table */}
            <div className="crm-panel">
              <div className="crm-panel-header">
                <span className="crm-panel-title">Recent Tickets / Sales</span>
                <Link to="/customers" className="crm-panel-link">View All →</Link>
              </div>

              {loading ? (
                <div className="crm-spinner-center">
                  <div className="crm-spinner"></div>
                  <p>Loading...</p>
                </div>
              ) : recentCustomers.length === 0 ? (
                <div className="crm-empty">No jobs yet — create your first entry!</div>
              ) : (
                <div className="crm-table-wrapper">
                  <table className="crm-table">
                    <thead>
                      <tr>
                        <th>Customer / Phone</th>
                        <th>Device</th>
                        <th>Status</th>
                        <th>Price</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentCustomers.map((c) => (
                        <tr key={c._id}>
                          <td>
                            <span className="crm-customer-name">{c.name}</span>
                            <span className="crm-customer-email">{c.phone || "—"}</span>
                          </td>
                          <td>
                            <div style={{fontWeight: 600, color: '#e2e8f0'}}>{c.brand || ""} {c.model || "General"}</div>
                            <span className="crm-customer-email">{c.serviceType || "Repair"}</span>
                          </td>
                          <td>
                            <span className={`crm-badge ${getBadgeClass(c.status)}`}>{c.status}</span>
                          </td>
                          <td>{fmt(c.value)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Quick Insights */}
            <div className="crm-panel">
              <div className="crm-panel-header">
                <span className="crm-panel-title">Quick Insights</span>
              </div>

              <div className="crm-insight-card">
                <div className="crm-insight-icon" style={{background: 'rgba(99,102,241,0.1)'}}>
                  <svg fill="none" viewBox="0 0 24 24" stroke="#818cf8">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4>Pending Repair Jobs</h4>
                  <p>{pendingCount} devices are waiting for servicing. Keep technician turnaround high!</p>
                </div>
              </div>

              <div className="crm-insight-card">
                <div className="crm-insight-icon" style={{background: 'rgba(16,185,129,0.1)'}}>
                  <svg fill="none" viewBox="0 0 24 24" stroke="#10b981">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <div>
                  <h4>Completion Performance</h4>
                  <p>
                    {totalJobs > 0
                      ? `${(((customers.filter(c => c.status === 'Completed' || c.status === 'Delivered').length) / totalJobs) * 100).toFixed(0)}%`
                      : "0%"} of all registered device tickets have been successfully serviced & delivered.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}

export default Dashboard;