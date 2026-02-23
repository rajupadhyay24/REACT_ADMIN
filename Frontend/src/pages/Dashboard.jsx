import "./Dashboard.css";

import React from 'react';
import '././Dashboard.css';

const Dashboard = () => {
  return (
    <div className="dashboard">
      <div className="dashboard-grid">
        {/* Cards Section */}
        <div className="card widget">
          <div className="widget-header">
            <h2>Cards</h2>
            <button className="add-btn">+</button>
          </div>
          <div className="credit-card">
            <div className="card-balance">
              <div className="balance-label">Balance</div>
              <div className="balance-amount">$ 22,000</div>
            </div>
            <div className="card-number">**** **** **** 1234</div>
            <div className="card-footer">
              <div className="card-expiry">
                <div className="expiry-label">Expires</div>
                <div className="expiry-date">12/22</div>
              </div>
              <div className="card-logo">
                <div className="logo-circle red"></div>
                <div className="logo-circle yellow"></div>
              </div>
            </div>
          </div>
        </div>

        {/* All Transactions Section */}
        <div className="card widget">
          <div className="widget-header">
            <h2>All Transactions</h2>
            <button className="add-btn">+</button>
          </div>
          <div className="transactions-list">
            <div className="transaction-item">
              <div className="transaction-left">
                <div className="transaction-avatar">
                  <div className="avatar-circle"></div>
                </div>
                <div className="transaction-info">
                  <div className="transaction-name">Sarah Parker</div>
                  <div className="transaction-date">23/12/04</div>
                </div>
              </div>
              <div className="transaction-amount red">$ 22000</div>
            </div>
            <div className="transaction-item">
              <div className="transaction-left">
                <div className="transaction-avatar">
                  <div className="avatar-circle"></div>
                </div>
                <div className="transaction-info">
                  <div className="transaction-name">Kristine Carter</div>
                  <div className="transaction-date">23/07/21</div>
                </div>
              </div>
              <div className="transaction-amount red">$ 20000</div>
            </div>
            <div className="transaction-item">
              <div className="transaction-left">
                <div className="transaction-avatar">
                  <div className="avatar-circle"></div>
                </div>
                <div className="transaction-info">
                  <div className="transaction-name">Irene Doe</div>
                  <div className="transaction-date">23/08/25</div>
                </div>
              </div>
              <div className="transaction-amount red">$ 30000</div>
            </div>
          </div>
        </div>

        {/* Report Section */}
        <div className="card widget">
          <div className="widget-header">
            <h2>Report</h2>
            <button className="add-btn">+</button>
          </div>
          <div className="chart-container">
            <div className="chart-y-axis">
              <div className="y-label">100</div>
              <div className="y-label">75</div>
              <div className="y-label">50</div>
              <div className="y-label">25</div>
              <div className="y-label">0</div>
            </div>
            <div className="chart-bars">
              <div className="bar-wrapper">
                <div className="bar" style={{height: '55%'}}></div>
                <div className="bar-label">Jan</div>
              </div>
              <div className="bar-wrapper">
                <div className="bar" style={{height: '65%'}}></div>
                <div className="bar-label">Jan</div>
              </div>
              <div className="bar-wrapper">
                <div className="bar" style={{height: '60%'}}></div>
                <div className="bar-label">Jan</div>
              </div>
              <div className="bar-wrapper">
                <div className="bar" style={{height: '70%'}}></div>
                <div className="bar-label">Jan</div>
              </div>
              <div className="bar-wrapper">
                <div className="bar" style={{height: '75%'}}></div>
                <div className="bar-label">Jan</div>
              </div>
            </div>
          </div>
        </div>

        {/* Budget Section */}
        <div className="card widget">
          <div className="widget-header">
            <h2>Budget</h2>
            <button className="add-btn">+</button>
          </div>
          <div className="budget-content">
            <div className="budget-header">
              <div className="budget-label">Cash</div>
              <div className="budget-amount">$ 100,000</div>
            </div>
            <div className="budget-items">
              <div className="budget-item">
                <div className="budget-item-left">
                  <span className="check-icon">✓</span>
                  <div className="budget-item-info">
                    <div className="budget-item-name">Subscriptions</div>
                    <div className="budget-item-status">Automated</div>
                  </div>
                </div>
                <div className="budget-item-amount">$ 22000</div>
              </div>
              <div className="budget-item">
                <div className="budget-item-left">
                  <span className="check-icon">✓</span>
                  <div className="budget-item-info">
                    <div className="budget-item-name">Loan Payment</div>
                    <div className="budget-item-status">Automated</div>
                  </div>
                </div>
                <div className="budget-item-amount">$ 16000</div>
              </div>
              <div className="budget-item">
                <div className="budget-item-left">
                  <span className="check-icon">✓</span>
                  <div className="budget-item-info">
                    <div className="budget-item-name">Foodstuff</div>
                    <div className="budget-item-status">Automated</div>
                  </div>
                </div>
                <div className="budget-item-amount">$ 20000</div>
              </div>
            </div>
          </div>
        </div>

        {/* Subscriptions Section */}
        <div className="card widget">
          <div className="widget-header">
            <h2>Subscriptions</h2>
            <button className="add-btn">+</button>
          </div>
          <div className="subscriptions-list">
            <div className="subscription-item">
              <div className="subscription-icon">🔔</div>
              <div className="subscription-info">
                <div className="subscription-name">LinkedIn</div>
                <div className="subscription-due">due 23/12/04</div>
              </div>
              <div className="subscription-amount">$ 20000</div>
            </div>
            <div className="subscription-item">
              <div className="subscription-icon">🔔</div>
              <div className="subscription-info">
                <div className="subscription-name">Netflix</div>
                <div className="subscription-due">due 23/12/10</div>
              </div>
              <div className="subscription-amount">$ 5000</div>
            </div>
            <div className="subscription-item">
              <div className="subscription-icon">🔔</div>
              <div className="subscription-info">
                <div className="subscription-name">DSTV</div>
                <div className="subscription-due">due 23/12/22</div>
              </div>
              <div className="subscription-amount">$ 2000</div>
            </div>
          </div>
        </div>

        {/* Loans Section */}
        <div className="card widget">
          <div className="widget-header">
            <h2>Loans</h2>
            <button className="add-btn">+</button>
          </div>
          <div className="loans-content">
            <div className="progress-circle">
              <svg width="180" height="180" viewBox="0 0 180 180">
                <circle cx="90" cy="90" r="70" fill="none" stroke="#2d2d2d" strokeWidth="20"/>
                <circle cx="90" cy="90" r="70" fill="none" stroke="#ff8c42" strokeWidth="20" 
                  strokeDasharray="439.6" strokeDashoffset="219.8" 
                  transform="rotate(-90 90 90)"/>
              </svg>
              <div className="progress-text">50%</div>
            </div>
            <div className="loans-info">
              <div className="loan-detail">
                <div className="loan-label">Savings Target</div>
                <div className="loan-value">$ 500,000</div>
              </div>
              <div className="loan-detail">
                <div className="loan-label">Target Reached</div>
                <div className="loan-value">$ 250,000</div>
              </div>
            </div>
          </div>
        </div>

        {/* Savings Section */}
        <div className="card widget">
          <div className="widget-header">
            <h2>Savings</h2>
            <button className="add-btn">+</button>
          </div>
        </div>

        {/* Financial Advice Section */}
        <div className="card widget">
          <div className="widget-header">
            <h2>Financial Advice</h2>
            <button className="add-btn">+</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
