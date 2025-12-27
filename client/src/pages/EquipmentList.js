import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import NavTabs from '../components/NavTabs';
import axios from 'axios';
import { FiPlus, FiSearch, FiEdit2, FiTrash2, FiBriefcase, FiCpu } from 'react-icons/fi';

const EquipmentList = () => {
  const [activeTab, setActiveTab] = useState('equipment'); // 'equipment', 'workcenter', 'machinetools'
  const [equipment, setEquipment] = useState([]);
  const [workCenters, setWorkCenters] = useState([]);
  const [machineTools, setMachineTools] = useState([]);
  const [filteredEquipment, setFilteredEquipment] = useState([]);
  const [filteredWorkCenters, setFilteredWorkCenters] = useState([]);
  const [filteredMachineTools, setFilteredMachineTools] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchAllData();
    
    // Listen for work center and machine tool updates
    const handleWorkCenterUpdate = () => {
      fetchAllData();
    };
    
    const handleMachineToolUpdate = () => {
      fetchAllData();
    };
    
    window.addEventListener('workCenterUpdated', handleWorkCenterUpdate);
    window.addEventListener('machineToolUpdated', handleMachineToolUpdate);
    return () => {
      window.removeEventListener('workCenterUpdated', handleWorkCenterUpdate);
      window.removeEventListener('machineToolUpdated', handleMachineToolUpdate);
    };
  }, []);

  const fetchAllData = async () => {
    try {
      const [equipmentRes, workCentersRes, machineToolsRes] = await Promise.all([
        axios.get('/api/equipment'),
        axios.get('/api/workcenters'),
        axios.get('/api/components')
      ]);
      setEquipment(equipmentRes.data);
      setWorkCenters(workCentersRes.data);
      setMachineTools(machineToolsRes.data);
      setFilteredEquipment(equipmentRes.data);
      setFilteredWorkCenters(workCentersRes.data);
      setFilteredMachineTools(machineToolsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const filterData = () => {
    if (activeTab === 'equipment') {
      let filtered = equipment;
      if (searchTerm) {
        filtered = filtered.filter(eq =>
          eq.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          eq.serialNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          eq.employee?.toLowerCase().includes(searchTerm.toLowerCase())
        );
      }
      setFilteredEquipment(filtered);
    } else if (activeTab === 'workcenter') {
      let filtered = workCenters;
      if (searchTerm) {
        filtered = filtered.filter(wc =>
          wc.workCenter?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          wc.code?.toLowerCase().includes(searchTerm.toLowerCase())
        );
      }
      setFilteredWorkCenters(filtered);
    } else if (activeTab === 'machinetools') {
      let filtered = machineTools;
      if (searchTerm) {
        filtered = filtered.filter(mt =>
          mt.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          mt.responsible?.toLowerCase().includes(searchTerm.toLowerCase())
        );
      }
      setFilteredMachineTools(filtered);
    }
  };

  useEffect(() => {
    filterData();
  }, [activeTab]);

  const handleRowClick = (id) => {
    if (activeTab === 'equipment') {
      navigate(`/equipment/${id}`);
    }
  };

  const handleDelete = async (id, e, type) => {
    e.stopPropagation();
    const confirmMsg = type === 'equipment' 
      ? 'Are you sure you want to delete this equipment?'
      : type === 'workcenter'
      ? 'Are you sure you want to delete this work center?'
      : 'Are you sure you want to delete this machine tool?';
      
    if (window.confirm(confirmMsg)) {
      try {
        if (type === 'equipment') {
          await axios.delete(`/api/equipment/${id}`);
        } else if (type === 'workcenter') {
          await axios.delete(`/api/workcenters/${id}`);
        } else {
          await axios.delete(`/api/components/${id}`);
        }
        fetchAllData();
      } catch (error) {
        console.error('Error deleting:', error);
        alert('Error deleting. Please try again.');
      }
    }
  };


  const handleEditWorkCenter = (wc) => {
    navigate(`/workcenters/${wc.id}`);
  };

  const handleEditMachineTools = (mt) => {
    navigate(`/machinetools/${mt.id}`);
  };

  return (
    <Layout>
      <div className="space-y-6">
        <NavTabs />

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h1 className="text-3xl font-bold text-gray-900">Equipment</h1>
          <div className="flex items-center gap-2">
            {activeTab === 'equipment' && (
              <button
                onClick={() => navigate('/equipment/new')}
                className="btn-primary flex items-center space-x-2"
              >
                <FiPlus size={20} />
                <span>New</span>
              </button>
            )}
            {activeTab === 'workcenter' && (
              <button
                onClick={() => navigate('/workcenters/new')}
                className="btn-primary flex items-center space-x-2"
              >
                <FiPlus size={20} />
                <span>New Work Center</span>
              </button>
            )}
            {activeTab === 'machinetools' && (
              <button
                onClick={() => navigate('/machinetools/new')}
                className="btn-primary flex items-center space-x-2"
              >
                <FiPlus size={20} />
                <span>New Machine & Tools</span>
              </button>
            )}
            <div className="relative flex-1 max-w-md">
              <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Q Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10"
              />
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200">
          <div className="flex space-x-4">
            <button
              onClick={() => setActiveTab('equipment')}
              className={`px-4 py-2 font-medium border-b-2 transition-colors ${
                activeTab === 'equipment'
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Equipment
            </button>
            <button
              onClick={() => setActiveTab('workcenter')}
              className={`px-4 py-2 font-medium border-b-2 transition-colors flex items-center space-x-2 ${
                activeTab === 'workcenter'
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              <FiBriefcase size={18} />
              <span>Work Center</span>
            </button>
            <button
              onClick={() => setActiveTab('machinetools')}
              className={`px-4 py-2 font-medium border-b-2 transition-colors flex items-center space-x-2 ${
                activeTab === 'machinetools'
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              <FiCpu size={18} />
              <span>Machine & Tools</span>
            </button>
          </div>
        </div>

        {/* Equipment Table */}
        {activeTab === 'equipment' && (
          <div className="card p-0 overflow-hidden">
            <div className="table-container overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="table-header">
                  <tr>
                    <th className="px-3 md:px-6 py-3 md:py-4 text-left text-xs font-semibold uppercase tracking-wider">Equipment Name</th>
                    <th className="px-3 md:px-6 py-3 md:py-4 text-left text-xs font-semibold uppercase tracking-wider hidden sm:table-cell">Employee</th>
                    <th className="px-3 md:px-6 py-3 md:py-4 text-left text-xs font-semibold uppercase tracking-wider hidden md:table-cell">Department</th>
                    <th className="px-3 md:px-6 py-3 md:py-4 text-left text-xs font-semibold uppercase tracking-wider">Serial Number</th>
                    <th className="px-3 md:px-6 py-3 md:py-4 text-left text-xs font-semibold uppercase tracking-wider hidden lg:table-cell">Technician</th>
                    <th className="px-3 md:px-6 py-3 md:py-4 text-left text-xs font-semibold uppercase tracking-wider hidden md:table-cell">Equipment Category</th>
                    <th className="px-3 md:px-6 py-3 md:py-4 text-left text-xs font-semibold uppercase tracking-wider hidden lg:table-cell">Company</th>
                    <th className="px-3 md:px-6 py-3 md:py-4 text-left text-xs font-semibold uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredEquipment.length === 0 ? (
                    <tr>
                      <td colSpan="8" className="px-6 py-8 text-center text-gray-500">
                        No equipment found. Add a new equipment to get started.
                      </td>
                    </tr>
                  ) : (
                    filteredEquipment.map((eq) => (
                      <tr
                        key={eq.id}
                        className="hover:bg-gray-50 cursor-pointer transition-colors"
                        onClick={() => handleRowClick(eq.id)}
                      >
                        <td className="px-3 md:px-6 py-3 md:py-4">
                          <div className="text-sm font-medium text-gray-900">{eq.name}</div>
                          <div className="text-xs text-gray-500 sm:hidden mt-1">
                            {eq.employee} • {eq.equipmentCategory}
                          </div>
                        </td>
                        <td className="px-3 md:px-6 py-3 md:py-4 whitespace-nowrap hidden sm:table-cell">
                          <div className="text-sm text-gray-700">{eq.employee}</div>
                        </td>
                        <td className="px-3 md:px-6 py-3 md:py-4 whitespace-nowrap hidden md:table-cell">
                          <div className="text-sm text-gray-700">{eq.department || '-'}</div>
                        </td>
                        <td className="px-3 md:px-6 py-3 md:py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-700">{eq.serialNumber}</div>
                        </td>
                        <td className="px-3 md:px-6 py-3 md:py-4 whitespace-nowrap hidden lg:table-cell">
                          <div className="text-sm text-gray-700">{eq.technician}</div>
                        </td>
                        <td className="px-3 md:px-6 py-3 md:py-4 whitespace-nowrap hidden md:table-cell">
                          <div className="text-sm text-gray-700">{eq.equipmentCategory}</div>
                        </td>
                        <td className="px-3 md:px-6 py-3 md:py-4 whitespace-nowrap hidden lg:table-cell">
                          <div className="text-sm text-gray-700">{eq.company}</div>
                        </td>
                        <td className="px-3 md:px-6 py-3 md:py-4 whitespace-nowrap">
                          <div className="flex items-center space-x-2" onClick={(e) => e.stopPropagation()}>
                            <button
                              onClick={() => handleRowClick(eq.id)}
                              className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                              title="Edit"
                            >
                              <FiEdit2 size={18} />
                            </button>
                            <button
                              onClick={(e) => handleDelete(eq.id, e, 'equipment')}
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
        )}

        {/* Work Center Table */}
        {activeTab === 'workcenter' && (
          <div className="card p-0 overflow-hidden">
            <div className="table-container overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="table-header">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">Work Center</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">Code</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">Tag</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">Alternative Workcenters</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">Cost per hour</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">Capacity Time Efficie...</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">OEE Target</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredWorkCenters.length === 0 ? (
                    <tr>
                      <td colSpan="8" className="px-6 py-8 text-center text-gray-500">
                        No work centers found. Add a new work center to get started.
                      </td>
                    </tr>
                  ) : (
                    filteredWorkCenters.map((wc) => (
                      <tr key={wc.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">{wc.workCenter}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-700">{wc.code || '-'}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-700">{wc.tag || '-'}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-700">{wc.alternativeWorkCenters || '-'}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-700">${wc.costPerHour?.toFixed(2) || '0.00'}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-700">{wc.capacityTimeEfficiency?.toFixed(2) || '-'}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-700">{wc.oeeTarget?.toFixed(2) || '-'}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => handleEditWorkCenter(wc)}
                              className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                              title="Edit"
                            >
                              <FiEdit2 size={18} />
                            </button>
                            <button
                              onClick={(e) => handleDelete(wc.id, e, 'workcenter')}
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
        )}

        {/* Machine & Tools Table */}
        {activeTab === 'machinetools' && (
          <div className="card p-0 overflow-hidden">
            <div className="table-container overflow-x-auto">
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
                  {filteredMachineTools.length === 0 ? (
                    <tr>
                      <td colSpan="4" className="px-6 py-8 text-center text-gray-500">
                        No machine tools found. Add a new machine tool to get started.
                      </td>
                    </tr>
                  ) : (
                    filteredMachineTools.map((mt) => (
                      <tr key={mt.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">{mt.name}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-700">{mt.responsible}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-700">{mt.company}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => handleEditMachineTools(mt)}
                              className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                              title="Edit"
                            >
                              <FiEdit2 size={18} />
                            </button>
                            <button
                              onClick={(e) => handleDelete(mt.id, e, 'machinetools')}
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
        )}
      </div>
    </Layout>
  );
};

export default EquipmentList;
