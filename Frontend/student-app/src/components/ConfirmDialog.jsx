import React from 'react';

const ConfirmDialog = ({ isOpen, onClose, onConfirm, studentName }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal confirm-modal" onClick={(e) => e.stopPropagation()}>
        <div className="confirm-icon">🗑️</div>
        <h2 className="modal-title">Delete Student?</h2>
        <p className="confirm-text">
          Are you sure you want to delete <strong>{studentName}</strong>?
          This action cannot be undone.
        </p>
        <div className="modal-footer">
          <button className="btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn-danger" onClick={onConfirm}>Yes, Delete</button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;
