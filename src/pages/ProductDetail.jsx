import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import axios from "axios";

const API = "https://ejewel-backend.onrender.com";

function ProductDetail() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [goldRate22k, setGoldRate22k] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const productRes = await axios.get(`${API}/api/products`);
        const selectedProduct = productRes.data.find(p => p._id === id);
        setProduct(selectedProduct);

        const goldRes = await axios.get(`${API}/api/gold-rate`);
        setGoldRate22k(goldRes.data.price22k);

        setLoading(false);
      } catch (err) {
        console.error("Failed to fetch product or gold rate:", err);
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  if (loading) {
    return (
      <h2 style={{ textAlign: "center", marginTop: "150px", color: "#D4AF37" }}>
        Loading...
      </h2>
    );
  }

  if (!product) {
    return (
      <h2 style={{ textAlign: "center", marginTop: "150px", color: "#D4AF37" }}>
        Product not found
      </h2>
    );
  }

  const goldPrice = product.productWeight * goldRate22k;
  const makingCharge = product.makingPercent
    ? (goldPrice * product.makingPercent) / 100
    : 0;
  const finalPrice = Math.round(goldPrice + makingCharge);

  const addToCart = () => {
    const order = {
      productId: product._id,
      productName: product.productName,
      weight: product.productWeight,
      price: finalPrice
    };

    localStorage.setItem("pendingOrder", JSON.stringify(order));
    navigate("/customerlogin");
  };

  return (
    <div
      style={{
        backgroundColor: "#ffffff",
        minHeight: "100vh",
        padding: "60px 20px"
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        
        <Link
          to="/"
          style={{
            color: "#D4AF37",
            fontWeight: "bold",
            textDecoration: "none",
            fontSize: "1.1rem"
          }}
        >
          ← Back to Collection
        </Link>

        <div
          style={{
            display: "flex",
            gap: "60px",
            marginTop: "40px",
            flexWrap: "wrap",
            background: "#ffffff",
            padding: "40px",
            borderRadius: "20px",
            boxShadow: "0 10px 40px rgba(0,0,0,0.08)"
          }}
        >
          
          <div
            style={{
              flex: 1,
              minWidth: "320px",
              height: "550px",
              background: "#f8f8f8",
              borderRadius: "20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 10px 30px rgba(0,0,0,0.05)"
            }}
          >
            <img
              src={product.mainImage}
              alt={product.productName}
              style={{
                width: "100%",
                height: "100%",
                maxWidth: "450px",
                objectFit: "contain",
                borderRadius: "20px",
                transition: "transform 0.3s ease"
              }}
              onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
              onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
            />
          </div>

          
          <div style={{ flex: 1, minWidth: "320px" }}>
            
            <h1
              style={{
                fontSize: "2.7rem",
                marginBottom: "15px",
                color: "#222"
              }}
            >
              {product.productName}
            </h1>

            <h2
              style={{
                fontSize: "2.2rem",
                marginBottom: "20px",
                fontWeight: "bold",
                color: "#D4AF37"
              }}
            >
              ₹ {finalPrice.toLocaleString("en-IN")}
            </h2>

            <div
              style={{
                background: "#fafafa",
                padding: "20px",
                borderRadius: "15px",
                marginBottom: "25px",
                border: "1px solid #eee"
              }}
            >
              <p style={{ fontSize: "1.1rem", marginBottom: "8px", color: "#444" }}>
                <b>Weight:</b> {product.productWeight} grams
              </p>
              <p style={{ fontSize: "1.1rem", marginBottom: "8px", color: "#444" }}>
                <b>Gold Rate (22K):</b> ₹{goldRate22k} / gram
              </p>
              {product.makingPercent && (
                <p style={{ fontSize: "1.1rem", color: "#444" }}>
                  <b>Making Charge:</b> {product.makingPercent}%
                </p>
              )}
            </div>

            {product.description && (
              <>
                <h3 style={{ marginBottom: "10px", color: "#222" }}>
                  Description
                </h3>
                <p style={{ lineHeight: "1.8", color: "#666" }}>
                  {product.description}
                </p>
              </>
            )}

            <button
              onClick={addToCart}
              style={{
                marginTop: "35px",
                background: "linear-gradient(to right, #D4AF37, #b8962e)",
                color: "white",
                padding: "15px 60px",
                border: "none",
                borderRadius: "30px",
                fontSize: "1.2rem",
                fontWeight: "bold",
                cursor: "pointer",
                boxShadow: "0 10px 25px rgba(212,175,55,0.3)",
                transition: "0.3s"
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.transform = "scale(1.05)")
              }
              onMouseOut={(e) =>
                (e.currentTarget.style.transform = "scale(1)")
              }
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;