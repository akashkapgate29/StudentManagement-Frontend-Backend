import { useState, useEffect } from "react";

const API_URL = "http://localhost:8080/api/students";

const emptyForm = { firstName: "", lastName: "", email: "", course: "", grade: 1 };

export default function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showForm, setShowForm] = useState(false);

  useEffect(() => { fetchStudents(); }, []);

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setStudents(data);
    } catch {
      setError("Failed to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    setError(""); setSuccess("");
    const method = editId ? "PUT" : "POST";
    const url = editId ? `${API_URL}/${editId}` : API_URL;
    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, grade: Number(form.grade) }),
      });
      if (!res.ok) {
        const err = await res.json();
        setError(Object.values(err).join(", "));
        return;
      }
      setSuccess(editId ? "Student updated!" : "Student added!");
      setForm(emptyForm); setEditId(null); setShowForm(false);
      fetchStudents();
    } catch {
      setError("Request failed.");
    }
  };

  const handleEdit = (s) => {
    setForm({ firstName: s.firstName, lastName: s.lastName, email: s.email, course: s.course, grade: s.grade });
    setEditId(s.id); setShowForm(true); setError(""); setSuccess("");
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this student?")) return;
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    setSuccess("Student deleted.");
    fetchStudents();
  };

  const handleCancel = () => {
    setForm(emptyForm); setEditId(null); setShowForm(false); setError("");
  };

  const gradeColor = (g) => {
    if (g >= 8) return "#22c55e";
    if (g >= 5) return "#f59e0b";
    return "#ef4444";
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0f172a", fontFamily: "'DM Sans', sans-serif", color: "#e2e8f0" }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Syne:wght@700;800&display=swap" rel="stylesheet" />

      {/* Header */}
      <header style={{ background: "linear-gradient(135deg, #1e1b4b 0%, #0f172a 100%)", borderBottom: "1px solid #1e293b", padding: "24px 40px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h1 style={{ margin: 0, fontFamily: "'Syne', sans-serif", fontSize: "28px", fontWeight: 800, background: "linear-gradient(90deg, #818cf8, #c084fc)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            StudentHub
          </h1>
          <p style={{ margin: "4px 0 0", fontSize: "13px", color: "#64748b" }}>Spring Boot + React · MySQL</p>
        </div>
        <button onClick={() => { setShowForm(true); setEditId(null); setForm(emptyForm); setError(""); }}
          style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)", border: "none", color: "#fff", padding: "10px 22px", borderRadius: "10px", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "14px", cursor: "pointer", boxShadow: "0 4px 15px rgba(99,102,241,0.4)" }}>
          + Add Student
        </button>
      </header>

      <main style={{ maxWidth: "1100px", margin: "0 auto", padding: "40px 24px" }}>
        {/* Alerts */}
        {error && <div style={{ background: "#450a0a", border: "1px solid #7f1d1d", borderRadius: "10px", padding: "12px 18px", marginBottom: "20px", color: "#fca5a5", fontSize: "14px" }}>⚠ {error}</div>}
        {success && <div style={{ background: "#052e16", border: "1px solid #14532d", borderRadius: "10px", padding: "12px 18px", marginBottom: "20px", color: "#86efac", fontSize: "14px" }}>✓ {success}</div>}

        {/* Form */}
        {showForm && (
          <div style={{ background: "#1e293b", border: "1px solid #334155", borderRadius: "16px", padding: "28px", marginBottom: "32px" }}>
            <h2 style={{ margin: "0 0 24px", fontFamily: "'Syne', sans-serif", fontSize: "18px", color: "#a5b4fc" }}>
              {editId ? "Edit Student" : "New Student"}
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              {[["firstName", "First Name", "text"], ["lastName", "Last Name", "text"], ["email", "Email", "email"], ["course", "Course", "text"]].map(([key, label, type]) => (
                <div key={key}>
                  <label style={{ display: "block", fontSize: "12px", color: "#94a3b8", marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.05em" }}>{label}</label>
                  <input type={type} value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })}
                    style={{ width: "100%", background: "#0f172a", border: "1px solid #334155", borderRadius: "8px", padding: "10px 14px", color: "#e2e8f0", fontSize: "14px", outline: "none", boxSizing: "border-box" }} />
                </div>
              ))}
              <div>
                <label style={{ display: "block", fontSize: "12px", color: "#94a3b8", marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.05em" }}>Grade (1–10)</label>
                <input type="number" min={1} max={10} value={form.grade} onChange={e => setForm({ ...form, grade: e.target.value })}
                  style={{ width: "100%", background: "#0f172a", border: "1px solid #334155", borderRadius: "8px", padding: "10px 14px", color: "#e2e8f0", fontSize: "14px", outline: "none", boxSizing: "border-box" }} />
              </div>
            </div>
            <div style={{ display: "flex", gap: "12px", marginTop: "24px" }}>
              <button onClick={handleSubmit}
                style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)", border: "none", color: "#fff", padding: "10px 28px", borderRadius: "8px", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "14px", cursor: "pointer" }}>
                {editId ? "Update" : "Save"}
              </button>
              <button onClick={handleCancel}
                style={{ background: "transparent", border: "1px solid #334155", color: "#94a3b8", padding: "10px 20px", borderRadius: "8px", fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "14px", cursor: "pointer" }}>
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", marginBottom: "32px" }}>
          {[["Total Students", students.length, "#818cf8"], ["Avg Grade", students.length ? (students.reduce((s, x) => s + x.grade, 0) / students.length).toFixed(1) : "—", "#c084fc"], ["Courses", new Set(students.map(s => s.course)).size, "#34d399"]].map(([label, val, color]) => (
            <div key={label} style={{ background: "#1e293b", border: "1px solid #334155", borderRadius: "12px", padding: "20px 24px" }}>
              <div style={{ fontSize: "28px", fontWeight: 700, color, fontFamily: "'Syne', sans-serif" }}>{val}</div>
              <div style={{ fontSize: "13px", color: "#64748b", marginTop: "4px" }}>{label}</div>
            </div>
          ))}
        </div>

        {/* Table */}
        <div style={{ background: "#1e293b", border: "1px solid #334155", borderRadius: "16px", overflow: "hidden" }}>
          <div style={{ padding: "20px 24px", borderBottom: "1px solid #334155", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontWeight: 600, fontSize: "15px" }}>All Students</span>
            <span style={{ fontSize: "12px", color: "#64748b" }}>{students.length} records</span>
          </div>
          {loading ? (
            <div style={{ padding: "40px", textAlign: "center", color: "#64748b" }}>Loading...</div>
          ) : students.length === 0 ? (
            <div style={{ padding: "60px", textAlign: "center", color: "#64748b" }}>No students yet. Add one above!</div>
          ) : (
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "#0f172a" }}>
                  {["Name", "Email", "Course", "Grade", "Actions"].map(h => (
                    <th key={h} style={{ padding: "12px 20px", textAlign: "left", fontSize: "11px", color: "#64748b", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {students.map((s, i) => (
                  <tr key={s.id} style={{ borderTop: "1px solid #334155", background: i % 2 === 0 ? "transparent" : "#172033" }}>
                    <td style={{ padding: "14px 20px", fontWeight: 500 }}>{s.firstName} {s.lastName}</td>
                    <td style={{ padding: "14px 20px", color: "#94a3b8", fontSize: "14px" }}>{s.email}</td>
                    <td style={{ padding: "14px 20px" }}>
                      <span style={{ background: "#1e3a5f", color: "#93c5fd", padding: "3px 10px", borderRadius: "20px", fontSize: "12px", fontWeight: 500 }}>{s.course}</span>
                    </td>
                    <td style={{ padding: "14px 20px" }}>
                      <span style={{ color: gradeColor(s.grade), fontWeight: 700, fontSize: "16px" }}>{s.grade}</span>
                      <span style={{ color: "#475569", fontSize: "12px" }}>/10</span>
                    </td>
                    <td style={{ padding: "14px 20px" }}>
                      <button onClick={() => handleEdit(s)}
                        style={{ background: "transparent", border: "1px solid #4338ca", color: "#818cf8", padding: "5px 14px", borderRadius: "6px", fontSize: "12px", cursor: "pointer", marginRight: "8px", fontFamily: "'DM Sans', sans-serif" }}>
                        Edit
                      </button>
                      <button onClick={() => handleDelete(s.id)}
                        style={{ background: "transparent", border: "1px solid #7f1d1d", color: "#f87171", padding: "5px 14px", borderRadius: "6px", fontSize: "12px", cursor: "pointer", fontFamily: "'DM Sans', sans-serif" }}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </main>
    </div>
  );
}
