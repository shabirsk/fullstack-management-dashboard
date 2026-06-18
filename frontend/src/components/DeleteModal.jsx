import { HiOutlineExclamationTriangle } from 'react-icons/hi2';
import { useState } from 'react';

export default function DeleteModal({ isOpen, onClose, onConfirm, recordName }) {
  const [deleting, setDeleting] = useState(false);

  if (!isOpen) return null;

  const handleConfirm = async () => {
    setDeleting(true);
    try {
      await onConfirm();
    } catch (err) {
      console.error('Delete error:', err);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content modal-delete" onClick={(e) => e.stopPropagation()}>
        <div className="delete-icon-wrapper">
          <HiOutlineExclamationTriangle size={28} />
        </div>
        <div className="delete-body">
          <h3>Delete Record</h3>
          <p>
            Are you sure you want to delete <strong>{recordName}</strong>? This action cannot be undone and the record will be permanently removed.
          </p>
        </div>
        <div className="modal-actions">
          <button className="btn btn-secondary" onClick={onClose} disabled={deleting}>
            Cancel
          </button>
          <button className="btn btn-danger" onClick={handleConfirm} disabled={deleting}>
            {deleting ? (
              <>
                <span className="btn-spinner"></span>
                Deleting...
              </>
            ) : (
              'Yes, delete record'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
