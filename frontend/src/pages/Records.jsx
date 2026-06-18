import { useState, useEffect, useCallback } from 'react';
import { getRecords, createRecord, updateRecord, deleteRecord } from '../api/records';
import { getCategories } from '../api/dashboard';
import DataTable from '../components/DataTable';
import SearchBar from '../components/SearchBar';
import FilterDropdown from '../components/FilterDropdown';
import RecordModal from '../components/RecordModal';
import DeleteModal from '../components/DeleteModal';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import { useToast } from '../context/ToastContext';
import { HiOutlinePlus } from 'react-icons/hi';

export default function Records() {
  const { success, error: showError } = useToast();

  const [records, setRecords] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);

  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deletingRecord, setDeletingRecord] = useState(null);

  const loadRecords = useCallback(async () => {
    try {
      setLoading(true);
      const params = {};
      if (search) params.search = search;
      if (statusFilter) params.status = statusFilter;
      if (categoryFilter) params.category_id = categoryFilter;
      const res = await getRecords(params);
      setRecords(res.data.data);
    } catch (err) {
      showError('Failed to load records');
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter, categoryFilter, showError]);

  const loadCategories = useCallback(async () => {
    try {
      const res = await getCategories();
      setCategories(res.data.data);
    } catch (err) {
      console.error('Failed to load categories');
    }
  }, []);

  useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  useEffect(() => {
    loadRecords();
  }, [loadRecords]);

  const handleCreate = async (formData) => {
    try {
      await createRecord(formData);
      success('Record created successfully');
      setModalOpen(false);
      loadRecords();
    } catch (err) {
      showError(err.message);
    }
  };

  const handleUpdate = async (formData) => {
    try {
      await updateRecord(editingRecord.id, formData);
      success('Record updated successfully');
      setModalOpen(false);
      setEditingRecord(null);
      loadRecords();
    } catch (err) {
      showError(err.message);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteRecord(deletingRecord.id);
      success('Record deleted successfully');
      setDeleteOpen(false);
      setDeletingRecord(null);
      loadRecords();
    } catch (err) {
      showError(err.message);
    }
  };

  const openCreateModal = () => {
    setEditingRecord(null);
    setModalOpen(true);
  };

  const openEditModal = (record) => {
    setEditingRecord(record);
    setModalOpen(true);
  };

  const openDeleteModal = (record) => {
    setDeletingRecord(record);
    setDeleteOpen(true);
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Records</h1>
          <p>Manage all your records</p>
        </div>
        <button className="btn btn-primary" onClick={openCreateModal}>
          <HiOutlinePlus size={18} />
          Add Record
        </button>
      </div>

      <div className="filters-bar">
        <SearchBar value={search} onChange={setSearch} />
        <FilterDropdown
          label="Status"
          value={statusFilter}
          onChange={setStatusFilter}
          options={[
            { value: 'active', label: 'Active' },
            { value: 'completed', label: 'Completed' },
            { value: 'pending', label: 'Pending' },
          ]}
        />
        <FilterDropdown
          label="Category"
          value={categoryFilter}
          onChange={setCategoryFilter}
          options={categories.map((c) => ({ value: String(c.id), label: c.name }))}
        />
      </div>

      {loading ? (
        <LoadingSpinner text="Loading records..." />
      ) : records.length === 0 ? (
        <EmptyState message={search || statusFilter || categoryFilter ? 'No records match your filters' : 'No records yet. Create your first record!'} />
      ) : (
        <DataTable records={records} onEdit={openEditModal} onDelete={openDeleteModal} />
      )}

      <RecordModal
        isOpen={modalOpen}
        onClose={() => { setModalOpen(false); setEditingRecord(null); }}
        onSubmit={editingRecord ? handleUpdate : handleCreate}
        record={editingRecord}
        categories={categories}
      />

      <DeleteModal
        isOpen={deleteOpen}
        onClose={() => { setDeleteOpen(false); setDeletingRecord(null); }}
        onConfirm={handleDelete}
        recordName={deletingRecord?.name}
      />
    </div>
  );
}
