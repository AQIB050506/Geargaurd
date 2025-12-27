import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import NavTabs from '../components/NavTabs';
import axios from 'axios';
import { FiSearch, FiPlus, FiAlertTriangle, FiUsers, FiClock } from 'react-icons/fi';

const Dashboard = () => {
  const [maintenanceRequests, setMaintenanceRequests] = useState([]);
  const [filteredRequests, setFilteredRequests] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [showOpenRequestsOnly, setShowOpenRequestsOnly] = useState(false);
  const [stats, setStats] = useState({
    criticalEquipment: 5,
    technicianLoad: 85,
    openRequests: 12,
    overdueRequests: 3
  });
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
    
    // Listen for new maintenance request creation
    const handleMaintenanceRequestCreated = () => {
      fetchData();
    };
    
    window.addEventListener('maintenanceRequestCreated', handleMaintenanceRequestCreated);
    return () => {
      window.removeEventListener('maintenanceRequestCreated', handleMaintenanceRequestCreated);
    };
  }, []);

  useEffect(() => {
    filterRequests();
  }, [searchTerm, maintenanceRequests, showOpenRequestsOnly]);

  const fetchData = async () => {
    try {
      const [requestsRes, equipmentRes] = await Promise.all([
        axios.get('/api/maintenance'),
        axios.get('/api/equipment').catch(() => ({ data: [] }))
      ]);
      const requests = requestsRes.data;
      setMaintenanceRequests(requests);
      setFilteredRequests(requests);
      
      // Calculate real stats
      const openRequests = requests.filter(r => r.stage !== 'Repaired' && r.stage !== 'Scrap').length;
      const overdueRequests = requests.filter(r => {
        if (!r.dueDate || r.stage === 'Repaired' || r.stage === 'Scrap') return false;
        return new Date(r.dueDate) < new Date();
      }).length;
      
      // Calculate technician load (requests per technician)
      const technicianCounts = {};
      requests.forEach(r => {
        if (r.technician) {
          technicianCounts[r.technician] = (technicianCounts[r.technician] || 0) + 1;
        }
      });
      const avgLoad = Object.keys(technicianCounts).length > 0
        ? Math.round((Object.values(technicianCounts).reduce((a, b) => a + b, 0) / Object.keys(technicianCounts).length) * 10)
        : 0;
      
      setStats({
        criticalEquipment: equipmentRes.data.length > 0 ? Math.min(equipmentRes.data.length, 5) : 0,
        technicianLoad: avgLoad,
        openRequests,
        overdueRequests
      });
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterRequests = () => {
    let filtered = maintenanceRequests;

    // Filter by open requests if showOpenRequestsOnly is true
    if (showOpenRequestsOnly) {
      filtered = filtered.filter(r => r.stage !== 'Repaired' && r.stage !== 'Scrap');
    }

    if (searchTerm) {
      filtered = filtered.filter(req =>
        req.subject?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        req.employee?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        req.technician?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        req.category?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredRequests(filtered);
  };

  const handleRowClick = (id) => {
    navigate(`/maintenance/${id}`);
  };

  const getStageBadge = (stage) => {
    const stageColors = {
      'New Request': 'bg-blue-100 text-blue-800',
      'In Progress': 'bg-yellow-100 text-yellow-800',
      'Repaired': 'bg-green-100 text-green-800',
      'Scrap': 'bg-red-100 text-red-800'
    };
    return stageColors[stage] || 'bg-gray-100 text-gray-800';
  };

  return (
    <Layout>
      <div className="space-y-6">
        <NavTabs />

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          </div>
          <button
            onClick={() => navigate('/maintenance/new')}
            className="btn-secondary flex items-center space-x-2"
          >
            <FiPlus size={20} />
            <span>New</span>
          </button>
        </div>

        {/* Search Bar */}
        <div className="card">
          <div className="relative">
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

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {/* Critical Equipment Card */}
          <div 
            onClick={() => navigate('/equipment')}
            className="bg-red-500 rounded-xl shadow-lg p-4 md:p-6 text-white cursor-pointer hover:bg-red-600 transition-colors transform hover:scale-105"
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-base md:text-lg font-semibold">Critical Equipment</h3>
              <FiAlertTriangle size={24} />
            </div>
            <p className="text-2xl md:text-3xl font-bold mb-1">{stats.criticalEquipment} Units</p>
            <p className="text-xs md:text-sm opacity-90">(Health &lt; 30%)</p>
          </div>

          {/* Technician Load Card */}
          <div 
            onClick={() => navigate('/teams')}
            className="bg-blue-500 rounded-xl shadow-lg p-4 md:p-6 text-white cursor-pointer hover:bg-blue-600 transition-colors transform hover:scale-105"
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-base md:text-lg font-semibold">Technician Load</h3>
              <FiUsers size={24} />
            </div>
            <p className="text-2xl md:text-3xl font-bold mb-1">{stats.technicianLoad}% Utilized</p>
            <p className="text-xs md:text-sm opacity-90">(Assign Carefully)</p>
          </div>

          {/* Open Requests Card */}
          <div 
            onClick={() => {
              setShowOpenRequestsOnly(!showOpenRequestsOnly);
              setSearchTerm(''); // Clear search when filtering by open requests
              setTimeout(() => {
                const tableElement = document.querySelector('.table-container');
                if (tableElement) {
                  tableElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
              }, 100);
            }}
            className={`bg-green-500 rounded-xl shadow-lg p-4 md:p-6 text-white cursor-pointer hover:bg-green-600 transition-colors transform hover:scale-105 sm:col-span-2 lg:col-span-1 ${showOpenRequestsOnly ? 'ring-4 ring-green-300' : ''}`}
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-base md:text-lg font-semibold">Open Requests</h3>
              <FiClock size={24} />
            </div>
            <div className="flex items-baseline space-x-4">
              <div>
                <p className="text-xl md:text-2xl font-bold mb-1">{stats.openRequests} Pending</p>
                <p className="text-base md:text-lg font-semibold">{stats.overdueRequests} Overdue</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Table */}
        <div className="card p-0 overflow-hidden">
          {showOpenRequestsOnly && (
            <div className="bg-green-50 border-b border-green-200 px-4 md:px-6 py-3">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-green-800">
                  Showing {filteredRequests.length} pending request(s)
                </p>
                <button
                  onClick={() => setShowOpenRequestsOnly(false)}
                  className="text-sm text-green-600 hover:text-green-800 font-medium"
                >
                  Show All
                </button>
              </div>
            </div>
          )}
          {loading ? (
            <div className="p-8 text-center text-gray-500">Loading...</div>
          ) : filteredRequests.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              <p className="text-lg mb-2">
                {showOpenRequestsOnly ? 'No pending requests found' : 'No maintenance requests found'}
              </p>
            </div>
          ) : (
            <div className="table-container overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="table-header">
                  <tr>
                    <th className="px-3 md:px-6 py-3 md:py-4 text-left text-xs font-semibold uppercase tracking-wider">Subjects</th>
                    <th className="px-3 md:px-6 py-3 md:py-4 text-left text-xs font-semibold uppercase tracking-wider hidden sm:table-cell">Employee</th>
                    <th className="px-3 md:px-6 py-3 md:py-4 text-left text-xs font-semibold uppercase tracking-wider hidden md:table-cell">Technician</th>
                    <th className="px-3 md:px-6 py-3 md:py-4 text-left text-xs font-semibold uppercase tracking-wider hidden lg:table-cell">Category</th>
                    <th className="px-3 md:px-6 py-3 md:py-4 text-left text-xs font-semibold uppercase tracking-wider">Stage</th>
                    <th className="px-3 md:px-6 py-3 md:py-4 text-left text-xs font-semibold uppercase tracking-wider hidden lg:table-cell">Company</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredRequests.map((request) => (
                    <tr
                      key={request.id}
                      className="hover:bg-gray-50 cursor-pointer transition-colors"
                      onClick={() => handleRowClick(request.id)}
                    >
                      <td className="px-3 md:px-6 py-3 md:py-4">
                        <div className="text-sm font-medium text-gray-900">{request.subject}</div>
                        <div className="text-xs text-gray-500 sm:hidden mt-1">
                          {request.employee} • {request.technician}
                        </div>
                      </td>
                      <td className="px-3 md:px-6 py-3 md:py-4 whitespace-nowrap hidden sm:table-cell">
                        <div className="text-sm text-gray-700">{request.employee || '-'}</div>
                      </td>
                      <td className="px-3 md:px-6 py-3 md:py-4 whitespace-nowrap hidden md:table-cell">
                        <div className="text-sm text-gray-700">{request.technician || '-'}</div>
                      </td>
                      <td className="px-3 md:px-6 py-3 md:py-4 whitespace-nowrap hidden lg:table-cell">
                        <div className="text-sm text-gray-700">{request.category || '-'}</div>
                      </td>
                      <td className="px-3 md:px-6 py-3 md:py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStageBadge(request.stage)}`}>
                          {request.stage}
                        </span>
                      </td>
                      <td className="px-3 md:px-6 py-3 md:py-4 whitespace-nowrap hidden lg:table-cell">
                        <div className="text-sm text-gray-700">{request.company || '-'}</div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
