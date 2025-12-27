import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import axios from 'axios';
import { FiPlus, FiEdit2, FiTrash2, FiSave, FiX } from 'react-icons/fi';
import { saveMachineTool } from '../services/firestoreService';

const ComponentCategories = () => {
  const [categories, setCategories] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    responsible: '',
    company: ''
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchCategories();
    
    // Listen for machine tool updates
    const handleMachineToolUpdate = () => {
      fetchCategories();
    };
    
    window.addEventListener('machineToolUpdated', handleMachineToolUpdate);
    return () => {
      window.removeEventListener('machineToolUpdated', handleMachineToolUpdate);
    };
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await axios.get('/api/components');
      setCategories(response.data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Save to Firestore (primary storage - never loses data)
      try {
        if (editingId) {
          await saveMachineTool({ ...formData, id: editingId });
        } else {
          await saveMachineTool(formData);
        }
      } catch (firestoreError) {
        console.error('Error saving to Firestore:', firestoreError);
        // Continue with API call even if Firestore fails
      }
      
      // Also save to API (for backward compatibility)
      if (editingId) {
        await axios.put(`/api/components/${editingId}`, formData);
      } else {
        await axios.post('/api/components', formData);
      }
      setFormData({ name: '', responsible: '', company: '' });
      setShowForm(false);
      setEditingId(null);
      fetchCategories();
      // Trigger event to update machine tools everywhere
      window.dispatchEvent(new CustomEvent('machineToolUpdated'));
    } catch (error) {
      console.error('Error saving category:', error);
      alert('Error saving category. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (category) => {
    setFormData({
      name: category.name,
      responsible: category.responsible,
      company: category.company
    });
    setEditingId(category.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this component category?')) {
      try {
        await axios.delete(`/api/components/${id}`);
        fetchCategories();
      } catch (error) {
        console.error('Error deleting category:', error);
        alert('Error deleting category. Please try again.');
      }
    }
  };

  const handleCancel = () => {
    setFormData({ name: '', responsible: '', company: '' });
    setShowForm(false);
    setEditingId(null);
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Component Categories</h1>
            <p className="text-gray-600 mt-1">User can define Component Categories</p>
          </div>
          <button
            onClick={() => {
              setShowForm(true);
              setEditingId(null);
              setFormData({ name: '', responsible: '', company: '' });
            }}
            className="btn-primary flex items-center space-x-2"
          >
            <FiPlus size={20} />
            <span>Add Category</span>
          </button>
        </div>

        {/* Form */}
        {showForm && (
          <div className="card">
            <h2 className="text-xl font-semibold mb-4">
              {editingId ? 'Edit Component Category' : 'New Component Category'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="input-field"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Responsible <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="responsible"
                    value={formData.responsible}
                    onChange={handleChange}
                    className="input-field"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Company <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="input-field"
                    required
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-4 pt-4">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="btn-secondary flex items-center space-x-2"
                >
                  <FiX size={20} />
                  <span>Cancel</span>
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary flex items-center space-x-2"
                >
                  <FiSave size={20} />
                  <span>{loading ? 'Saving...' : 'Save'}</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Table */}
        <div className="card p-0 overflow-hidden">
          <div className="table-container">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="table-header">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">Name</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">Responsible</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">Company</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {categories.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="px-6 py-8 text-center text-gray-500">
                      No component categories found. Add a new category to get started.
                    </td>
                  </tr>
                ) : (
                  categories.map((category) => (
                    <tr key={category.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{category.name}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-700">{category.responsible}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-700">{category.company}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => handleEdit(category)}
                            className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                            title="Edit"
                          >
                            <FiEdit2 size={18} />
                          </button>
                          <button
                            onClick={() => handleDelete(category.id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Delete"
                          >
                            <FiTrash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Layout>
    );
};

export default ComponentCategories;

