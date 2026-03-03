import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function CustomerAuth() {
  const navigate = useNavigate();

  const [customer, setCustomer] = useState(null);
  const [page, setPage] = useState("login");

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [password, setPassword] = useState("");
  const [city, setCity] = useState("");

  const [signupSuccess, setSignupSuccess] = useState(false);

  
  const [redirected, setRedirected] = useState(false);

  
  useEffect(() => {
    const saved = localStorage.getItem("customer");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.customerPhone) setCustomer(parsed);
      } catch {
        localStorage.removeItem("customer");
      }
    }
  }, []);

  // login
  const login = async () => {
    try {
      const res = await axios.post(
        "https://ejewel-backend.onrender.com/api/customer/login",
        { customerPhone, password }
      );

      if (res.data.success) {
        localStorage.setItem("customer", JSON.stringify(res.data.customer));
        setCustomer(res.data.customer);

      
        if (!redirected) {
          setRedirected(true);
          navigate("/");
        }
      }
    } catch {
      alert("Wrong phone or password");
    }
  };

  // signup
  const signup = async () => {
    try {
      const res = await axios.post(
        "https://ejewel-backend.onrender.com/api/customer/signup",
        { customerName, customerPhone, password, city }
      );

      localStorage.setItem("customer", JSON.stringify(res.data.customer));

      setSignupSuccess(true);
      setTimeout(() => {
        setSignupSuccess(false);
        setPage("login");
      }, 2000);
    } catch (err) {
      if (err.response?.status === 409) {
        alert("Phone already exists. Logged in.");
        localStorage.setItem(
          "customer",
          JSON.stringify(err.response.data.customer)
        );
        setCustomer(err.response.data.customer);
      } else {
        alert("Signup failed");
      }
    }
  };

  
  const logout = () => {
    localStorage.removeItem("customer");
    setCustomer(null);
    setPage("login");
  };

  
  const wrapperStyle = {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background:
      "linear-gradient(135deg, #0b1c2d 0%, #122f4a 60%, #1a3b2f 100%)",
    position: "relative",
  };

  const cardStyle = {
    width: "420px",
    padding: "40px",
    borderRadius: "22px",
    background: "#fffdf9",
    boxShadow: "0 25px 60px rgba(0,0,0,0.35)",
    border: "1px solid #eadfb5",
  };

  const inputStyle = {
    width: "100%",
    padding: "14px 16px",
    marginBottom: "16px",
    fontSize: "1rem",
    borderRadius: "10px",
    border: "1px solid #d6c37a",
    outline: "none",
  };

  const buttonStyle = {
    width: "100%",
    padding: "14px",
    borderRadius: "30px",
    border: "none",
    cursor: "pointer",
    fontWeight: "700",
    fontSize: "1rem",
    background: "linear-gradient(135deg, #d4af37, #f1d57a)",
    color: "#000",
    marginTop: "10px",
  };

  const continueShoppingStyle = {
    position: "absolute",
    top: "20px",
    left: "20px",
    padding: "10px 18px",
    borderRadius: "22px",
    border: "none",
    background: "linear-gradient(135deg, #d4af37, #f1d57a)",
    color: "#000",
    fontWeight: 700,
    cursor: "pointer",
  };

 
  if (customer) {
    return (
      <div style={wrapperStyle}>
       
        <button
          style={continueShoppingStyle}
          onClick={() => navigate("/")}
        >
          Continue Shopping
        </button>

        <div style={cardStyle}>
          <h2 style={{ color: "#7a5c00", marginBottom: "20px" }}>
            Welcome {customer.customerName}
          </h2>

          <p><b>Phone:</b> {customer.customerPhone}</p>
          <p><b>City:</b> {customer.city}</p>
          <p><b>Joined:</b> {customer.joinedDate}</p>

          <button style={buttonStyle} onClick={logout}>
            Logout
          </button>

          <div style={{ marginTop: "25px", display: "flex", gap: "15px" }}>
           
            <button
              style={{ ...buttonStyle, flex: 1 }}
              onClick={async () => {
                const pendingOrder = JSON.parse(
                  localStorage.getItem("pendingOrder")
                );
                if (!pendingOrder) {
                  alert("Add a product to cart first!");
                  return;
                }

                try {
                  await axios.post(
                    "https://ejewel-backend.onrender.com/api/orders/create",
                    {
                      customerName: customer.customerName,
                      customerPhone: customer.customerPhone,
                      productName: pendingOrder.productName,
                      totalWeight: pendingOrder.weight,
                      finalPrice: pendingOrder.price,
                      orderDate: new Date(),
                    }
                  );

                  localStorage.removeItem("pendingOrder");
                  localStorage.setItem("placeOrderNow", "true");

                  navigate("/my-orders");
                } catch (err) {
                  alert("Failed to place order. Try again.");
                  console.error(err);
                }
              }}
            >
              Place Order
            </button>

            <button
              style={{ ...buttonStyle, flex: 1 }}
              onClick={() => navigate("/my-orders")}
            >
              My Orders
            </button>
          </div>
        </div>
      </div>
    );
  }

  // signup
  if (page === "signup") {
    return (
      <div style={wrapperStyle}>
        <div style={cardStyle}>
          <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
            Create Account
          </h2>

          {signupSuccess && (
            <p
              style={{
                textAlign: "center",
                color: "#2e7d32",
                fontWeight: "600",
                marginBottom: "15px",
              }}
            >
              Account created successfully. Login with your credentials to continue.
            </p>
          )}

          <input
            style={inputStyle}
            placeholder="Name"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
          />
          <input
            style={inputStyle}
            placeholder="Phone"
            value={customerPhone}
            onChange={(e) => setCustomerPhone(e.target.value)}
          />
          <input
            style={inputStyle}
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <input
            style={inputStyle}
            placeholder="City"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />

          <button style={buttonStyle} onClick={signup}>
            Sign Up
          </button>

          <p
            style={{
              marginTop: "18px",
              textAlign: "center",
              cursor: "pointer",
              color: "#7a5c00",
            }}
            onClick={() => setPage("login")}
          >
            Already have an account? Login
          </p>
        </div>
      </div>
    );
  }

  // login
  return (
    <div style={wrapperStyle}>
      <div style={cardStyle}>
        <h2 style={{ textAlign: "center", marginBottom: "25px" }}>
          Customer Login
        </h2>

        <input
          style={inputStyle}
          placeholder="Phone"
          value={customerPhone}
          onChange={(e) => setCustomerPhone(e.target.value)}
        />
        <input
          style={inputStyle}
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button style={buttonStyle} onClick={login}>
          Login
        </button>

        <p
          style={{
            marginTop: "18px",
            textAlign: "center",
            cursor: "pointer",
            color: "#7a5c00",
          }}
          onClick={() => setPage("signup")}
        >
          New user? Sign up
        </p>
      </div>
    </div>
  );
}

export default CustomerAuth;