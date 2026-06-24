import { useState, useEffect } from "react";
import "./App.css";

function App() {

  const [assignments, setAssignments] = useState(() => {
    const saved = localStorage.getItem("assignments");
    return saved
      ? JSON.parse(saved)
      : [
          {
            title: "React Project",
            subject: "Web Development",
            dueDate: "2026-06-25",
            status: "Submitted",
          },
          {
            title: "DBMS Assignment",
            subject: "Database Systems",
            dueDate: "2026-06-30",
            status: "Pending",
          },
          {
            title: "AI Mini Project",
            subject: "Artificial Intelligence",
            dueDate: "2026-05-28",
            status: "Late",
          },
        ];
  });

  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [status, setStatus] = useState("Pending");

  const [search, setSearch] = useState("");
  const [subjectFilter, setSubjectFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    localStorage.setItem("assignments", JSON.stringify(assignments));
  }, [assignments]);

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

  const deleteAssignment = (index) => {
    const updated = assignments.filter((_, i) => i !== index);
    setAssignments(updated);
  };

  const filteredAssignments = assignments.filter((item) => {
    const matchSearch =
      item.title.toLowerCase().includes(search.toLowerCase());

    const matchSubject =
      subjectFilter === "All" || item.subject === subjectFilter;

    const matchStatus =
      statusFilter === "All" || item.status === statusFilter;

    return matchSearch && matchSubject && matchStatus;
  });

  const total = assignments.length;
  const submitted = assignments.filter(
    (a) => a.status === "Submitted"
  ).length;

  const pending = assignments.filter(
    (a) => a.status === "Pending"
  ).length;

  const late = assignments.filter(
    (a) => a.status === "Late"
  ).length;

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        background:
          "linear-gradient(135deg,#020617,#0f172a,#1e1b4b,#312e81)",
        color: "white",
        fontFamily: "Segoe UI",
      }}
    >
      {/* SIDEBAR */}

      <div
        style={{
          width: "250px",
          background: "rgba(255,255,255,0.05)",
          backdropFilter: "blur(15px)",
          borderRight: "1px solid rgba(255,255,255,0.1)",
          padding: "25px",
        }}
      >
        <h2>🎓 College Portal</h2>

        <br />

        <p>🏠 Dashboard</p>
        <p>📝 Assignments</p>
        <p>📚 Subjects</p>
        <p>📅 Calendar</p>
        <p>📊 Reports</p>
        <p>📈 Analytics</p>
        <p>⚙ Settings</p>

        <div
          style={{
            marginTop: "80px",
            background: "rgba(255,255,255,0.08)",
            padding: "15px",
            borderRadius: "15px",
          }}
        >
          <h4>Faculty User</h4>
          <p>Computer Science Dept.</p>
          <p style={{ color: "#22c55e" }}>● Online</p>
        </div>
      </div>

      {/* MAIN */}

      <div style={{ flex: 1 }}>

        <header
          style={{
            background:
              "linear-gradient(90deg,#0f172a,#1e3a8a,#7c3aed,#ec4899)",
            padding: "30px",
            textAlign: "center",
          }}
        >
          <h1>College Assignment Submission Tracker</h1>

          <p>
            Track, Manage & Monitor Assignment Submissions
          </p>
        </header>

        {/* CARDS */}

        <div
          style={{
            display: "flex",
            justifyContent: "space-around",
            flexWrap: "wrap",
            marginTop: "30px",
          }}
        >
          <Card title="Total" value={total} color="#3b82f6" />
          <Card title="Submitted" value={submitted} color="#22c55e" />
          <Card title="Pending" value={pending} color="#f59e0b" />
          <Card title="Late" value={late} color="#ef4444" />
        </div>

        {/* FORM */}

        <div
          style={{
            width: "90%",
            margin: "40px auto",
            display: "flex",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              flex: 2,
              background: "rgba(255,255,255,0.05)",
              padding: "25px",
              borderRadius: "20px",
            }}
          >
            <h2>Add Assignment</h2>

            <br />

            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Title"
              style={{
                width: "100%",
                padding: "12px",
                marginBottom: "12px",
                borderRadius: "10px",
              }}
            />

            <input
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Subject"
              style={{
                width: "100%",
                padding: "12px",
                marginBottom: "12px",
                borderRadius: "10px",
              }}
            />

            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              style={{
                width: "100%",
                padding: "12px",
                marginBottom: "12px",
                borderRadius: "10px",
              }}
            />

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              style={{
                width: "100%",
                padding: "12px",
                marginBottom: "12px",
                borderRadius: "10px",
              }}
            >
              <option>Submitted</option>
              <option>Pending</option>
              <option>Late</option>
            </select>

            <button
              onClick={addAssignment}
              style={{
                background:
                  "linear-gradient(90deg,#2563eb,#7c3aed,#ec4899)",
                color: "white",
                border: "none",
                padding: "12px 25px",
                borderRadius: "10px",
              }}
            >
              Add Assignment
            </button>
          </div>

          {/* FILTERS */}

          <div
            style={{
              flex: 1,
              background: "rgba(255,255,255,0.05)",
              padding: "25px",
              borderRadius: "20px",
            }}
          >
            <h2>Filters</h2>

