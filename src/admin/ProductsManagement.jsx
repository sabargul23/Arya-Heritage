import React, { useState } from "react";
import "./products.css";

const initialProducts = [
  {
    id: 1,
    name: "Hazara Traditional Dress",
    category: "Traditional Dress",
    price: "2500",
    currency: "AFN",
    size: "M",
    color: "Burgundy",
    stock: 12,
    image: "",
  },
  {
    id: 2,
    name: "Hazara Trousers",
    category: "Hazara Trousers",
    price: "1200",
    currency: "AFN",
    size: "L",
    color: "Black",
    stock: 8,
    image: "",
  },
];

const emptyForm = {
  name: "",
  category: "Traditional Dress",
  price: "",
  currency: "AFN",
  size: "M",
  color: "",
  stock: "",
  image: "",
};

function ProductsManagement() {
  const [products, setProducts] = useState(initialProducts);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  

  // Handle form inputs
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Upload image from computer
  const handleImage = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image file.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image size must be less than 5 MB.");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setForm((prev) => ({
        ...prev,
        image: reader.result,
      }));
    };

    reader.readAsDataURL(file);
  };

  // Save new or edited product
  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.name.trim() ||
      !form.price ||
      !form.color.trim() ||
      form.stock === ""
    ) {
      alert("Please complete all required fields.");
      return;
    }

    const productData = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
    };

    if (editingId !== null) {
      setProducts((prev) =>
        prev.map((product) =>
          product.id === editingId
            ? { ...product, ...productData }
            : product
        )
      );
    } else {
      setProducts((prev) => [
        ...prev,
        {
          id: Date.now(),
          ...productData,
        },
      ]);
    }

    resetForm();
  };

  // Edit product
  const handleEdit = (product) => {
    setForm({
      name: product.name,
      category: product.category,
      price: String(product.price),
      currency: product.currency,
      size: product.size,
      color: product.color,
      stock: String(product.stock),
      image: product.image,
    });

    setEditingId(product.id);
    setShowForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Delete product
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (confirmDelete) {
      setProducts((prev) =>
        prev.filter((product) => product.id !== id)
      );
    }
  };

  // Reset form
  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
  };

  // Search products
  const filteredProducts = products.filter((product) =>
    `${product.name} ${product.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="products-page">

      {/* Page Header */}
      <div className="products-header">
        <div>
          <h1>Products Management</h1>
          <p>Manage your Arya Heritage collections</p>
        </div>

        <button
          className="add-product-btn"
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
        >
          <i className="bi bi-plus-lg"></i>
          Add New Product
        </button>
      </div>
      {selectedProduct && (
  <div className="product-modal-overlay">
    <div className="product-modal">

      <button
        className="modal-close"
        onClick={() => setSelectedProduct(null)}
      >
        <i className="bi bi-x-lg"></i>
      </button>

      <h2>Product Details</h2>

      <div className="product-details-content">
        <div className="details-image">
          {selectedProduct.image ? (
            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
            />
          ) : (
            <i className="bi bi-image"></i>
          )}
        </div>

        <div className="details-info">
          <h3>{selectedProduct.name}</h3>
          <p>Category: <span>{selectedProduct.category}</span></p>
          <p>Price: <span>{selectedProduct.price} {selectedProduct.currency}</span></p>
          <p>Size: <span>{selectedProduct.size}</span></p>
          <p>Color: <span>{selectedProduct.color}</span></p>
          <p>Stock: <span>{selectedProduct.stock}</span></p>
        </div>
      </div>

      <button
        className="modal-done-btn"
        onClick={() => setSelectedProduct(null)}
      >
        Close
      </button>

    </div>
  </div>
)}

      {/* Statistics */}
      <div className="product-summary">
 <div className="product-summary-card">
          <i className="bi bi-box-seam"></i>
          <div>
            <h3>{products.length}</h3>
            <p>Total Products</p>
          </div>
        </div>

        <div className="product-summary-card">
          <i className="bi bi-check-circle"></i>
          <div>
            <h3>
              {products.filter((p) => p.stock > 0).length}
            </h3>
            <p>In Stock</p>
          </div>
        </div>

        <div className="product-summary-card">
          <i className="bi bi-exclamation-circle"></i>
          <div>
            <h3>
              {products.filter((p) => p.stock === 0).length}
            </h3>
            <p>Out of Stock</p>
          </div>
        </div>

      </div>

      {/* Add / Edit Form */}
      {showForm && (
        <div className="product-form-card">

          <div className="product-form-heading">
            <div>
              <h2>
                {editingId !== null
                  ? "Edit Product"
                  : "Add New Product"}
              </h2>
              <p>Enter your product information below.</p>
            </div>

            <button
              className="close-form-btn"
              type="button"
              onClick={resetForm}
            >
              <i className="bi bi-x-lg"></i>
            </button>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="product-form-grid">

              <div className="product-field">
                <label>Product Name *</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter product name"
                  required
                />
              </div>

              <div className="product-field">
                <label>Category *</label>
                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                >
                  <option>Traditional Dress</option>
                  <option>Chador</option>
                  <option>Hazara Trousers</option>
                  <option>Matching Set</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="product-field">
                <label>Price *</label>
                <input
                  type="number"
                  name="price"
                  value={form.price}
                  onChange={handleChange}
                  placeholder="Enter price"
                  min="0"
                  step="0.01"
                  required
                />
              </div>

              <div className="product-field">
                <label>Currency</label>
                <select
                  name="currency"
                  value={form.currency}
                  onChange={handleChange}
                >
                  <option value="AFN">AFN - Afghani</option>
                  <option value="USD">USD - Dollar</option>
                </select>
              </div>

              <div className="product-field">
                <label>Size</label>
                <select
                  name="size"
                  value={form.size}
                  onChange={handleChange}
                >
                  <option value="S">Small (S)</option>
                  <option value="M">Medium (M)</option>
                  <option value="L">Large (L)</option>
                  <option value="XL">Extra Large (XL)</option>
                  <option value="Custom">Custom Size</option>
                </select>
              </div>

              <div className="product-field">
              <label>Color *</label>
                <input
                  type="text"
                  name="color"
                  value={form.color}
                  onChange={handleChange}
                  placeholder="e.g. Burgundy"
                  required
                />
              </div>

              <div className="product-field">
                <label>Stock Quantity *</label>
                <input
                  type="number"
                  name="stock"
                  value={form.stock}
                  onChange={handleChange}
                  placeholder="Available quantity"
                  min="0"
                  required
                />
              </div>

              {/* Image Upload */}
              <div className="product-field image-upload-field">
                <label>Product Image</label>

                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImage}
                />
                {products.image && (
  <div className="image-preview">
    <img
      src={products.image}
      alt="Product Preview"
    />

    <button
      type="button"
      className="remove-image-btn"
      onClick={() =>
        setProducts({
          ...products,
          image: ""
        })
      }
    >
      <i className="bi bi-trash"></i>
      Remove Image
    </button>
  </div>
       )}

                {form.image && (
                  <div className="image-preview">
                    <img
                      src={form.image}
                      alt="Product preview"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({
                          ...prev,
                          image: "",
                        }))
                      }
                    >
                      Remove Image
                    </button>
                  </div>
                )}
              </div>

            </div>

            <div className="product-form-actions">

              <button
                type="button"
                className="cancel-product-btn"
                onClick={resetForm}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="save-product-btn"
              >
                <i className="bi bi-check-lg"></i>
                {editingId !== null
                  ? "Update Product"
                  : "Save Product"}
              </button>

            </div>

          </form>
        </div>
      )}

      {/* Search */}
      <div className="products-search">
        <i className="bi bi-search"></i>

        <input
          type="search"
          placeholder="Search products by name or category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Products Table */}
      <div className="products-table-card">

        <div className="products-table-heading">
          <h2>All Products</h2>
          <span>{filteredProducts.length} Products</span>
        </div>

        <div className="products-table-scroll">

          <table className="products-table">

            <thead>
              <tr>
                <th>Image</th>
                <th>Product Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Size</th>
                <th>Color</th>
                <th>Stock</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {filteredProducts.map((product) => (

                <tr key={product.id}>

                  <td>
                    <div className="product-table-image">
                      {product.image ? (
                        <img
                          src={product.image}
                          alt={product.name}
                        />
                      ) : (
                        <i className="bi bi-image"></i>
                      )}
                    </div>
                  </td>

                  <td>{product.name}</td>
                  <td>{product.category}</td>

                  <td>
                    {product.price.toLocaleString()}{" "}
                    {product.currency}
                  </td>
                <td>{product.size}</td>
                  <td>{product.color}</td>

                  <td>
                    <span
                      className={
                        product.stock > 0
                          ? "stock-available"
                          : "stock-empty"
                      }
                    >
                      {product.stock}
                    </span>
                  </td>

                  <td>
                    <div className="product-actions">

                      <button
                        className="edit-product-btn"
                        title="Edit"
                        onClick={() => handleEdit(product)}
                      >
                        <i className="bi bi-pencil-square"></i>
                      </button>

                      <button
                        className="delete-product-btn"
                        title="Delete"
                        onClick={() => handleDelete(product.id)}
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                      <button
                      className="view-product-btn"
                      onClick={() => setSelectedProduct(product)}
                      title="View Details"
                       >
                      <i className="bi bi-eye"></i>
                     </button>

                    </div>
                  </td>

                </tr>

              ))}

              {filteredProducts.length === 0 && (
                <tr>
                  <td colSpan="8" className="empty-products">
                    No products found.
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

export default ProductsManagement;