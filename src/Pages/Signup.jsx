import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleSignup = () => {
    if (
      user.name === "" ||
      user.email === "" ||
      user.password === ""
    ) {
      alert("Please fill all fields");
      return;
    }

    navigate("/login");
  };

  return (
    <div style={container}>
      <div style={box}>
        <h1>Create Account 🍨</h1>

        <input
          type="text"
          placeholder="Username"
          style={input}
          onChange={(e) =>
            setUser({ ...user, name: e.target.value })
          }
        />

        <input
          type="email"
          placeholder="Email"
          style={input}
          onChange={(e) =>
            setUser({ ...user, email: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="Password"
          style={input}
          onChange={(e) =>
            setUser({ ...user, password: e.target.value })
          }
        />

        <button style={button} onClick={handleSignup}>
          Signup
        </button>
      </div>
    </div>
  );
};

const container = {
  height: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background:
    "linear-gradient(to right,#ffd6e7,#fff0f5)",
};

const box = {
  background: "white",
  padding: "40px",
  borderRadius: "20px",
  width: "350px",
  textAlign: "center",
};

const input = {
  width: "100%",
  padding: "12px",
  marginBottom: "15px",
};

const button = {
  width: "100%",
  padding: "12px",
  background: "#ff6fa5",
  color: "white",
  border: "none",
};

export default Signup;
