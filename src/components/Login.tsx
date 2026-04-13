import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

type User = {
  name: string;
  password: string;
};

export default function Login() {
  const [user, setUser] = useState<User>({
    name: "",
    password: "",
  });
  const [error, setError] = useState({
    name: "",
    password: "",
    other: "",
  });
  const auth = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUser((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleLogin = () => {
    setError({
      name: "",
      password: "",
      other: "",
    });
    if (auth?.login(user.name, user.password)) {
      navigate("/dashboard");
    } else {
      if (user.name.length === 0) {
        setError((prev) => ({ ...prev, name: "Name is required" }));
      }
      if (user.password.length === 0) {
        setError((prev) => ({ ...prev, password: "Password is required" }));
      } else {
        setError((prev) => ({ ...prev, other: "Invalid credentials" }));
      }
    }
  };

  return (
    <div style={{ margin: "auto" }}>
      <h2>Login</h2>
      {error.other.length !== 0 && (
        <p style={{ color: "red" }}>{error.other}</p>
      )}
      <div style={{}}>
        <label htmlFor="name">Name:</label>
        <input
          type="text"
          name="name"
          onChange={handleChange}
          value={user.name}
          style={{
            display: "block",
            width: "100%",
          }}
        />
        {error.name.length !== 0 && (
          <p style={{ color: "red" }}>{error.name}</p>
        )}
      </div>
      <div style={{ marginBottom: "10px" }}>
        <label htmlFor="password">Password:</label>
        <input
          type="password"
          name="password"
          onChange={handleChange}
          value={user.password}
          style={{
            display: "block",
            width: "100%",
          }}
        />
        {error.password.length !== 0 && (
          <p style={{ color: "red" }}>{error.password}</p>
        )}
      </div>
      <button onClick={handleLogin} style={{ padding: "10px 20px" }}>
        Login
      </button>
    </div>
  );
}
