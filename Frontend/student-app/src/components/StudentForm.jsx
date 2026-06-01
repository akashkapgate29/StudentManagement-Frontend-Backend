import React, { useState, useEffect } from 'react';

const EMPTY_FORM = {
  firstName: '',
  lastName: '',
  email: '',
  course: '',
  grade: '',
};

const validate = (form) => {
  const errors = {};
  if (!form.firstName.trim()) errors.firstName = 'First name is required';
  if (!form.lastName.trim()) errors.lastName = 'Last name is required';
  if (!form.email.trim()) errors.email = 'Email is required';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
    errors.email = 'Email must be valid';
  if (!form.course.trim()) errors.course = 'Course is required';
  const g = parseInt(form.grade);
  if (!form.grade) errors.grade = 'Grade is required';
  else if (isNaN(g) || g < 1 || g > 10)
    errors.grade = 'Grade must be between 1 and 10';
  return errors;
};

const StudentForm = ({ isOpen, onClose, onSubmit, initialData, title }) => {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [serverErrors, setServerErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setForm(initialData
        ? { ...initialData, grade: String(initialData.grade) }
        : EMPTY_FORM
      );
      setErrors({});
      setServerErrors({});
    }
  }, [isOpen, initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
    setServerErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmitting(true);
    try {
      await onSubmit({ ...form, grade: parseInt(form.grade) });
      onClose();
    } catch (err) {
      if (err && typeof err === 'object') {
        // Server validation errors like { firstName: '...', email: '...' }
        const fieldErrors = {};
        const generalErrors = {};
        Object.entries(err).forEach(([key, val]) => {
          if (['firstName','lastName','email','course','grade'].includes(key)) {
            fieldErrors[key] = val;
          } else {
            generalErrors[key] = val;
          }
        });
        setServerErrors(fieldErrors);
        if (generalErrors.error) setErrors({ _general: generalErrors.error });
      } else {
        setErrors({ _general: 'Something went wrong. Please try again.' });
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  const err = (field) => errors[field] || serverErrors[field];

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">{title}</h2>
          <button className="btn-icon" onClick={onClose} aria-label="Close">✕</button>
        </div>

        {errors._general && (
          <div className="alert-error">{errors._general}</div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-row">
            <div className="form-field">
              <label htmlFor="firstName">First Name *</label>
              <input
                id="firstName"
                name="firstName"
                type="text"
                value={form.firstName}
                onChange={handleChange}
                placeholder="e.g. Rahul"
                className={err('firstName') ? 'input-error' : ''}
              />
              {err('firstName') && <span className="err-text">{err('firstName')}</span>}
            </div>
            <div className="form-field">
              <label htmlFor="lastName">Last Name *</label>
              <input
                id="lastName"
                name="lastName"
                type="text"
                value={form.lastName}
                onChange={handleChange}
                placeholder="e.g. Sharma"
                className={err('lastName') ? 'input-error' : ''}
              />
              {err('lastName') && <span className="err-text">{err('lastName')}</span>}
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="email">Email *</label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="e.g. rahul@example.com"
              className={err('email') ? 'input-error' : ''}
            />
            {err('email') && <span className="err-text">{err('email')}</span>}
          </div>

          <div className="form-row">
            <div className="form-field">
              <label htmlFor="course">Course *</label>
              <input
                id="course"
                name="course"
                type="text"
                value={form.course}
                onChange={handleChange}
                placeholder="e.g. Computer Science"
                className={err('course') ? 'input-error' : ''}
              />
              {err('course') && <span className="err-text">{err('course')}</span>}
            </div>
            <div className="form-field">
              <label htmlFor="grade">Grade (1–10) *</label>
              <input
                id="grade"
                name="grade"
                type="number"
                min="1"
                max="10"
                value={form.grade}
                onChange={handleChange}
                placeholder="1–10"
                className={err('grade') ? 'input-error' : ''}
              />
              {err('grade') && <span className="err-text">{err('grade')}</span>}
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary" disabled={submitting}>
              {submitting ? 'Saving…' : title}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StudentForm;
