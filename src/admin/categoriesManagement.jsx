import React, { useState } from "react";
import "./categories.css";

function CategoriesManagement() {
  const [categories, setCategories] = useState([
    { id: 1, name: "Hazara Dresses" },
    { id: 2, name: "Chador" },
    { id: 3, name: "Hazara Trousers" },
    { id: 4, name: "Matching Sets" },
    { id: 5, name: "Custom Made" }
  ]);

  const [categoryName, setCategoryName] = useState("");
  const [editingId, setEditingId] = useState(null);

  // Add or Update Category
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!categoryName.trim()) {
      alert("Please enter category name");
      return;
    }

    if (editingId !== null) {
      setCategories(
        categories.map((category) =>
          category.id === editingId
            ? { ...category, name: categoryName.trim() }
            : category
        )
      );

      setEditingId(null);
    } else {
      const newCategory = {
        id: Date.now(),
        name: categoryName.trim()
      };

      setCategories([...categories, newCategory]);
    }

    setCategoryName("");
  };

  // Edit Category
  const handleEdit = (category) => {
    setCategoryName(category.name);
    setEditingId(category.id);
  };

  // Delete Category
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this category?"
    );

    if (confirmDelete) {
      setCategories(
        categories.filter((category) => category.id !== id)
      );

      if (editingId === id) {
        setEditingId(null);
        setCategoryName("");
      }
    }
  };

  return (
    <div className="categories-page">

      {/* Page Header */}
      <div className="categories-header">
        <div>
          <h1>Categories Management</h1>
          <p>Manage your Arya Heritage product categories</p>
        </div>

        <div className="category-total">
          <i className="bi bi-tags"></i>
          <div>
            <h3>{categories.length}</h3>
            <span>Total Categories</span>
          </div>
        </div>
      </div>

      {/* Add Category Form */}
      <div className="category-form-card">
        <h2>
          {editingId !== null ? "Edit Category" : "Add New Category"}
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="category-input-group">
            <label>Category Name *</label>

            <input
              type="text"
              placeholder="Enter category name"
              value={categoryName}
              onChange={(e) => setCategoryName(e.target.value)}
            />
          </div>

          <div className="category-form-actions">
            <button type="submit" className="category-submit-btn">
              <i className={`bi ${editingId !== null ? "bi-check-lg" : "bi-plus-lg"}`}></i>
              {editingId !== null ? "Update Category" : "Add Category"}
            </button>

            {editingId !== null && (
              <button
                type="button"
                className="category-cancel-btn"
                onClick={() => {
                  setEditingId(null);
                  setCategoryName("");
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Categories Table */}
      <div className="categories-table-card">
        <h2>All Categories</h2>

        <div className="categories-table-wrapper">
          <table className="categories-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Category Name</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {categories.length > 0 ? (
                categories.map((category, index) => (
                  <tr key={category.id}>
                    <td>{index + 1}</td>
                    <td>
                      <span className="category-name">
                        <i className="bi bi-tag"></i>
                        {category.name}
                      </span>
                    </td>

                    <td>
                      <div className="category-actions">
                        <button
                          className="category-edit-btn"
                          onClick={() => handleEdit(category)}
                          title="Edit"
                        >
                          <i className="bi bi-pencil-square"></i>
                        </button>

                        <button
                          className="category-delete-btn"
                          onClick={() => handleDelete(category.id)}
                          title="Delete"
                        >
                          <i className="bi bi-trash"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3" className="empty-categories">
                    No categories found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

export default CategoriesManagement;