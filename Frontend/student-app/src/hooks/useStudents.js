import { useState, useEffect, useCallback } from 'react';
import { studentService } from '../services/studentService';

export const useStudents = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchStudents = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await studentService.getAll();
      setStudents(data);
    } catch (err) {
      setError('Could not connect to the server. Is Spring Boot running on port 8080?');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchStudents(); }, [fetchStudents]);

  const createStudent = async (student) => {
    const created = await studentService.create(student);
    setStudents((prev) => [...prev, created]);
    return created;
  };

  const updateStudent = async (id, student) => {
    const updated = await studentService.update(id, student);
    setStudents((prev) => prev.map((s) => (s.id === id ? updated : s)));
    return updated;
  };

  const deleteStudent = async (id) => {
    await studentService.delete(id);
    setStudents((prev) => prev.filter((s) => s.id !== id));
  };

  return {
    students,
    loading,
    error,
    fetchStudents,
    createStudent,
    updateStudent,
    deleteStudent,
  };
};
