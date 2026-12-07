import { useEffect, useState } from "react";

const empty = { name: "", email: "", age: "" };

export default function StudentForm({ initial, onSubmit, onCancel, submitting }) {
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");

  useEffect(() => {
    if (initial) {
      setForm({
        name: initial.name || "",
        email: initial.email || "",
        age: initial.age != null ? String(initial.age) : "",
      });
    } else {
      setForm(empty);
    }
  }, [initial]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const ageNum = Number(form.age);
    if (!form.name.trim() || !form.email.trim() || !Number.isInteger(ageNum)) {
      setError("Name, email, and a valid age are required.");
      return;
    }
    try {
      await onSubmit({
        name: form.name.trim(),
        email: form.email.trim(),
        age: ageNum,
      });
      if (!initial) setForm(empty);
    } catch (err) {
      setError(
        err.response?.data?.error ||
          err.response?.data?.details?.[0]?.message ||
          "Save failed.",
      );
    }
  };

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <h3>{initial ? "Edit student" : "Add student"}</h3>
      <label>
        Name
        <input name="name" value={form.name} onChange={handleChange} required />
      </label>
      <label>
        Email
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          required
        />
      </label>
      <label>
        Age
        <input
          name="age"
          type="number"
          min="1"
          max="149"
          value={form.age}
          onChange={handleChange}
          required
        />
      </label>
      {error && <p className="error">{error}</p>}
      <div className="form-actions">
        <button type="submit" disabled={submitting}>
          {submitting ? "Saving…" : initial ? "Update" : "Create"}
        </button>
        {initial && (
          <button type="button" className="secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
