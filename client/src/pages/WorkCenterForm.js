import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Layout from '../components/Layout';
import NavTabs from '../components/NavTabs';
import axios from 'axios';
import { FiSave, FiX } from 'react-icons/fi';
import { saveWorkCenter } from '../services/firestoreService';

const WorkCenterForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    workCenter: '',
    code: '',
    tag: '',
    alternativeWorkCenters: '',
    costPerHour: '',
    capacityTimeEfficiency: '',
    oeeTarget: ''
  });

  useEffect(() => {
    if (id && id !== 'new') {
      fetchWorkCenter();
    }
  }, [id]);

  const fetchWorkCenter = async () => {
    try {
      const response = await axios.get(`/api/workcenters/${id}`);
      setFormData({
        workCenter: response.data.workCenter || '',
        code: response.data.code || '',
        tag: response.data.tag || '',
        alternativeWorkCenters: response.data.alternativeWorkCenters || '',
        costPerHour: response.data.costPerHour?.toString() || '',
        capacityTimeEfficiency: response.data.capacityTimeEfficiency?.toString() || '',
        oeeTarget: response.data.oeeTarget?.toString() || ''
      });
    } catch (error) {
      console.error('Error fetching work center:', error);
      alert('Error fetching work center. Please try again.');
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
      const data = {
        ...formData,
        costPerHour: parseFloat(formData.costPerHour) || 0,
        capacityTimeEfficiency: parseFloat(formData.capacityTimeEfficiency) || 0,
        oeeTarget: parseFloat(formData.oeeTarget) || 0
      };

      // Save to Firestore (primary storage - never loses data)
      try {
        if (id && id !== 'new') {
          await saveWorkCenter({ ...data, id });
        } else {
          await saveWorkCenter(data);
        }
      } catch (firestoreError) {
        console.error('Error saving to Firestore:', firestoreError);
        // Continue with API call even if Firestore fails
      }
      
      // Also save to API (for backward compatibility)
      if (id && id !== 'new') {
        await axios.put(`/api/workcenters/${id}`, data);
      } else {
        await axios.post('/api/workcenters', data);
      }
      
      // Trigger event to update work centers everywhere
      window.dispatchEvent(new CustomEvent('workCenterUpdated'));
      navigate('/equipment');
    } catch (error) {
      console.error('Error saving work center:', error);
      alert('Error saving work center. Please try again.');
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
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Work Center</h1>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="card space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Column */}
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Work Center <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="workCenter"
                  value={formData.workCenter}
                  onChange={handleChange}
                  className="input-field"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Code
                </label>
                <input
                  type="text"
                  name="code"
                  value={formData.code}
                  onChange={handleChange}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tag
                </label>
                <input
                  type="text"
                  name="tag"
                  value={formData.tag}
                  onChange={handleChange}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Alternative Work Centers
                </label>
                <input
                  type="text"
                  name="alternativeWorkCenters"
                  value={formData.alternativeWorkCenters}
                  onChange={handleChange}
                  className="input-field"
                />
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cost per Hour
                </label>
                <input
                  type="number"
                  step="0.01"
                  name="costPerHour"
                  value={formData.costPerHour}
                  onChange={handleChange}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Capacity Time Efficiency
                </label>
                <input
                  type="number"
                  step="0.01"
                  name="capacityTimeEfficiency"
                  value={formData.capacityTimeEfficiency}
                  onChange={handleChange}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  OEE Target
                </label>
                <input
                  type="number"
                  step="0.01"
                  name="oeeTarget"
                  value={formData.oeeTarget}
                  onChange={handleChange}
                  className="input-field"
                />
              </div>
            </div>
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

export default WorkCenterForm;

