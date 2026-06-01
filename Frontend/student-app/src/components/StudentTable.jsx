import React from 'react';

const gradeClass = (g) => {
  if (g >= 8) return 'grade-high';
  if (g >= 5) return 'grade-mid';
  return 'grade-low';
};

const initials = (s) =>
  `${s.firstName[0]}${s.lastName[0]}`.toUpperCase();

const StudentTable = ({ students, onEdit, onDelete, loading }) => {
  if (loading) {
    return (
      <div className="table-wrap">
        <div className="empty-state">
          <div className="spinner" />
          <p>Loading students…</p>
        </div>
      </div>
    );
  }

  if (students.length === 0) {
    return (
      <div className="table-wrap">
        <div className="empty-state">
          <div className="empty-icon">👩‍🎓</div>
          <p>No students found.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Student</th>
            <th>Email</th>
            <th>Course</th>
            <th>Grade</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>
                <div className="name-cell">
                  <div className="avatar">{initials(s)}</div>
                  <span>{s.firstName} {s.lastName}</span>
                </div>
              </td>
              <td className="text-muted">{s.email}</td>
              <td><span className="course-pill">{s.course}</span></td>
              <td>
                <span className={`grade-badge ${gradeClass(s.grade)}`}>
                  {s.grade}
                </span>
              </td>
              <td>
                <div className="action-btns">
                  <button
                    className="btn-icon btn-edit"
                    onClick={() => onEdit(s)}
                    title="Edit student"
                  >
                    ✎
                  </button>
                  <button
                    className="btn-icon btn-delete-icon"
                    onClick={() => onDelete(s)}
                    title="Delete student"
                  >
                    🗑
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentTable;
