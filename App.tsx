import React, { useState } from "react";
import "./App.tsx";

function App() {
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [status, setStatus] = useState("Pending");
  const [filter, setFilter] = useState("All");

  const [assignments, setAssignments] = useState([]);

  const addAssignment = () => {
    if (!title || !subject || !dueDate) {
      alert("Fill all fields");
      return;
    }

    const newAssignment = {
      title,
      subject,
      dueDate,
      status,
    };

    setAssignments([...assignments, newAssignment]);

    setTitle("");
    setSubject("");
    setDueDate("");
    setStatus("Pending");
  };

  const filteredAssignments =
    filter === "All"
      ? assignments
      : assignments.filter((item) => item.subject === filter);

  const submittedCount = assignments.filter(
    (item) => item.status === "Submitted"
  ).length;

  const pendingCount = assignments.filter(
    (item) => item.status === "Pending"
  ).length;

  const lateCount = assignments.filter((item) => item.status === "Late").length;

  return (
    <div className="container">
      <h1>College Assignment Submission Tracker</h1>

      <div className="dashboard">
        <div className="card">
          <h3>Total</h3>
          <p>{assignments.length}</p>
        </div>

        <div className="card">
          <h3>Submitted</h3>
          <p>{submittedCount}</p>
        </div>

        <div className="card">
          <h3>Pending</h3>
          <p>{pendingCount}</p>
        </div>

        <div className="card">
          <h3>Late</h3>
          <p>{lateCount}</p>
        </div>
      </div>

      <div className="form">
        <input
          type="text"
          placeholder="Assignment Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          placeholder="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />

        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />

        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option>Pending</option>
          <option>Submitted</option>
          <option>Late</option>
        </select>

        <button onClick={addAssignment}>Add Assignment</button>
      </div>

      <br />

      <select onChange={(e) => setFilter(e.target.value)}>
        <option value="All">All Subjects</option>

        {[...new Set(assignments.map((item) => item.subject))].map(
          (subject, index) => (
            <option key={index} value={subject}>
              {subject}
            </option>
          )
        )}
      </select>

      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Subject</th>
            <th>Due Date</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {filteredAssignments.map((item, index) => (
            <tr key={index}>
              <td>{item.title}</td>
              <td>{item.subject}</td>
              <td>{item.dueDate}</td>
              <td>{item.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
