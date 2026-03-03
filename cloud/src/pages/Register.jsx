import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "student",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    await axios.post("http://localhost:5000/register", form);
    alert("Registered Successfully");
    navigate("/");
  };

  return (
    <div className="container mt-5 col-md-4">
      <h2 className="mb-4">Register</h2>

      <form onSubmit={handleRegister}>
        <input
          className="form-control mb-3"
          name="name"
          placeholder="Name"
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          name="email"
          placeholder="Email"
          onChange={handleChange}
        />

        <input
          type="password"
          className="form-control mb-3"
          name="password"
          placeholder="Password"
          onChange={handleChange}
        />

        <select
          className="form-select mb-3"
          name="role"
          onChange={handleChange}
        >
          <option value="student">Student</option>
          <option value="instructor">Instructor</option>
        </select>

        <button className="btn btn-success w-100">Register</button>
      </form>

      <div className="mt-3">
        Already have account? <Link to="/">Login</Link>
      </div>
    </div>
  );
}

export default Register;
