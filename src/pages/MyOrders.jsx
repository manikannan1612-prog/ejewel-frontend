import { useEffect, useState } from "react";
import axios from "axios";

const API = "https://ejewel-backend.onrender.com";

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  
  const [showAnimation, setShowAnimation] = useState(
    localStorage.getItem("placeOrderNow") === "true"
  );

  const customer = JSON.parse(localStorage.getItem("customer"));

  
  useEffect(() => {
    if (!customer?.customerPhone) return;

    const fetchOrders = async () => {
      try {
        const res = await axios.get(`${API}/api/orders/${customer.customerPhone}`);
        setOrders(res.data);
      } catch (err) {
        console.error("Failed to fetch orders:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [customer]);

  
  useEffect(() => {
    if (showAnimation) {
      localStorage.setItem("placeOrderNow", "false");
    }
  }, [showAnimation]);

  if (loading) {
    return <h2 style={{ textAlign: "center" }}>Loading...</h2>;
  }

  const latestOrder = orders[0];

  return (
    <div style={{ maxWidth: "900px", margin: "40px auto", padding: "0 20px" }}>
      
      {latestOrder && showAnimation && (
        <>
          
          <div
            style={{
              background: "linear-gradient(135deg, #0b1c2d, #122f4a, #1a3b2f)",
              color: "#D4AF37",
              padding: "22px",
              borderRadius: "16px",
              marginBottom: "25px",
              animation: "slideDown 0.6s ease",
            }}
          >
            <h3>🎉 Order Placed Successfully</h3>
            <p style={{ color: "#f1e6b8" }}>
              Our executive will reach out to you shortly for further customization and details.
            </p>
          </div>

          
          <div
            style={{
              background: "#fffdf7",
              border: "1px solid #e6d08a",
              padding: "22px",
              borderRadius: "18px",
              marginBottom: "35px",
              animation: "slideDown 0.6s ease",
            }}
          >
            <h3 style={{ color: "#7a5c00" }}>Current Order</h3>
            <p><b>{latestOrder.productName}</b></p>
            <p>Weight: {latestOrder.totalWeight} g</p>
            <p><b>Price:</b> ₹{latestOrder.finalPrice}</p>
            <p style={{ fontSize: "0.85rem", color: "#666" }}>
              {new Date(latestOrder.orderDate).toLocaleString()}
            </p>
          </div>
        </>
      )}

      
      <h2>My Orders</h2>
      <p style={{ marginBottom: "20px" }}>
        <b>{customer.customerName}</b> — {customer.customerPhone}
      </p>

      {orders.length === 0 && <p>No orders found</p>}

      {orders.map((o) => (
        <div
          key={o._id}
          style={{
            border: "1px solid #ddd",
            padding: "15px",
            marginTop: "15px",
            borderRadius: "10px",
            background: "#fff",
          }}
        >
          <p><b>{o.productName}</b></p>
          <p>Weight: {o.totalWeight} g</p>
          <p>Price: ₹{o.finalPrice}</p>
          <p style={{ fontSize: "0.85rem", color: "#666" }}>
            {new Date(o.orderDate).toLocaleString()}
          </p>
        </div>
      ))}

      <style>
        {`
          @keyframes slideDown {
            from { opacity: 0; transform: translateY(-15px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>
    </div>
  );
}

export default MyOrders;