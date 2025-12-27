import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Layout from '../components/Layout';
import axios from 'axios';
import { FiSave, FiX, FiCalendar, FiUser, FiBriefcase, FiActivity } from 'react-icons/fi';
import { saveWorkOrder } from '../services/firestoreService';

const WorkOrderForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [components, setComponents] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    component: '',
    workCategory: '',
    company: '',
    usedBy: '',
    maintenanceType: '',
    assignedDate: '',
    description: '',
    typeOfWork: '',
    employee: '',
    startDate: '',
    endDate: '',
    workOrderId: '',
    status: 'Pending'
  });

  useEffect(() => {
    if (id) {
      fetchWorkOrder();
    }
    fetchComponents();
  }, [id]);

  const fetchWorkOrder = async () => {
    try {
      const response = await axios.get(`/api/workorders/${id}`);
      setFormData(response.data);
    } catch (error) {
      console.error('Error fetching work order:', error);
    }
  };

  const fetchComponents = async () => {
    try {
      const response = await axios.get('/api/components');
      setComponents(response.data);
    } catch (error) {
      console.error('Error fetching components:', error);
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
      // Save to API first (fast, local server)
      let savedId = id;
      if (id) {
        await axios.put(`/api/workorders/${id}`, formData);
        savedId = id;
      } else {
        const response = await axios.post('/api/workorders', formData);
        savedId = response.data.id;
      }
      
      // Navigate immediately after API save (fast response)
      navigate('/dashboard');
      
      // Sync to Firestore in background (optional backup - non-blocking)
      if (savedId) {
        saveWorkOrder({ ...formData, id: savedId }).catch(err => {
          console.error('Error syncing to Firestore (non-critical):', err);
        });
      } else {
        saveWorkOrder(formData).catch(err => {
          console.error('Error syncing to Firestore (non-critical):', err);
        });
      }
    } catch (error) {
      console.error('Error saving work order:', error);
      alert('Error saving work order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-6xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">
            {id ? 'Edit Work Order' : 'New Work Order'}
          </h1>
          <p className="text-gray-600 mt-1">
            {id ? 'Update work order details' : 'Create a new work order with all details'}
          </p>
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
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Component <span className="text-red-500">*</span>
                </label>
                <select
                  name="component"
                  value={formData.component}
                  onChange={handleChange}
                  className="input-field"
                  required
                >
                  <option value="">Select Component</option>
                  {components.map((comp) => (
                    <option key={comp.id} value={comp.name}>
                      {comp.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Work Category
                </label>
                <select
                  name="workCategory"
                  value={formData.workCategory}
                  onChange={handleChange}
                  className="input-field"
                >
                  <option value="">Select Category</option>
                  <option value="Preventive">Preventive</option>
                  <option value="Corrective">Corrective</option>
                  <option value="Emergency">Emergency</option>
                  <option value="Predictive">Predictive</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Company
                </label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Used By?
                </label>
                <input
                  type="text"
                  name="usedBy"
                  value={formData.usedBy}
                  onChange={handleChange}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Maintenance Type
                </label>
                <select
                  name="maintenanceType"
                  value={formData.maintenanceType}
                  onChange={handleChange}
                  className="input-field"
                >
                  <option value="">Select Type</option>
                  <option value="Scheduled">Scheduled</option>
                  <option value="Emergency">Emergency</option>
                  <option value="On-Demand">On-Demand</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Assigned Date?
                </label>
                <div className="relative">
                  <FiCalendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="date"
                    name="assignedDate"
                    value={formData.assignedDate}
                    onChange={handleChange}
                    className="input-field pl-10"
                  />
                </div>
              </div>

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
                  placeholder="Enter work order description..."
                />
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Type of Work?
                </label>
                <select
                  name="typeOfWork"
                  value={formData.typeOfWork}
                  onChange={handleChange}
                  className="input-field"
                >
                  <option value="">Select Type</option>
                  <option value="Repair">Repair</option>
                  <option value="Inspection">Inspection</option>
                  <option value="Replacement">Replacement</option>
                  <option value="Calibration">Calibration</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Employee?
                </label>
                <div className="relative">
                  <FiUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="text"
                    name="employee"
                    value={formData.employee}
                    onChange={handleChange}
                    className="input-field pl-10"
                    placeholder="Enter employee name"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Start Date?
                </label>
                <div className="relative">
                  <FiCalendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="date"
                    name="startDate"
                    value={formData.startDate}
                    onChange={handleChange}
                    className="input-field pl-10"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  End Date?
                </label>
                <div className="relative">
                  <FiCalendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="date"
                    name="endDate"
                    value={formData.endDate}
                    onChange={handleChange}
                    className="input-field pl-10"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Work Order ID?
                </label>
                <input
                  type="text"
                  name="workOrderId"
                  value={formData.workOrderId}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="Auto-generated if left empty"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Assigned To
                </label>
                <div className="relative">
                  <FiUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="text"
                    name="assignedTo"
                    value={formData.assignedTo}
                    onChange={handleChange}
                    className="input-field pl-10"
                    placeholder="Enter assigned person"
                  />
                </div>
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
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Due Date
                </label>
                <div className="relative">
                  <FiCalendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="date"
                    name="dueDate"
                    value={formData.dueDate}
                    onChange={handleChange}
                    className="input-field pl-10"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-between items-center pt-6 border-t border-gray-200">
            {id && (
              <button
                type="button"
                onClick={() => navigate(`/workorder/${id}/activity`)}
                className="btn-secondary flex items-center space-x-2"
              >
                <FiActivity size={20} />
                <span>View Activities</span>
              </button>
            )}
            <div className="flex space-x-4 ml-auto">
              <button
                type="button"
                onClick={() => navigate('/dashboard')}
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
                <span>{loading ? 'Saving...' : 'Save Work Order'}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </Layout>
  );
};

export default WorkOrderForm;

