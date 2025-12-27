import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Layout from '../components/Layout';
import NavTabs from '../components/NavTabs';
import axios from 'axios';
import { FiSave, FiX, FiCalendar, FiUser, FiTool } from 'react-icons/fi';
import { saveMaintenanceRequest } from '../services/firestoreService';

const MaintenanceRequests = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const worksheetRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [equipment, setEquipment] = useState([]);
  const [workCenters, setWorkCenters] = useState([]);
  const [teams, setTeams] = useState([]);
  const [equipmentCategories, setEquipmentCategories] = useState([]);
  const [activeTab, setActiveTab] = useState('notes');
  const [showWorksheet, setShowWorksheet] = useState(false);
  const [worksheetComments, setWorksheetComments] = useState('');
  const [equipmentMaintenanceStages, setEquipmentMaintenanceStages] = useState({});
  const [formData, setFormData] = useState({
    subject: '',
    createdBy: '',
    maintenanceFor: 'Equipment',
    equipmentId: '',
    workCenterId: '',
    category: '',
    requestDate: '',
    maintenanceType: 'Corrective',
    team: '',
    technician: '',
    scheduledDate: '',
    duration: '00:00',
    priority: 1,
    company: '',
    stage: 'New Request',
    notes: '',
    instructions: ''
  });

  useEffect(() => {
    fetchData();
    if (id && id !== 'new') {
      fetchRequest();
    } else {
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      setFormData(prev => ({ ...prev, createdBy: user.name || 'Mitchell Admin' }));
      
      // Check for equipmentId in URL params
      const urlParams = new URLSearchParams(window.location.search);
      const equipmentId = urlParams.get('equipmentId');
      if (equipmentId) {
        setFormData(prev => ({ 
          ...prev, 
          maintenanceFor: 'Equipment',
          equipmentId 
        }));
      }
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
      const [equipmentRes, workCentersRes, teamsRes, categoriesRes] = await Promise.all([
        axios.get('/api/equipment'),
        axios.get('/api/workcenters'),
        axios.get('/api/teams'),
        axios.get('/api/equipment-categories')
      ]);
      setEquipment(equipmentRes.data);
      setWorkCenters(workCentersRes.data);
      setTeams(teamsRes.data);
      setEquipmentCategories(categoriesRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const fetchRequest = async () => {
    try {
      const response = await axios.get(`/api/maintenance/${id}`);
      setFormData(response.data);
      setWorksheetComments(response.data.worksheetComments || '');
      setEquipmentMaintenanceStages(response.data.equipmentMaintenanceStages || {});
    } catch (error) {
      console.error('Error fetching request:', error);
    }
  };

  const handleStageChange = async (newStage) => {
    try {
      await axios.put(`/api/maintenance/${id}`, { ...formData, stage: newStage });
      setFormData(prev => ({ ...prev, stage: newStage }));
    } catch (error) {
      console.error('Error updating stage:', error);
      alert('Error updating stage. Please try again.');
    }
  };

  const handleWorksheetClick = () => {
    setShowWorksheet(true);
    // Scroll to worksheet section after a brief delay
    setTimeout(() => {
      if (worksheetRef.current) {
        worksheetRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  const handleWorksheetSave = async () => {
    try {
      await axios.put(`/api/maintenance/${id}`, { 
        ...formData, 
        worksheetComments,
        equipmentMaintenanceStages 
      });
      alert('Worksheet comments saved successfully!');
      setShowWorksheet(false);
    } catch (error) {
      console.error('Error saving worksheet:', error);
      alert('Error saving worksheet. Please try again.');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // Clear opposite field when switching between Equipment and Work Center
    if (name === 'maintenanceFor') {
      setFormData({
        ...formData,
        maintenanceFor: value,
        equipmentId: value === 'Work Center' ? '' : formData.equipmentId,
        workCenterId: value === 'Equipment' ? '' : formData.workCenterId
      });
    } else {
      setFormData({
        ...formData,
        [name]: value
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.subject) {
      alert('Please enter a subject');
      return;
    }
    
    if (formData.maintenanceFor === 'Equipment' && !formData.equipmentId) {
      alert('Please select an equipment');
      return;
    }
    
    if (formData.maintenanceFor === 'Work Center' && !formData.workCenterId) {
      alert('Please select a work center');
      return;
    }
    
    setLoading(true);

    try {
      const dataToSave = {
        ...formData,
        worksheetComments: worksheetComments,
        equipmentMaintenanceStages: equipmentMaintenanceStages
      };
      
      // Save to API first (fast, local server)
      let savedId = id;
      if (id && id !== 'new') {
        await axios.put(`/api/maintenance/${id}`, dataToSave);
        savedId = id;
      } else {
        const response = await axios.post('/api/maintenance', dataToSave);
        savedId = response.data.id;
        dataToSave.id = savedId;
        // Trigger dashboard and calendar refresh
        window.dispatchEvent(new CustomEvent('maintenanceRequestCreated'));
      }
      
      // Navigate immediately after API save (fast response)
      navigate('/dashboard');
      
      // Sync to Firestore in background (optional backup - non-blocking)
      if (savedId) {
        saveMaintenanceRequest({ ...dataToSave, id: savedId }).catch(err => {
          console.error('Error syncing to Firestore (non-critical):', err);
        });
      }
    } catch (error) {
      console.error('Error saving request:', error);
      alert(error.response?.data?.message || 'Error saving request. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const stages = ['New Request', 'In Progress', 'Repaired', 'Scrap'];
  const currentStageIndex = stages.indexOf(formData.stage);

  return (
    <Layout>
      <div className="max-w-7xl mx-auto space-y-6">
        <NavTabs 
          onWorksheetClick={handleWorksheetClick}
          showWorksheetButton={id && id !== 'new'}
        />

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
            <button
              onClick={() => {
                setFormData({
                  subject: '',
                  createdBy: formData.createdBy || JSON.parse(localStorage.getItem('user') || '{}').name || 'Mitchell Admin',
                  maintenanceFor: 'Equipment',
                  equipmentId: '',
                  workCenterId: '',
                  category: '',
                  requestDate: '',
                  maintenanceType: 'Corrective',
                  team: '',
                  technician: '',
                  scheduledDate: '',
                  duration: '00:00',
                  priority: 1,
                  company: '',
                  stage: 'New Request',
                  notes: '',
                  instructions: ''
                });
                setWorksheetComments('');
                setEquipmentMaintenanceStages({});
                navigate('/maintenance/new');
              }}
              className="btn-secondary w-full sm:w-auto"
            >
              New
            </button>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Maintenance Requests {id && id !== 'new' && `- ${formData.subject}`}
            </h1>
          </div>
        </div>

        {/* Stages Breadcrumb */}
        <div className="card">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {stages.map((stage, index) => (
                <React.Fragment key={stage}>
                  <div className="flex items-center">
                    {id && id !== 'new' ? (
                      <button
                        onClick={() => handleStageChange(stage)}
                        disabled={index > currentStageIndex + 1}
                        className={`px-3 md:px-4 py-2 rounded-lg transition-colors ${
                          index <= currentStageIndex
                            ? 'bg-primary-100 text-primary-700 font-semibold hover:bg-primary-200'
                            : index === currentStageIndex + 1
                            ? 'bg-gray-200 text-gray-600 font-medium hover:bg-gray-300 cursor-pointer'
                            : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        }`}
                      >
                        {stage}
                      </button>
                    ) : (
                      <div
                        className={`px-3 md:px-4 py-2 rounded-lg ${
                          index <= currentStageIndex
                            ? 'bg-primary-100 text-primary-700 font-semibold'
                            : 'bg-gray-100 text-gray-500'
                        }`}
                      >
                        {stage}
                      </div>
                    )}
                  </div>
                  {index < stages.length - 1 && (
                    <span className="mx-1 md:mx-2 text-gray-400 hidden sm:inline">›</span>
                  )}
                </React.Fragment>
              ))}
            </div>
            {/* Status Badge - Right side - Shows actual stage like dashboard */}
            {id && id !== 'new' && (
              <div className="flex items-center">
                <span className={`px-4 py-2 text-sm font-semibold rounded-full ${
                  formData.stage === 'New Request' ? 'bg-blue-100 text-blue-800' :
                  formData.stage === 'In Progress' ? 'bg-yellow-100 text-yellow-800' :
                  formData.stage === 'Repaired' ? 'bg-green-100 text-green-800' :
                  formData.stage === 'Scrap' ? 'bg-red-100 text-red-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {formData.stage || 'New Request'}
                </span>
              </div>
            )}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
            {/* Left Column - Main Form */}
            <div className="lg:col-span-2 space-y-6">
              <div className="card">
                <h2 className="text-xl font-semibold mb-4">Request Details</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Subject? <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="input-field"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Created By
                    </label>
                    <input
                      type="text"
                      name="createdBy"
                      value={formData.createdBy}
                      onChange={handleChange}
                      className="input-field"
                      readOnly
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Maintenance For <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="maintenanceFor"
                      value={formData.maintenanceFor}
                      onChange={handleChange}
                      className="input-field"
                      required
                    >
                      <option value="Equipment">Equipment</option>
                      <option value="Work Center">Work Center</option>
                    </select>
                  </div>

                  {formData.maintenanceFor === 'Equipment' ? (
                    <>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Equipment <span className="text-red-500">*</span>
                        </label>
                        <select
                          name="equipmentId"
                          value={formData.equipmentId}
                          onChange={(e) => {
                            const selectedEq = equipment.find(eq => eq.id === e.target.value);
                            setFormData({
                              ...formData,
                              equipmentId: e.target.value,
                              equipmentName: selectedEq ? `${selectedEq.name}/${selectedEq.serialNumber}` : '',
                              employee: selectedEq ? selectedEq.employee : formData.employee,
                              company: selectedEq ? selectedEq.company : formData.company
                            });
                          }}
                          className="input-field"
                          required
                        >
                          <option value="">Select Equipment</option>
                          {equipment.map((eq) => (
                            <option key={eq.id} value={eq.id}>
                              {eq.name} / {eq.serialNumber || 'N/A'}
                            </option>
                          ))}
                        </select>
                      </div>
                      
                    </>
                  ) : (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Work Center <span className="text-red-500">*</span>
                      </label>
                      <select
                        name="workCenterId"
                        value={formData.workCenterId}
                        onChange={handleChange}
                        className="input-field"
                        required
                      >
                        <option value="">Select Work Center</option>
                        {workCenters.map((wc) => (
                          <option key={wc.id} value={wc.id}>
                            {wc.workCenter}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Category
                    </label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      className="input-field"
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
                      Request Date?
                    </label>
                    <div className="relative">
                      <FiCalendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                      <input
                        type="date"
                        name="requestDate"
                        value={formData.requestDate}
                        onChange={handleChange}
                        className="input-field pl-10"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Maintenance Type
                    </label>
                    <div className="flex space-x-4">
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name="maintenanceType"
                          value="Corrective"
                          checked={formData.maintenanceType === 'Corrective'}
                          onChange={handleChange}
                          className="mr-2"
                        />
                        Corrective
                      </label>
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name="maintenanceType"
                          value="Preventive"
                          checked={formData.maintenanceType === 'Preventive'}
                          onChange={handleChange}
                          className="mr-2"
                        />
                        Preventive
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Internal Panel */}
            <div className="space-y-6">
              <div className="card">
                <h2 className="text-xl font-semibold mb-4">Internal Maintenance</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Team
                    </label>
                    <select
                      name="team"
                      value={formData.team}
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
                      Technician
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
                      Scheduled Date?
                    </label>
                    <div className="relative">
                      <FiCalendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                      <input
                        type="datetime-local"
                        name="scheduledDate"
                        value={formData.scheduledDate}
                        onChange={handleChange}
                        className="input-field pl-10"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Duration
                    </label>
                    <input
                      type="text"
                      name="duration"
                      value={formData.duration}
                      onChange={handleChange}
                      className="input-field"
                      placeholder="00:00 hours"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Priority
                    </label>
                    <div className="flex space-x-2">
                      {[1, 2, 3].map((level) => (
                        <button
                          key={level}
                          type="button"
                          onClick={() => setFormData({ ...formData, priority: level })}
                          className={`w-10 h-10 rounded border-2 flex items-center justify-center ${
                            formData.priority >= level
                              ? 'border-primary-600 bg-primary-100 text-primary-600'
                              : 'border-gray-300 text-gray-400'
                          }`}
                        >
                          <FiTool size={16} />
                        </button>
                      ))}
                    </div>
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
                </div>
              </div>
            </div>
          </div>

          {/* Notes and Instructions Tabs */}
          <div className="card">
            <div className="border-b border-gray-200 mb-4">
              <div className="flex space-x-4">
                <button
                  type="button"
                  onClick={() => setActiveTab('notes')}
                  className={`px-4 py-2 font-medium ${
                    activeTab === 'notes'
                      ? 'border-b-2 border-primary-600 text-primary-600'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Notes
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('instructions')}
                  className={`px-4 py-2 font-medium ${
                    activeTab === 'instructions'
                      ? 'border-b-2 border-primary-600 text-primary-600'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Instructions
                </button>
              </div>
            </div>

            <div>
              {activeTab === 'notes' ? (
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  rows="6"
                  className="input-field w-full"
                  placeholder="Enter notes..."
                />
              ) : (
                <textarea
                  name="instructions"
                  value={formData.instructions}
                  onChange={handleChange}
                  rows="6"
                  className="input-field w-full"
                  placeholder="Enter instructions..."
                />
              )}
            </div>
          </div>

          {/* Worksheet Section */}
          {showWorksheet && id && id !== 'new' && (
            <div ref={worksheetRef} className="card border-2 border-primary-200">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">Worksheet Comments</h2>
                <button
                  type="button"
                  onClick={() => setShowWorksheet(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <FiX size={20} />
                </button>
              </div>
              <textarea
                value={worksheetComments}
                onChange={(e) => setWorksheetComments(e.target.value)}
                rows="6"
                className="input-field w-full mb-4"
                placeholder="Enter worksheet comments..."
              />
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleWorksheetSave}
                  className="btn-primary"
                >
                  Save Comments
                </button>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-end gap-4">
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
              <span>{loading ? 'Saving...' : 'Save'}</span>
            </button>
          </div>
        </form>
      </div>
    </Layout>
  );
};

export default MaintenanceRequests;

