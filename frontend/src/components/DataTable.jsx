import { HiOutlinePencil, HiOutlineTrash } from 'react-icons/hi';

export default function DataTable({ records, onEdit, onDelete }) {
  const getStatusClass = (status) => {
    switch (status) {
      case 'active': return 'status-active';
      case 'completed': return 'status-completed';
      case 'pending': return 'status-pending';
      default: return '';
    }
  };

  return (
    <div className="table-wrapper">
      <table className="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Category</th>
            <th>Status</th>
            <th>Description</th>
            <th>Created</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {records.map((record) => (
            <tr key={record.id}>
              <td className="cell-id">#{record.id}</td>
              <td className="cell-name">{record.name}</td>
              <td className="cell-email">{record.email}</td>
              <td>{record.category_name}</td>
              <td>
                <span className={`status-badge ${getStatusClass(record.status)}`}>
                  {record.status}
                </span>
              </td>
              <td className="cell-desc">{record.description || '—'}</td>
              <td className="cell-date">
                {new Date(record.created_at).toLocaleDateString()}
              </td>
              <td className="cell-actions">
                <button
                  className="btn-icon btn-edit"
                  onClick={() => onEdit(record)}
                  title="Edit record"
                >
                  <HiOutlinePencil size={16} />
                </button>
                <button
                  className="btn-icon btn-delete"
                  onClick={() => onDelete(record)}
                  title="Delete record"
                >
                  <HiOutlineTrash size={16} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
