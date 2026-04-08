import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      login(form.username, form.password);
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "100px auto", padding: "0 24px" }}>
      <h1 style={{ fontFamily: "Playfair Display", marginBottom: 32 }}>
        Sign In
      </h1>
      {error && <p style={{ color: "red", marginBottom: 16 }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Username"
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
          style={{
            display: "block",
            width: "100%",
            padding: 12,
            marginBottom: 12,
            border: "1px solid #ccc",
            borderRadius: 4,
          }}
        />
        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          style={{
            display: "block",
            width: "100%",
            padding: 12,
            marginBottom: 20,
            border: "1px solid #ccc",
            borderRadius: 4,
          }}
        />
        <button
          type="submit"
          style={{
            width: "100%",
            padding: 14,
            background: "#1b2a4a",
            color: "white",
            border: "none",
            borderRadius: 4,
            fontWeight: 600,
            letterSpacing: "0.08em",
            cursor: "pointer",
          }}
        >
          LOGIN
        </button>
      </form>
      <p style={{ marginTop: 16, fontSize: 13, color: "#888" }}>
        Demo: username <strong>admin</strong> / password{" "}
        <strong>admin123</strong>
      </p>
    </div>
  );
}
