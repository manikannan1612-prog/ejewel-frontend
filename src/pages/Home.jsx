import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { FaHome, FaUser, FaInfoCircle } from "react-icons/fa";

const Home = () => {
  const [rates, setRates] = useState({ p22: 0, p24: 0 });
  const [products, setProducts] = useState([]);
  const [heroIndex, setHeroIndex] = useState(0);

  const location = useLocation();
  const navigate = useNavigate();

  //fetching
  useEffect(() => {
    axios
      .get("https://ejewel-backend.onrender.com/api/gold-rate")
      .then((res) =>
        setRates({
          p22: res.data.price22k,
          p24: res.data.price24k,
        })
      )
      .catch((err) => console.error("Failed to fetch gold rates:", err));
  }, []);

  
  useEffect(() => {
    axios
      .get("https://ejewel-backend.onrender.com/api/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error("Failed to fetch products:", err));
  }, []);

  //carousele
  useEffect(() => {
    if (!products.length) return;

    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % products.length);
    }, 4500);

    return () => clearInterval(timer);
  }, [products]);

  // price
  const calculatePrice = (p) => {
    const goldPrice = p.productWeight * rates.p22;
    const makingCharge = p.makingPercent
      ? (goldPrice * p.makingPercent) / 100
      : 0;
    return Math.round(goldPrice + makingCharge);
  };

  return (
    <div style={{ display: "flex" }}>
      
      <aside
        style={{
          width: "220px",
          minHeight: "100vh",
          position: "fixed",
          top: 0,
          bottom: 0,
          padding: "35px 20px",
          background:
            "linear-gradient(135deg, #0b1c2d 0%, #122f4a 60%, #1a3b2f 100%)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        
        <div>
          <h2
            style={{
              color: "#D4AF37",
              textAlign: "center",
              marginBottom: "40px",
            }}
          >
            Aurelith Crafity
          </h2>

          <NavLink to="/" label="Home" icon={<FaHome />} location={location} />
          <NavLink
            to="/customerlogin"
            label="Profile"
            icon={<FaUser />}
            location={location}
          />
          <NavLink
            to="/aboutus"
            label="About Us"
            icon={<FaInfoCircle />}
            location={location}
          />
        </div>

        
        <div
          style={{
            color: "#D4AF37",
            fontSize: "0.85rem",
            marginBottom: "40px",
          }}
        >
          © Aurelith Crafity. All Rights Reserved.
        </div>
      </aside>

      
      <main
        style={{
          marginLeft: "220px",
          padding: "30px 50px",
          width: "100%",
          background: "#fafafa",
        }}
      >
        
        <div style={{ textAlign: "center", marginBottom: "45px" }}>
          <h1
            style={{
              fontSize: "2.8rem",
              fontFamily: "Georgia, serif",
              letterSpacing: "3px",
              color: "#D4AF37",
              marginBottom: "8px",
            }}
          >
            Aurelith Crafity
          </h1>
          <p style={{ color: "#D4AF37", fontSize: "1.1rem" }}>
            Handcrafted Gold Jewellery for Timeless Elegance
          </p>
        </div>

        
        {products.length > 0 && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1.2fr 1fr",
              borderRadius: "24px",
              padding: "32px",
              marginBottom: "45px",
              background:
                "linear-gradient(135deg, #0b1c2d 0%, #122f4a 60%, #1a3b2f 100%)",
              boxShadow: "0 18px 45px rgba(0,0,0,0.25)",
            }}
          >
            <div>
              <p style={{ color: "#D4AF37", marginBottom: "8px" }}>
                Featured Jewellery
              </p>

              <h1
                style={{
                  fontSize: "2.2rem",
                  marginBottom: "12px",
                  fontFamily: "'Times New Roman', serif",
                  color: "#fff",
                }}
              >
                {products[heroIndex].productName}
              </h1>

              <p style={{ color: "#e6e6e6", marginBottom: "22px" }}>
                {products[heroIndex].productWeight} g · Pure 22K Gold
              </p>

              <button
                onClick={() =>
                  navigate(`/product/${products[heroIndex]._id}`)
                }
                style={{
                  padding: "14px 42px",
                  background: "linear-gradient(135deg, #d4af37, #f1d57a)",
                  color: "#000",
                  border: "none",
                  borderRadius: "30px",
                  fontWeight: "700",
                  cursor: "pointer",
                }}
              >
                View Product
              </button>
            </div>

            <div style={{ display: "flex", justifyContent: "center" }}>
              <img
                src={products[heroIndex].mainImage}
                alt=""
                style={{ height: "260px", objectFit: "contain" }}
              />
            </div>
          </div>
        )}

      
        <div style={{ display: "flex", gap: "25px", marginBottom: "45px" }}>
          <GoldCard title="22K Gold" value={rates.p22} />
          <GoldCard title="24K Gold" value={rates.p24} />
        </div>

      
        <h2 style={{ marginBottom: "20px" }}>Our Collection</h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
            gap: "30px",
          }}
        >
          {products.map((p) => {
            const price = calculatePrice(p);
            return (
              <div
                key={p._id}
                onClick={() => navigate(`/product/${p._id}`)}
                style={{
                  background: "#fffdf9",
                  borderRadius: "20px",
                  padding: "22px",
                  cursor: "pointer",
                  border: "1px solid #eadfb5",
                  boxShadow: "0 10px 28px rgba(0,0,0,0.08)",
                }}
              >
                <img
                  src={p.mainImage}
                  alt=""
                  style={{
                    width: "100%",
                    height: "180px",
                    objectFit: "contain",
                    marginBottom: "15px",
                  }}
                />
                <h3 style={{ marginBottom: "6px" }}>{p.productName}</h3>
                <p style={{ color: "#666", marginBottom: "6px" }}>
                  {p.productWeight} grams · 22K Gold
                </p>
                <p
                  style={{
                    fontSize: "1.25rem",
                    fontWeight: "700",
                    color: "#D4AF37",
                  }}
                >
                  ₹ {price.toLocaleString("en-IN")}
                </p>
              </div>
            );
          })}
        </div>

        
        <div
          style={{
            marginTop: "60px",
            paddingTop: "30px",
            borderTop: "1px solid #ddd",
            textAlign: "right",
            color: "#555",
            fontSize: "0.9rem",
            lineHeight: "1.6",
          }}
        >
          <div>Contact Us</div>
          <div>📞 +91 7904633308</div>
          <div>✉ aurelithcrafity@example.com</div>
          <div>
            7/8 Kansamettu Street,<br />
            South Masi Street, Madurai-1
          </div>
        </div>
      </main>
    </div>
  );
};

const NavLink = ({ to, label, icon, location }) => {
  const active = location.pathname === to;
  return (
    <Link
      to={to}
      style={{
        display: "flex",
        gap: "10px",
        padding: "12px 18px",
        marginBottom: "10px",
        borderRadius: "10px",
        color: active ? "#000" : "#D4AF37",
        background: active ? "#D4AF37" : "transparent",
        textDecoration: "none",
      }}
    >
      {icon} {label}
    </Link>
  );
};

const GoldCard = ({ title, value }) => (
  <div
    style={{
      flex: 1,
      background: "linear-gradient(135deg, #fffaf0, #f7e7b4)",
      padding: "28px",
      borderRadius: "20px",
      boxShadow: "0 12px 30px rgba(0,0,0,0.1)",
      border: "1px solid #e6d08a",
    }}
  >
    <h3 style={{ marginBottom: "8px", color: "#7a5c00" }}>{title}</h3>
    <p style={{ fontSize: "1.5rem", fontWeight: "700" }}>₹{value}</p>
  </div>
);

export default Home;