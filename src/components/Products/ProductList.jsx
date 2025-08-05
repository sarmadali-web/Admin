import React, { useState } from "react";

const ProductList = () => {
  const [categories, setCategories] = useState(["Electronics", "Clothing"]);
  const [products, setProducts] = useState([]);
  const [categoryInput, setCategoryInput] = useState("");

  const [product, setProduct] = useState({
    name: "",
    images: "",
    price: "",
    desc: "",
    quantity: "",
    category: "",
  });

  const [editingId, setEditingId] = useState(null);

  // Add or update category
  const addCategory = (e) => {
    e.preventDefault();
    if (categoryInput.trim() && !categories.includes(categoryInput)) {
      setCategories((prev) => [...prev, categoryInput.trim()]);
      setCategoryInput("");
    }
  };

  // Handle product form change
  const handleProductChange = (e) => {
    const { name, value } = e.target;
    setProduct((prev) => ({ ...prev, [name]: value }));
  };

  // Add or update product
  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      // Update existing
      setProducts((prev) =>
        prev.map((p) => (p.id === editingId ? { ...product, id: editingId } : p))
      );
      setEditingId(null);
    } else {
      // Add new
      setProducts((prev) => [...prev, { ...product, id: Date.now() }]);
    }

    setProduct({
      name: "",
      images: "",
      price: "",
      desc: "",
      quantity: "",
      category: "",
    });
  };

  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const editProduct = (product) => {
    setProduct(product);
    setEditingId(product.id);
  };

  return (
    <div className="p-6 space-y-8 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold">Product Manager</h2>

      {/* Add Category */}
      <form onSubmit={addCategory} className="space-x-2">
        <input
          type="text"
          value={categoryInput}
          onChange={(e) => setCategoryInput(e.target.value)}
          placeholder="Add new category"
          className="border px-3 py-2"
        />
        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Add Category
        </button>
      </form>

      {/* Add / Edit Product */}
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          type="text"
          name="name"
          placeholder="Product Name"
          className="border px-3 py-2"
          value={product.name}
          onChange={handleProductChange}
          required
        />
        <input
          type="text"
          name="images"
          placeholder="Image URL"
          className="border px-3 py-2"
          value={product.images}
          onChange={handleProductChange}
          required
        />
        <input
          type="number"
          name="price"
          placeholder="Price"
          className="border px-3 py-2"
          value={product.price}
          onChange={handleProductChange}
          required
        />
        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          className="border px-3 py-2"
          value={product.quantity}
          onChange={handleProductChange}
          required
        />
        <textarea
          name="desc"
          placeholder="Description"
          className="border px-3 py-2 md:col-span-2"
          value={product.desc}
          onChange={handleProductChange}
          required
        />
        <select
          name="category"
          className="border px-3 py-2 md:col-span-2"
          value={product.category}
          onChange={handleProductChange}
          required
        >
          <option value="">Select Category</option>
          {categories.map((cat, idx) => (
            <option key={idx} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        <button
          type="submit"
          className={`${
            editingId ? "bg-yellow-500" : "bg-blue-600"
          } text-white px-4 py-2 rounded md:col-span-2`}
        >
          {editingId ? "Update Product" : "Add Product"}
        </button>
      </form>

      {/* Product List */}
      <div>
        <h3 className="text-xl font-semibold mb-2">Product List</h3>
        {products.length === 0 ? (
          <p className="text-gray-500">No products added yet.</p>
        ) : (
          <table className="w-full table-auto border">
            <thead>
              <tr className="bg-gray-100">
                <th className="border px-2 py-1">Image</th>
                <th className="border px-2 py-1">Name</th>
                <th className="border px-2 py-1">Price</th>
                <th className="border px-2 py-1">Category</th>
                <th className="border px-2 py-1">Quantity</th>
                <th className="border px-2 py-1">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="text-center">
                  <td className="border px-2 py-1">
                    <img src={p.images} alt={p.name} className="w-12 h-12 object-cover mx-auto" />
                  </td>
                  <td className="border px-2 py-1">{p.name}</td>
                  <td className="border px-2 py-1">Rs. {p.price}</td>
                  <td className="border px-2 py-1">{p.category}</td>
                  <td className="border px-2 py-1">{p.quantity}</td>
                  <td className="border px-2 py-1 space-x-2">
                    <button
                      className="bg-blue-500 text-white px-2 py-1 rounded"
                      onClick={() => editProduct(p)}
                    >
                      Edit
                    </button>
                    <button
                      className="bg-red-500 text-white px-2 py-1 rounded"
                      onClick={() => deleteProduct(p.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default ProductList;
