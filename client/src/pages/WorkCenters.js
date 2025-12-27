import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import NavTabs from '../components/NavTabs';
import axios from 'axios';
import { FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi';

const WorkCenters = () => {
  const [workCenters, setWorkCenters] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchWorkCenters();
    
    // Listen for work center updates
    const handleWorkCenterUpdate = () => {
      fetchWorkCenters();
    };
    
    window.addEventListener('workCenterUpdated', handleWorkCenterUpdate);
    return () => {
      window.removeEventListener('workCenterUpdated', handleWorkCenterUpdate);
    };
  }, []);

  const fetchWorkCenters = async () => {
    try {
      const response = await axios.get('/api/workcenters');
      setWorkCenters(response.data);
    } catch (error) {
      console.error('Error fetching work centers:', error);
    }
  };

  const handleEdit = (workCenter) => {
    navigate(`/workcenters/${workCenter.id}`);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this work center?')) {
      try {
        await axios.delete(`/api/workcenters/${id}`);
        fetchWorkCenters();
      } catch (error) {
        console.error('Error deleting work center:', error);
        alert('Error deleting work center. Please try again.');
      }
    }
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto space-y-6">
        <NavTabs />

        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Work Center</h1>
            <p className="text-gray-600 mt-1">Note- Must create a work center proper form view with respective field that are needed in work center for maintenance request.</p>
          </div>
          <button
            onClick={() => navigate('/workcenters/new')}
            className="btn-primary flex items-center space-x-2"
          >
            <FiPlus size={20} />
            <span>New Work Center</span>
          </button>
        </div>

        {/* Table */}
        <div className="card p-0 overflow-hidden">
          <div className="table-container">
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
                {workCenters.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="px-6 py-8 text-center text-gray-500">
                      No work centers found. Add a new work center to get started.
                    </td>
                  </tr>
                ) : (
                  workCenters.map((wc) => (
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
                            onClick={() => handleEdit(wc)}
                            className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                            title="Edit"
                          >
                            <FiEdit2 size={18} />
                          </button>
                          <button
                            onClick={() => handleDelete(wc.id)}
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

export default WorkCenters;
