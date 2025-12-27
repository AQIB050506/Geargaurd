import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Layout from '../components/Layout';
import NavTabs from '../components/NavTabs';
import axios from 'axios';
import { FiSave, FiX, FiCalendar, FiUser, FiTool } from 'react-icons/fi';
import { saveEquipment } from '../services/firestoreService';

const EquipmentForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [equipmentCategories, setEquipmentCategories] = useState([]);
  const [teams, setTeams] = useState([]);
  const [workCenters, setWorkCenters] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    equipmentCategory: '',
    company: '',
    usedBy: 'Employee',
    maintenanceTeam: '',
    assignedDate: '',
    technician: '',
    employee: '',
    department: '',
    serialNumber: '',
    scrapDate: '',
    usedInLocation: '',
    workCenter: '',
    description: ''
  });

  useEffect(() => {
    fetchData();
    if (id && id !== 'new') {
      fetchEquipment();
    }

    // Listen for work center updates
    const handleWorkCenterUpdate = () => {
      axios.get('/api/workcenters')
        .then(response => setWorkCenters(response.data))
        .catch(error => console.error('Error fetching work centers:', error));
    };

    window.addEventListener('workCenterUpdated', handleWorkCenterUpdate);
    return () => {
      window.removeEventListener('workCenterUpdated', handleWorkCenterUpdate);
    };
  }, [id]);

  const fetchData = async () => {
    try {
      const [categoriesRes, teamsRes, workCentersRes] = await Promise.all([
        axios.get('/api/equipment-categories'),
        axios.get('/api/teams'),
        axios.get('/api/workcenters')
      ]);
      setEquipmentCategories(categoriesRes.data);
      setTeams(teamsRes.data);
      setWorkCenters(workCentersRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const fetchEquipment = async () => {
    try {
      const response = await axios.get(`/api/equipment/${id}`);
      setFormData(response.data);
    } catch (error) {
      console.error('Error fetching equipment:', error);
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
      if (id && id !== 'new') {
        await axios.put(`/api/equipment/${id}`, formData);
        savedId = id;
      } else {
        const response = await axios.post('/api/equipment', formData);
        savedId = response.data.id;
      }
      
      // Navigate immediately after API save (fast response)
      navigate('/equipment');
      
      // Sync to Firestore in background (optional backup - non-blocking)
      if (savedId && savedId !== 'new') {
        saveEquipment({ ...formData, id: savedId }).catch(err => {
          console.error('Error syncing to Firestore (non-critical):', err);
        });
      } else {
        saveEquipment(formData).catch(err => {
          console.error('Error syncing to Firestore (non-critical):', err);
        });
      }
    } catch (error) {
      console.error('Error saving equipment:', error);
      alert('Error saving equipment. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleMaintenanceClick = async () => {
    if (id && id !== 'new') {
      try {
        // Fetch maintenance requests for this equipment
        const response = await axios.get('/api/maintenance');
        const equipmentRequests = response.data.filter(req => req.equipmentId === id);
        
        if (equipmentRequests.length > 0) {
          // Navigate to the first request or show list
          navigate(`/maintenance/${equipmentRequests[0].id}`);
        } else {
          // If no requests, create a new one with this equipment pre-selected
          navigate(`/maintenance/new?equipmentId=${id}`);
        }
      } catch (error) {
        console.error('Error fetching maintenance requests:', error);
        navigate(`/maintenance/new?equipmentId=${id}`);
      }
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
              onClick={() => navigate('/equipment/new')}
              className="btn-secondary w-full sm:w-auto"
            >
              New
            </button>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Equipment</h1>
          </div>
          {id && id !== 'new' && (
            <button
              onClick={handleMaintenanceClick}
              className="btn-primary flex items-center justify-center space-x-2 w-full sm:w-auto"
            >
              <FiTool size={20} />
              <span>Maintenance</span>
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="card space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Column */}
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Name? <span className="text-red-500">*</span>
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
                  Equipment Category? <span className="text-red-500">*</span>
                </label>
                <select
                  name="equipmentCategory"
                  value={formData.equipmentCategory}
                  onChange={handleChange}
                  className="input-field"
                  required
                >
                  <option value="">Select Category</option>
                  {equipmentCategories.map((cat) => (
                    <option key={cat.id} value={cat.name}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Company?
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
                <select
                  name="usedBy"
                  value={formData.usedBy}
                  onChange={handleChange}
                  className="input-field"
                >
                  <option value="Employee">Employee</option>
                  <option value="Department">Department</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Maintenance Team?
                </label>
                <select
                  name="maintenanceTeam"
                  value={formData.maintenanceTeam}
                  onChange={handleChange}
                  className="input-field"
                >
                  <option value="">Select Team</option>
                  {teams.map((team) => (
                    <option key={team.id} value={team.teamName}>
                      {team.teamName}
                    </option>
                  ))}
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
            </div>

            {/* Right Column */}
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Technician?
                </label>
                <div className="relative">
                  <FiUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="text"
                    name="technician"
                    value={formData.technician}
                    onChange={handleChange}
                    className="input-field pl-10"
                  />
                </div>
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
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Department
                </label>
                <input
                  type="text"
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  className="input-field"
                />
              </div>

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
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Scrap Date?
                </label>
                <div className="relative">
                  <FiCalendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="date"
                    name="scrapDate"
                    value={formData.scrapDate}
                    onChange={handleChange}
                    className="input-field pl-10"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Used in location?
                </label>
                <input
                  type="text"
                  name="usedInLocation"
                  value={formData.usedInLocation}
                  onChange={handleChange}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Work Center?
                </label>
                <select
                  name="workCenter"
                  value={formData.workCenter}
                  onChange={handleChange}
                  className="input-field"
                >
                  <option value="">Select Work Center</option>
                  {workCenters.map((wc) => (
                    <option key={wc.id} value={wc.workCenter}>
                      {wc.workCenter}
                    </option>
                  ))}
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
              placeholder="Enter equipment description..."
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

export default EquipmentForm;

