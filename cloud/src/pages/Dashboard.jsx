import Schedule from "../components/Schedule";
import ConsultList from "../components/ConsultList";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    navigate("/");
    return null;
  }

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between">
        <h3>
          Welcome {user.name} ({user.role})
        </h3>
        <button className="btn btn-danger" onClick={logout}>
          Logout
        </button>
      </div>

      <hr />

      {user.role === "student" && <Schedule user={user} />}

      <ConsultList user={user} />
    </div>
  );
}

export default Dashboard;
