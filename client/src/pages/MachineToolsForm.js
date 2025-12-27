import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Layout from '../components/Layout';
import NavTabs from '../components/NavTabs';
import axios from 'axios';
import { FiSave, FiX } from 'react-icons/fi';
import { saveMachineTool } from '../services/firestoreService';

const MachineToolsForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    responsible: '',
    company: '',
    description: '',
    category: '',
    serialNumber: '',
    location: '',
    status: 'Active'
  });

  useEffect(() => {
    if (id && id !== 'new') {
      fetchMachineTool();
    }
  }, [id]);

  const fetchMachineTool = async () => {
    try {
      const response = await axios.get(`/api/components/${id}`);
      setFormData({
        name: response.data.name || '',
        responsible: response.data.responsible || '',
        company: response.data.company || '',
        description: response.data.description || '',
        category: response.data.category || '',
        serialNumber: response.data.serialNumber || '',
        location: response.data.location || '',
        status: response.data.status || 'Active'
      });
    } catch (error) {
      console.error('Error fetching machine tool:', error);
      alert('Error fetching machine tool. Please try again.');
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
        if (id && id !== 'new') {
          await saveMachineTool({ ...formData, id });
        } else {
          await saveMachineTool(formData);
        }
      } catch (firestoreError) {
        console.error('Error saving to Firestore:', firestoreError);
        // Continue with API call even if Firestore fails
      }
      
      // Also save to API (for backward compatibility)
      if (id && id !== 'new') {
        await axios.put(`/api/components/${id}`, formData);
      } else {
        await axios.post('/api/components', formData);
      }
      
      // Trigger event to update machine tools everywhere
      window.dispatchEvent(new CustomEvent('machineToolUpdated'));
      navigate('/equipment');
    } catch (error) {
      console.error('Error saving machine tool:', error);
      alert('Error saving machine tool. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-6xl mx-auto space-y-6">
        <NavTabs />

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
            <button
              onClick={() => navigate('/equipment')}
              className="btn-secondary w-full sm:w-auto"
            >
              New
            </button>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Machine & Tools</h1>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="card space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Column */}
            <div className="space-y-5">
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
                  placeholder="Enter machine/tool name"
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
                  placeholder="Enter responsible person/role"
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
                  placeholder="Enter company name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category
                </label>
                <input
                  type="text"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="Enter category (e.g., Motor, Pump, Sensor)"
                />
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Serial Number
                </label>
                <input
                  type="text"
                  name="serialNumber"
                  value={formData.serialNumber}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="Enter serial number"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Location
                </label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="Enter location"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Status
                </label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="input-field"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                  <option value="Maintenance">Under Maintenance</option>
                  <option value="Retired">Retired</option>
                </select>
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              className="input-field"
              placeholder="Enter description or additional notes..."
            />
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={() => navigate('/equipment')}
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
    </Layout>
  );
};

export default MachineToolsForm;

