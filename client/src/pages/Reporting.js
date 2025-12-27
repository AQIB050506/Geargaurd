import React, { useState } from 'react';
import Layout from '../components/Layout';
import NavTabs from '../components/NavTabs';
import axios from 'axios';
import { FiFileText, FiDownload } from 'react-icons/fi';

const Reporting = () => {
  const [loading, setLoading] = useState({});

  const exportToCSV = (data, filename, headerMap) => {
    if (!data || data.length === 0) {
      alert('No data available to export.');
      return;
    }

    // Extract headers and their corresponding data field names
    const headers = Object.keys(headerMap);
    const fieldNames = Object.values(headerMap);

    const csvContent = [
      headers.join(','),
      ...data.map(row => fieldNames.map(fieldName => {
        // Handle nested fields like equipmentName or workCenter name
        let value = '';
        if (fieldName.includes('.')) {
          const parts = fieldName.split('.');
          value = parts.reduce((obj, part) => obj?.[part], row) || '';
        } else {
          value = row[fieldName] || '';
        }
        return `"${value.toString().replace(/"/g, '""')}"`;
      }).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const generateWorkOrderReport = async () => {
    setLoading({ ...loading, workOrder: true });
    try {
      const response = await axios.get('/api/workorders');
      const headerMap = {
        'Name': 'name',
        'Component': 'component',
        'Work Category': 'workCategory',
        'Company': 'company',
        'Assigned To': 'assignedTo',
        'Status': 'status',
        'Due Date': 'dueDate',
        'Maintenance Type': 'maintenanceType'
      };
      if (response.data && response.data.length > 0) {
        exportToCSV(response.data, `work-orders-${new Date().toISOString().split('T')[0]}.csv`, headerMap);
        alert(`Report generated successfully! ${response.data.length} work order(s) exported.`);
      } else {
        alert('No work orders found to generate report.');
      }
    } catch (error) {
      console.error('Error generating report:', error);
      alert('Error generating report. Please try again.');
    } finally {
      setLoading({ ...loading, workOrder: false });
    }
  };

  const generateEquipmentReport = async () => {
    setLoading({ ...loading, equipment: true });
    try {
      const response = await axios.get('/api/equipment');
      const headerMap = {
        'Name': 'name',
        'Equipment Category': 'equipmentCategory',
        'Company': 'company',
        'Employee': 'employee',
        'Department': 'department',
        'Serial Number': 'serialNumber',
        'Technician': 'technician'
      };
      if (response.data && response.data.length > 0) {
        exportToCSV(response.data, `equipment-${new Date().toISOString().split('T')[0]}.csv`, headerMap);
        alert(`Report generated successfully! ${response.data.length} equipment item(s) exported.`);
      } else {
        alert('No equipment found to generate report.');
      }
    } catch (error) {
      console.error('Error generating report:', error);
      alert('Error generating report. Please try again.');
    } finally {
      setLoading({ ...loading, equipment: false });
    }
  };

  const generateMaintenanceReport = async () => {
    setLoading({ ...loading, maintenance: true });
    try {
      const response = await axios.get('/api/maintenance');
      const headerMap = {
        'Subject': 'subject',
        'Created By': 'createdBy',
        'Employee': 'employee',
        'Technician': 'technician',
        'Category': 'category',
        'Stage': 'stage',
        'Company': 'company',
        'Request Date': 'requestDate',
        'Scheduled Date': 'scheduledDate',
        'Priority': 'priority',
        'Maintenance Type': 'maintenanceType',
        'Maintenance For': 'maintenanceFor'
      };
      if (response.data && response.data.length > 0) {
        exportToCSV(response.data, `maintenance-requests-${new Date().toISOString().split('T')[0]}.csv`, headerMap);
        alert(`Report generated successfully! ${response.data.length} maintenance request(s) exported.`);
      } else {
        alert('No maintenance requests found to generate report.');
      }
    } catch (error) {
      console.error('Error generating report:', error);
      alert('Error generating report. Please try again.');
    } finally {
      setLoading({ ...loading, maintenance: false });
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        <NavTabs />

        <div className="card">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Maintenance Reports</h1>
          <p className="text-gray-600 mb-6">
            Maintenance Reports for requests to track the process.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Report Cards */}
            <div className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center space-x-4 mb-4">
                <div className="p-3 bg-primary-100 rounded-lg">
                  <FiFileText className="text-primary-600" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Work Order Report</h3>
                  <p className="text-sm text-gray-500">All work orders</p>
                </div>
              </div>
              <button 
                onClick={generateWorkOrderReport}
                disabled={loading.workOrder}
                className="btn-secondary w-full flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                <FiDownload size={18} />
                <span>{loading.workOrder ? 'Generating...' : 'Generate Report'}</span>
              </button>
            </div>

            <div className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center space-x-4 mb-4">
                <div className="p-3 bg-green-100 rounded-lg">
                  <FiFileText className="text-green-600" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Equipment Report</h3>
                  <p className="text-sm text-gray-500">Equipment status</p>
                </div>
              </div>
              <button 
                onClick={generateEquipmentReport}
                disabled={loading.equipment}
                className="btn-secondary w-full flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                <FiDownload size={18} />
                <span>{loading.equipment ? 'Generating...' : 'Generate Report'}</span>
              </button>
            </div>

            <div className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center space-x-4 mb-4">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <FiFileText className="text-blue-600" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Maintenance Report</h3>
                  <p className="text-sm text-gray-500">Maintenance requests</p>
                </div>
              </div>
              <button 
                onClick={generateMaintenanceReport}
                disabled={loading.maintenance}
                className="btn-secondary w-full flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                <FiDownload size={18} />
                <span>{loading.maintenance ? 'Generating...' : 'Generate Report'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Reporting;