<br />

<input
  placeholder="Search Assignment"
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  style={{
    width: "100%",
    padding: "12px",
    marginBottom: "12px",
    borderRadius: "10px",
  }}
/>

<select
  value={subjectFilter}
  onChange={(e) => setSubjectFilter(e.target.value)}
  style={{
    width: "100%",
    padding: "12px",
    marginBottom: "12px",
    borderRadius: "10px",
  }}
>
  <option value="All">All Subjects</option>
  <option value="Web Development">Web Development</option>
  <option value="Database Systems">Database Systems</option>
  <option value="Artificial Intelligence">
    Artificial Intelligence
  </option>
</select>

<select
  value={statusFilter}
  onChange={(e) => setStatusFilter(e.target.value)}
  style={{
    width: "100%",
    padding: "12px",
    marginBottom: "12px",
    borderRadius: "10px",
  }}
>
  <option value="All">All Status</option>
  <option value="Submitted">Submitted</option>
  <option value="Pending">Pending</option>
  <option value="Late">Late</option>
</select>
            

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              style={{
                width: "100%",
                padding: "12px",
                marginBottom: "12px",
                borderRadius: "10px",
              }}
            >
              <option>All</option>
              <option>Submitted</option>
              <option>Pending</option>
              <option>Late</option>
            </select>
          </div>
        </div>

        {/* TABLE */}

        <div
          style={{
            width: "90%",
            margin: "auto",
            background: "rgba(255,255,255,0.05)",
            padding: "20px",
            borderRadius: "20px",
          }}
        >
          <h2>Assignment Records</h2>

          <br />

          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Subject</th>
                <th>Due Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredAssignments.map((item, index) => (
                <tr key={index}>
                  <td>{item.title}</td>
                  <td>{item.subject}</td>
                  <td>{item.dueDate}</td>

                  <td
                    style={{
                      color:
                        item.status === "Submitted"
                          ? "#22c55e"
                          : item.status === "Pending"
                          ? "#f59e0b"
                          : "#ef4444",
                    }}
                  >
                    {item.status}
                  </td>

                  <td>
                    <button
                      onClick={() => deleteAssignment(index)}
                      style={{
                        background: "#ef4444",
                        color: "white",
                        border: "none",
                        padding: "8px 15px",
                        borderRadius: "8px",
                      }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>

      </div>
    </div>
  );
}

function Card({ title, value, color }) {
  return (
    <div
      style={{
        width: "220px",
        padding: "20px",
        borderRadius: "20px",
        background: "rgba(255,255,255,0.08)",
        boxShadow: `0 0 20px ${color}`,
      }}
    >
      <h3>{title}</h3>
      <h1>{value}</h1>
    </div>
  );
}

export default App;