import { useState, useEffect } from "react";
import axios from "axios";

function Schedule({ user }) {
  const [instructors, setInstructors] = useState([]);
  const [schedule, setSchedule] = useState("");
  const [instructor, setInstructor] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:5000/instructors")
      .then((res) => setInstructors(res.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.post("http://localhost:5000/consultations", {
      student_id: user.id,
      instructor_id: instructor,
      schedule,
    });

    alert("Consultation Scheduled");
    window.location.reload();
  };

  return (
    <div className="mb-4">
      <h4>Schedule Consultation</h4>

      <form onSubmit={handleSubmit}>
        <select
          className="form-select mb-2"
          onChange={(e) => setInstructor(e.target.value)}
        >
          <option>Select Instructor</option>
          {instructors.map((i) => (
            <option key={i.id} value={i.id}>
              {i.name}
            </option>
          ))}
        </select>

        <input
          type="datetime-local"
          className="form-control mb-2"
          onChange={(e) => setSchedule(e.target.value)}
        />

        <button className="btn btn-primary">Schedule</button>
      </form>
    </div>
  );
}

export default Schedule;
