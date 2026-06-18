import { useState, useEffect } from 'react';
import { HiOutlineX } from 'react-icons/hi';

export default function RecordModal({ isOpen, onClose, onSubmit, record, categories }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    category_id: '',
    status: 'pending',
    description: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (record) {
      setForm({
        name: record.name || '',
        email: record.email || '',
        category_id: record.category_id || '',
        status: record.status || 'pending',
        description: record.description || '',
      });
    } else {
      setForm({ name: '', email: '', category_id: '', status: 'pending', description: '' });
    }
    setErrors({});
    setSubmitting(false);
  }, [record, isOpen]);

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Invalid email';
    if (!form.category_id) errs.category_id = 'Category is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate() || submitting) return;
    setSubmitting(true);
    try {
      await onSubmit({
        ...form,
        name: form.name.trim(),
        email: form.email.trim(),
        description: form.description.trim(),
      });
    } catch (err) {
      console.error('Submit error:', err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content modal-record" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-header-text">
            <h3>{record ? 'Edit Record' : 'Create Record'}</h3>
            <p>{record ? 'Update the record details below' : 'Fill in the details for the new record'}</p>
          </div>
          <button className="modal-close" onClick={onClose} aria-label="Close">
            <HiOutlineX size={20} />
          </button>
        </div>
        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="modal-name">
              Name <span className="required">*</span>
            </label>
            <input
              id="modal-name"
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter full name"
              className={errors.name ? 'has-error' : ''}
              autoFocus
            />
            {errors.name && <span className="form-error">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="modal-email">
              Email <span className="required">*</span>
            </label>
            <input
              id="modal-email"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter email address"
              className={errors.email ? 'has-error' : ''}
            />
            {errors.email && <span className="form-error">{errors.email}</span>}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="modal-category">
                Category <span className="required">*</span>
              </label>
              <select
                id="modal-category"
                name="category_id"
                value={form.category_id}
                onChange={handleChange}
                className={errors.category_id ? 'has-error' : ''}
              >
                <option value="">Select category</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
              {errors.category_id && <span className="form-error">{errors.category_id}</span>}
            </div>
            <div className="form-group">
              <label htmlFor="modal-status">Status</label>
              <select id="modal-status" name="status" value={form.status} onChange={handleChange}>
                <option value="pending">Pending</option>
                <option value="active">Active</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="modal-description">Description</label>
            <textarea
              id="modal-description"
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Enter a detailed description..."
            />
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose} disabled={submitting}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? (
                <>
                  <span className="btn-spinner"></span>
                  Saving...
                </>
              ) : (
                <>{record ? 'Update Record' : 'Create Record'}</>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
