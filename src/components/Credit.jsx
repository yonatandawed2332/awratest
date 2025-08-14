// src/components/Credit.jsx
import React from "react";
import { PlusCircle, DollarSign, ArrowUpRight, CreditCard } from "lucide-react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/Credit.css";

const Credit = () => {
  return (
  <div className="credit-container">
    <div className="container py-4">
      <h1 className="credit-title">Credit</h1>

      {/* Summary Cards */}
      <div className="row g-4">
        <div className="col-md-3">
          <div className="card credit-card">
            <div className="card-body">
              <div className="icon text-primary">
                <CreditCard size={24} />
              </div>
              <h5 className="card-title">ETB 0</h5>
              <p className="card-text text-muted">Available Credit</p>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card credit-card">
            <div className="card-body">
              <div className="icon text-success">
                <DollarSign size={24} />
              </div>
              <h5 className="card-title">ETB 2,982.00</h5>
              <p className="card-text text-muted">Cash Earned</p>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card credit-card">
            <div className="card-body">
              <div className="icon text-danger">
                <ArrowUpRight size={24} />
              </div>
              <h5 className="card-title">ETB 596.40</h5>
              <p className="card-text text-muted">Cash Paid</p>
            </div>
          </div>
        </div>

        <div className="col-md-3 d-flex align-items-center justify-content-end">
          <button className="btn btn-outline-primary buy-credit-btn">
            <PlusCircle size={20} /> Buy Credit
          </button>
        </div>
      </div>

      {/* Credit History Table */}
      <div className="card credit-history-card">
        <div className="card-header bg-primary text-white">
          Credit History
        </div>
        <div className="table-responsive">
          <table className="table mb-0">
            <thead className="table-light">
              <tr>
                <th>Date ↑</th>
                <th>Percent</th>
                <th>Credit Amount</th>
                <th>Cash Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan="4" className="table-empty">
                  No credit history available.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
  );
};

export default Credit;
