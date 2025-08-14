import React from "react";
import "../styles/Dashboard.css"; 

const Dashboard = () => {
  return (
    <div className="dashboard-container">
      {/* Top Summary Cards */}
      <h1 className="dashboard-title">Test</h1>
      <div className="summary-row">
        <div className="summary-card">
          <div className="card shadow-card text-center">
            <div className="card-body">
              <p className="text-muted mb-small">Current Balance</p>
              <h4 className="fw-bold">ETB 0</h4>
            </div>
          </div>
        </div>
        <div className="summary-card">
          <div className="card shadow-card text-center">
            <div className="card-body">
              <p className="text-muted mb-small">Daily Earnings</p>
              <h4 className="fw-bold">ETB 0</h4>
            </div>
          </div>
        </div>
        <div className="summary-card">
          <div className="card shadow-card text-center">
            <div className="card-body">
              <p className="text-muted mb-small">Games Played</p>
              <h4 className="fw-bold">0</h4>
            </div>
          </div>
        </div>
      </div>

      {/* Game History Table */}
      <div className="card shadow-card">
        <div className="card-body">
          <div className="table-header">
            <h5 className="fw-bold">Game history</h5>
            <div className="button-group">
              <button className="btn btn-secondary btn-sm">
                <i className="bi bi-calendar"></i> From
              </button>
              <button className="btn btn-secondary btn-sm">
                <i className="bi bi-calendar"></i> To
              </button>
            </div>
          </div>
          <div className="table-responsive">
            <table className="table table-bordered table-hover align-middle text-center">
              <thead className="table-primary">
                <tr>
                  <th>Date ↑</th>
                  <th>Bet Amount $</th>
                  <th>Players #</th>
                  <th>Stake $</th>
                  <th>Cut %</th>
                  <th>Earnings $</th>
                  <th>Prize $</th>
                  <th>Winner #</th>
                </tr>
              </thead>
              <tbody>
                {/* Empty table body */}
              </tbody>
            </table>
          </div>

          {/* Pagination Footer */}
          <div className="pagination-footer">
            <div className="pagination-left">
              <span>Rows per page:</span>
              <select className="form-select-sm select-page">
                <option>10</option>
                <option>20</option>
                <option>50</option>
              </select>
            </div>
            <div className="pagination-right">
              <span>0–0 of 0</span>
              <button className="btn-link-small" disabled>
                <i className="bi bi-chevron-double-left"></i>
              </button>
              <button className="btn-link-small" disabled>
                <i className="bi bi-chevron-left"></i>
              </button>
              <button className="btn-link-small" disabled>
                <i className="bi bi-chevron-right"></i>
              </button>
              <button className="btn-link-small" disabled>
                <i className="bi bi-chevron-double-right"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
