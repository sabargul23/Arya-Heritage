import React from "react";
import { NavLink, Routes, Route, useLocation } from "react-router-dom";
import "./admin.css";
import ProductsManagement from "./ProductsManagement";
import CategoriesManagement from "./categoriesManagement";

function AdminLayout() {
  const location = useLocation();
  const stats = [
    {
      title: "Total Revenue",
      value: "$12,450",
      change: "+12.5%",
      icon: "bi-currency-dollar",
    },
    {
      title: "Total Orders",
      value: "248",
      change: "+8.2%",
      icon: "bi-bag-check",
    },
    {
      title: "Total Customers",
      value: "186",
      change: "+15.3%",
      icon: "bi-people",
    },
    {
      title: "Total Products",
      value: "96",
      change: "+4.5%",
      icon: "bi-box-seam",
    },
  ];

  const sales = [
    { day: "Mon", height: 45 },
    { day: "Tue", height: 65 },
    { day: "Wed", height: 50 },
    { day: "Thu", height: 85 },
    { day: "Fri", height: 60 },
    { day: "Sat", height: 95 },
    { day: "Sun", height: 75 },
  ];

  const orders = [
    {
      id: "#AR001",
      customer: "Amina",
      product: "Hazara Dress",
      amount: "$85",
      status: "Completed",
    },
    {
      id: "#AR002",
      customer: "Fatima",
      product: "Traditional Chador",
      amount: "$65",
      status: "Pending",
    },
    {
      id: "#AR003",
      customer: "Maryam",
      product: "Hazara Trousers",
      amount: "$45",
      status: "Processing",
    },
    {
      id: "#AR004",
      customer: "Zahra",
      product: "Matching Set",
      amount: "$120",
      status: "Completed",
    },
  ];

  return (
    <div className="admin-wrapper">

      {/* Sidebar */}
      <aside className="admin-sidebar">

        <div className="admin-brand">
          <h2>ARYA <span>HERITAGE</span></h2>
          <p>Admin Panel</p>
        </div>

        <nav className="admin-nav">

          <NavLink to="/admin" end className="admin-link">
            <i className="bi bi-grid"></i>
            <span>Dashboard</span>
          </NavLink>

          <NavLink to="/admin/products" className="admin-link">
            <i className="bi bi-box-seam"></i>
            <span>Products</span>
          </NavLink>

          <NavLink to="/admin/categories" className="admin-link">
            <i className="bi bi-tags"></i>
            <span>Categories</span>
          </NavLink>

          <NavLink to="/admin/orders" className="admin-link">
            <i className="bi bi-cart3"></i>
            <span>Orders</span>
          </NavLink>

          <NavLink to="/admin/customers" className="admin-link">
            <i className="bi bi-people"></i>
            <span>Customers</span>
          </NavLink>

          <NavLink to="/admin/settings" className="admin-link">
            <i className="bi bi-gear"></i>
            <span>Settings</span>
          </NavLink>

        </nav>

        <div className="admin-sidebar-bottom">
          <i className="bi bi-shield-check"></i>
          <span>Arya Heritage Admin</span>
        </div>

      </aside>

  {/* Main Content */}
  <main className="admin-main">
    <Routes>
      <Route
        path="/products"
        element={<ProductsManagement />}
      />
      <Route
        path="/categories"
        element={<CategoriesManagement />}
      />
      <Route
        path="/"
        element={
          <>
            <header className="admin-header">
              <div>
                <h1>Dashboard</h1>
                <p>Welcome back! Here's what's happening today.</p>
              </div>

              <div className="admin-profile">
                <div className="admin-notification">
                  <i className="bi bi-bell"></i>
                </div>

                <div className="admin-avatar">A</div>

                <div>
                  <h4>Admin</h4>
                  <span>Administrator</span>
                </div>
              </div>
            </header>

            {/* Statistics */}
            <section className="admin-stats">

              {stats.map((item, index) => (
                <div className="stat-card" key={index}>

                  <div className="stat-top">
                    <div className="stat-icon">
                      <i className={`bi bi-${item.icon}`}></i>
                    </div>

                    <span className="stat-change">
                      {item.change}
                    </span>
                  </div>

                  <h3>{item.value}</h3>
                  <p>{item.title}</p>

                </div>
              ))}

            </section>
            {/* Sales Chart */}
            <section className="admin-chart-card">

              <div className="section-heading">
                <div>
                  <h2>Sales Overview</h2>
                  <p>Your weekly sales performance</p>
                </div>

                <span className="chart-period">This Week</span>
              </div>

              <div className="sales-chart">

                <div className="chart-y-axis">
                  <span>$1000</span>
                  <span>$750</span>
                  <span>$500</span>
                  <span>$250</span>
                  <span>$0</span>
                </div>

                <div className="chart-content">

                  <div className="chart-grid">
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>

                  <div className="chart-bars">
                    {sales.map((item) => (
                      <div className="bar-item" key={item.day}>

                        <div className="bar-area">
                          <div
                            className="sales-bar"
                            style={{ height: `${item.height}%` }}
                          ></div>
                        </div>

                        <span>{item.day}</span>

                      </div>
                    ))}
                  </div>

                </div>

              </div>

            </section>

            {/* Recent Orders */}
            <section className="admin-orders-card">

              <div className="section-heading">
                <div>
                  <h2>Recent Orders</h2>
                  <p>Latest customer orders</p>
                </div>

                <button className="view-all-btn">
                  View All
                </button>
              </div>

              <div className="orders-table-wrapper">

                <table className="orders-table">

                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Customer</th>
                      <th>Product</th>
                      <th>Amount</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {orders.map((order) => (
                      <tr key={order.id}>
                        <td>{order.id}</td>
                        <td>{order.customer}</td>
                        <td>{order.product}</td>
                        <td>{order.amount}</td>
                        <td>
                          <span className={`order-status ${order.status.toLowerCase()}`}>
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>

                </table>

              </div>

            </section>

            <footer className="admin-footer">
              © 2026 Arya Heritage. All rights reserved.
            </footer>
          </>
        }
      />
    </Routes>
  </main>

    </div>
  );
}

export default AdminLayout;