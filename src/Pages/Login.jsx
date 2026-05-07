import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [login, setLogin] = useState({
    email: "",
    password: "",
  });

  const handleLogin = () => {
    if (
      login.email === "" ||
      login.password === ""
    ) {
      alert("Enter all fields");
      return;
    }

    navigate("/home");
  };

  return (
    <div style={container}>
      <div style={box}>
        <h1>Welcome Back 🍦</h1>

        <input
          type="email"
          placeholder="Email"
          style={input}
          onChange={(e) =>
            setLogin({
              ...login,
              email: e.target.value,
            })
          }
        />

        <input
          type="password"
          placeholder="Password"
          style={input}
          onChange={(e) =>
            setLogin({
              ...login,
              password: e.target.value,
            })
          }
        />

        <button style={button} onClick={handleLogin}>
          Login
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

export default Login;
