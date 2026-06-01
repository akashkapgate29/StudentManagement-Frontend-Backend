const API_BASE = 'http://localhost:8080/api/students';

const handleResponse = async (res) => {
  const data = await res.json().catch(() => null);
  if (!res.ok) throw data || { error: 'Server error: ' + res.status };
  return data;
};

export const studentService = {
  getAll: () =>
    fetch(API_BASE).then(handleResponse),

  getById: (id) =>
    fetch(`${API_BASE}/${id}`).then(handleResponse),

  create: (student) =>
    fetch(API_BASE, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(student),
    }).then(handleResponse),

  update: (id, student) =>
    fetch(`${API_BASE}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(student),
    }).then(handleResponse),

  delete: async (id) => {
    const res = await fetch(`${API_BASE}/${id}`, { method: 'DELETE' });
    if (!res.ok) throw { error: 'Failed to delete student' };
  },
};
