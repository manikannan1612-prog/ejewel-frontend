import React, { useEffect, useState } from "react";
import axios from "axios";

const API = "https://ejewel-backend.onrender.com";

function AdminPanel() {
 
  const [price22k, setPrice22k] = useState("");
  const [price24k, setPrice24k] = useState("");


  const [product, setProduct] = useState({
    productName: "",
    productWeight: "",
    makingPercent: "",
    mainImage: "",
    description: "",
    category: "",
  });

  
  const [orders, setOrders] = useState([]);

  
  const fetchGoldRate = async () => {
    try {
      const res = await axios.get(`${API}/api/gold-rate`);
      setPrice22k(res.data.price22k);
      setPrice24k(res.data.price24k);
    } catch (err) {
      console.error("Failed to fetch gold rate", err);
    }
  };

  // all orders
  const fetchOrders = async () => {
    try {
      const res = await axios.get(`${API}/api/admin/orders`);
      setOrders(res.data);
    } catch (err) {
      console.error("Failed to fetch orders", err);
    }
  };

  useEffect(() => {
    fetchGoldRate();
    fetchOrders();
  }, []);


  const updateGoldRate = async () => {
    if (!price22k || !price24k) {
      alert("Please enter both 22K and 24K prices");
      return;
    }

    try {
      const res = await axios.put(`${API}/api/admin/update-gold-rate`, {
        price22k: Number(price22k),
        price24k: Number(price24k),
      });

      if (res.data.success) {
        alert("✅ Gold rate updated!");
        fetchGoldRate();
      } else {
        alert("Update failed");
      }
    } catch (err) {
      console.error("Update error:", err);
      alert(" Error updating gold rate");
    }
  };

  //  new product
  const addProduct = async () => {
    if (!product.productName || !product.productWeight || !product.category) {
      alert("Please fill Name, Weight, and Category");
      return;
    }

    try {
      await axios.post(`${API}/api/products`, product);
      alert("✅ Product added!");
      setProduct({
        productName: "",
        productWeight: "",
        makingPercent: "",
        mainImage: "",
        description: "",
        category: "",
      });
    } catch (err) {
      console.error("Failed to add product", err);
      alert("Error adding product");
    }
  };

  
  const container = {
    padding: "30px",
    fontFamily: "Georgia, serif",
    background: "linear-gradient(135deg, #0b1c2d, #122f4a, #1a3b2f)",
    minHeight: "100vh",
    color: "#fff",
  };

  const card = {
    background: "#1a2a3a",
    padding: "20px",
    borderRadius: "16px",
    marginBottom: "25px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
  };

  const input = {
    width: "100%",
    padding: "10px",
    marginBottom: "12px",
    borderRadius: "10px",
    border: "1px solid #d4af37",
    outline: "none",
    background: "#0b1c2d",
    color: "#f9f1d7",
  };

  const textarea = { ...input, minHeight: "70px" };

  const button = {
    padding: "10px 18px",
    borderRadius: "22px",
    border: "none",
    background: "linear-gradient(135deg, #d4af37, #f1d57a)",
    color: "#000",
    fontWeight: "600",
    cursor: "pointer",
    marginTop: "10px",
  };

  const table = {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "15px",
    color: "#fff",
  };

  const thTd = {
    border: "1px solid #d4af37",
    padding: "10px",
    textAlign: "center",
  };

  return (
    <div style={container}>
      <h2 style={{ color: "#d4af37", marginBottom: "25px" }}>
        Admin Control Panel
      </h2>

      <section style={card}>
        <h3 style={{ color: "#f1d57a" }}>Edit Gold Rate</h3>
        <div style={{ display: "flex", gap: "10px", marginTop: "12px" }}>
          <input
            placeholder="22K Price"
            value={price22k}
            onChange={(e) => setPrice22k(e.target.value)}
            style={input}
          />
          <input
            placeholder="24K Price"
            value={price24k}
            onChange={(e) => setPrice24k(e.target.value)}
            style={input}
          />
        </div>
        <button onClick={updateGoldRate} style={button}>
          Update Gold Rate
        </button>
      </section>

      
      <section style={card}>
        <h3 style={{ color: "#f1d57a" }}>Add Product</h3>

        <input
          placeholder="Product Name"
          value={product.productName}
          onChange={(e) =>
            setProduct({ ...product, productName: e.target.value })
          }
          style={input}
        />
        <input
          placeholder="Weight"
          value={product.productWeight}
          onChange={(e) =>
            setProduct({ ...product, productWeight: e.target.value })
          }
          style={input}
        />
        <input
          placeholder="Making %"
          value={product.makingPercent}
          onChange={(e) =>
            setProduct({ ...product, makingPercent: e.target.value })
          }
          style={input}
        />
        <input
          placeholder="Main Image URL"
          value={product.mainImage}
          onChange={(e) =>
            setProduct({ ...product, mainImage: e.target.value })
          }
          style={input}
        />
        <input
          placeholder="Category"
          value={product.category}
          onChange={(e) =>
            setProduct({ ...product, category: e.target.value })
          }
          style={input}
        />
        <textarea
          placeholder="Description"
          value={product.description}
          onChange={(e) =>
            setProduct({ ...product, description: e.target.value })
          }
          style={textarea}
        />
        <button onClick={addProduct} style={button}>
          Add Product
        </button>
      </section>

      {/* fetch orders */}
      <section style={card}>
        <h3 style={{ color: "#f1d57a" }}>Orders</h3>
        <div style={{ overflowX: "auto", marginTop: "12px" }}>
          <table style={table}>
            <thead>
              <tr>
                <th style={thTd}>Name</th>
                <th style={thTd}>Phone</th>
                <th style={thTd}>Product</th>
                <th style={thTd}>Weight</th>
                <th style={thTd}>Price</th>
                <th style={thTd}>Status</th>
                <th style={thTd}>Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o._id}>
                  <td style={thTd}>{o.customerName}</td>
                  <td style={thTd}>{o.customerPhone}</td>
                  <td style={thTd}>{o.productName}</td>
                  <td style={thTd}>{o.totalWeight}</td>
                  <td style={thTd}>{o.finalPrice}</td>
                  <td style={thTd}>{o.orderStatus}</td>
                  <td style={thTd}>{new Date(o.orderDate).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default AdminPanel;