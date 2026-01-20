import { useEffect, useState } from "react";
import api from "../../api/api";
import Modal from "../../components/admin/Addproduct";



interface Product {
  _id: string;
  name: string;
  price: number;
  quantity: number;
  category: string[];
}

/* ---------------- Component ---------------- */

const Product = () => {
  const initialForm = {
    name: "",
    price: "",
    quantity: "",
    category: "",
  };

  const [products, setProducts] = useState<Product[]>([]);
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  /* ---------------- Fetch Products ---------------- */

  const fetchProducts = async () => {
    try {
      const { data } = await api.get("/admin/products");
      setProducts(data.products || data);
    } catch {
      setError("Failed to load products");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  /* ---------------- Form Handling ---------------- */

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  /* ---------------- Add Product ---------------- */

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await api.post("/admin/product/new", {
        name: form.name,
        price: Number(form.price),
        quantity: Number(form.quantity),
        category: [form.category],
      });

      setForm(initialForm);
      setShowAddModal(false);
      fetchProducts();
    } catch {
      setError("Failed to add product");
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- Edit Product ---------------- */

  const openEditModal = (product: Product) => {
    setSelectedProduct(product);
    setForm({
      name: product.name,
      price: String(product.price),
      quantity: String(product.quantity),
      category: product.category[0] || "",
    });
    setShowEditModal(true);
  };

  const handleUpdateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProduct) return;

    setLoading(true);
    setError("");

    try {
      await api.put(`/admin/product/${selectedProduct._id}`, {
        name: form.name,
        price: Number(form.price),
        quantity: Number(form.quantity),
        category: [form.category],
      });

      setShowEditModal(false);
      setSelectedProduct(null);
      setForm(initialForm);
      fetchProducts();
    } catch {
      setError("Failed to update product");
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- Delete Product ---------------- */

  const deleteProduct = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;

    try {
      await api.delete(`/admin/product/${id}`);
      fetchProducts();
    } catch {
      setError("Failed to delete product");
    }
  };

  /* ---------------- UI ---------------- */

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold">Products</h1>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-blueColor text-white px-4 py-2 rounded"
        >
          + Add Product
        </button>
      </div>

      {error && <p className="text-red-500">{error}</p>}

      {/* Product Table */}
      <div className="bg-whiteColor p-6 rounded shadow">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b">
              <th>#</th>
              <th>Name</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {products.length ? (
              products.map((p, i) => (
                <tr key={p._id} className="border-b">
                  <td>{i + 1}</td>
                  <td>{p.name}</td>
                  <td>₹ {p.price}</td>
                  <td>{p.quantity}</td>
                  <td className="space-x-2">
                    <button
                      onClick={() => openEditModal(p)}
                      className="text-blue-600"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteProduct(p._id)}
                      className="text-red-600"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="text-center py-4 text-gray-500">
                  No products found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* ---------------- Add Modal ---------------- */}
      <Modal
        open={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Add Product"
      >
        <form onSubmit={handleAddProduct} className="grid grid-cols-1 gap-4">
          <input name="name" placeholder="Product Name" required value={form.name} onChange={handleChange} className="border p-2 rounded" />
          <input name="price" type="number" placeholder="Price" required value={form.price} onChange={handleChange} className="border p-2 rounded" />
          <input name="quantity" type="number" placeholder="Quantity" required value={form.quantity} onChange={handleChange} className="border p-2 rounded" />
          <input name="category" placeholder="Category ID" required value={form.category} onChange={handleChange} className="border p-2 rounded" />

          <button type="submit" disabled={loading} className="bg-blueColor text-white py-2 rounded">
            {loading ? "Saving..." : "Add Product"}
          </button>
        </form>
      </Modal>

      {/* ---------------- Edit Modal ---------------- */}
      <Modal
        open={showEditModal}
        onClose={() => setShowEditModal(false)}
        title="Edit Product"
      >
        <form onSubmit={handleUpdateProduct} className="grid grid-cols-1 gap-4">
          <input name="name" required value={form.name} onChange={handleChange} className="border p-2 rounded" />
          <input name="price" type="number" required value={form.price} onChange={handleChange} className="border p-2 rounded" />
          <input name="quantity" type="number" required value={form.quantity} onChange={handleChange} className="border p-2 rounded" />
          <input name="category" required value={form.category} onChange={handleChange} className="border p-2 rounded" />

          <button type="submit" disabled={loading} className="bg-blueColor text-white py-2 rounded">
            {loading ? "Updating..." : "Update Product"}
          </button>
        </form>
      </Modal>

    </div>
  );
};

export default Product;
