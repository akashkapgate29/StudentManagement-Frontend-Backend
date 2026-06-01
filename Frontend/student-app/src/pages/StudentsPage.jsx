import React, { useState, useMemo } from 'react';
import { useStudents } from '../hooks/useStudents';
import StudentTable from '../components/StudentTable';
import StudentForm from '../components/StudentForm';
import ConfirmDialog from '../components/ConfirmDialog';
import StatsBar from '../components/StatsBar';
import { useToast } from '../components/Toast';

const StudentsPage = () => {
  const { students, loading, error, createStudent, updateStudent, deleteStudent } = useStudents();
  const { showToast, ToastContainer } = useToast();

  const [search, setSearch] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deletingStudent, setDeletingStudent] = useState(null);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return students.filter(
      (s) =>
        `${s.firstName} ${s.lastName}`.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q) ||
        s.course.toLowerCase().includes(q)
    );
  }, [students, search]);

  const openAdd = () => {
    setEditingStudent(null);
    setFormOpen(true);
  };

  const openEdit = (student) => {
    setEditingStudent(student);
    setFormOpen(true);
  };

  const openDelete = (student) => {
    setDeletingStudent(student);
    setConfirmOpen(true);
  };

  const handleSubmit = async (data) => {
    if (editingStudent) {
      await updateStudent(editingStudent.id, data);
      showToast('Student updated successfully!');
    } else {
      await createStudent(data);
      showToast('Student added successfully!');
    }
  };

  const handleDelete = async () => {
    try {
      await deleteStudent(deletingStudent.id);
      showToast(`${deletingStudent.firstName} ${deletingStudent.lastName} deleted.`);
    } catch {
      showToast('Failed to delete student.', 'error');
    } finally {
      setConfirmOpen(false);
      setDeletingStudent(null);
    }
  };

  return (
    <div className="page">
      <header className="app-header">
        <div className="header-left">
          <div className="logo">🎓</div>
          <div>
            <h1 className="app-title">Student Management</h1>
            <p className="app-sub">Spring Boot REST API · localhost:8080</p>
          </div>
        </div>
        <button className="btn-primary" onClick={openAdd}>
          + Add Student
        </button>
      </header>

      {error && <div className="alert-error">{error}</div>}

      <StatsBar students={students} />

      <div className="toolbar">
        <div className="search-wrap">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search by name, email or course…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-input"
          />
        </div>
        <span className="count-label">{filtered.length} student{filtered.length !== 1 ? 's' : ''}</span>
      </div>

      <StudentTable
        students={filtered}
        loading={loading}
        onEdit={openEdit}
        onDelete={openDelete}
      />

      <StudentForm
        isOpen={formOpen}
        onClose={() => setFormOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingStudent}
        title={editingStudent ? 'Update Student' : 'Add Student'}
      />

      <ConfirmDialog
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleDelete}
        studentName={deletingStudent ? `${deletingStudent.firstName} ${deletingStudent.lastName}` : ''}
      />

      <ToastContainer />
    </div>
  );
};

export default StudentsPage;
