import { useCallback, useEffect, useState } from "react";
import {
  createStudent,
  deleteStudent,
  listStudents,
  updateStudent,
} from "../api/client";
import StudentForm from "../components/StudentForm";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [students, setStudents] = useState([]);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setError("");
    setLoading(true);
    try {
      const rows = await listStudents();
      setStudents(rows);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to load students.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const handleCreate = async (payload) => {
    setSubmitting(true);
    try {
      await createStudent(payload);
      await load();
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdate = async (payload) => {
    setSubmitting(true);
    try {
      await updateStudent(editing.id, payload);
      setEditing(null);
      await load();
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this student?")) return;
    setError("");
    try {
      await deleteStudent(id);
      if (editing?.id === id) setEditing(null);
      await load();
    } catch (err) {
      setError(err.response?.data?.error || "Delete failed.");
    }
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <strong>Student Management</strong>
          <span className="muted"> — {user?.name || user?.email}</span>
        </div>
        <button type="button" className="secondary" onClick={logout}>
          Log out
        </button>
      </header>

      <main className="dashboard">
        <StudentForm
          initial={editing}
          onSubmit={editing ? handleUpdate : handleCreate}
          onCancel={() => setEditing(null)}
          submitting={submitting}
        />

        <section className="panel">
          <div className="panel-header">
            <h2>Students</h2>
            <button type="button" className="secondary" onClick={load}>
              Refresh
            </button>
          </div>
          {error && <p className="error">{error}</p>}
          {loading ? (
            <p className="muted">Loading…</p>
          ) : students.length === 0 ? (
            <p className="muted">No students yet. Add one using the form.</p>
          ) : (
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Age</th>
                  <th>Created</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map((s) => (
                  <tr key={s.id}>
                    <td>{s.id}</td>
                    <td>{s.name}</td>
                    <td>{s.email}</td>
                    <td>{s.age}</td>
                    <td>{new Date(s.created_at).toLocaleString()}</td>
                    <td className="actions">
                      <button
                        type="button"
                        className="secondary"
                        onClick={() => setEditing(s)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="danger"
                        onClick={() => handleDelete(s.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      </main>
    </div>
  );
}
