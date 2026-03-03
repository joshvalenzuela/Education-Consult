import { useEffect, useState } from "react";
import axios from "axios";

function ConsultList({ user }) {
  const [consults, setConsults] = useState([]);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/consultations/${user.id}/${user.role}`)
      .then((res) => setConsults(res.data));
  }, []);

  return (
    <div>
      <h4>My Consultations</h4>

      <ul className="list-group">
        {consults.map((c) => (
          <li key={c.id} className="list-group-item">
            {user.role === "student"
              ? `Instructor: ${c.instructor_name}`
              : `Student: ${c.student_name}`}
            <br />
            {new Date(c.schedule).toLocaleString()}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ConsultList;
