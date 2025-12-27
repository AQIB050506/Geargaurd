import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import ForgotPassword from './pages/ForgotPassword';
import Dashboard from './pages/Dashboard';
import MaintenanceRequests from './pages/MaintenanceRequests';
import WorkOrderForm from './pages/WorkOrderForm';
import WorkOrderActivity from './pages/WorkOrderActivity';
import ComponentCategories from './pages/ComponentCategories';
import EquipmentCategories from './pages/EquipmentCategories';
import WorkCenters from './pages/WorkCenters';
import WorkCenterForm from './pages/WorkCenterForm';
import MachineToolsForm from './pages/MachineToolsForm';
import EquipmentList from './pages/EquipmentList';
import EquipmentForm from './pages/EquipmentForm';
import Teams from './pages/Teams';
import MaintenanceCalendar from './pages/MaintenanceCalendar';
import Reporting from './pages/Reporting';

const PrivateRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  
  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }
  
  return isAuthenticated ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/maintenance"
            element={
              <PrivateRoute>
                <MaintenanceRequests />
              </PrivateRoute>
            }
          />
          <Route
            path="/maintenance/new"
            element={
              <PrivateRoute>
                <MaintenanceRequests />
              </PrivateRoute>
            }
          />
          <Route
            path="/maintenance/:id"
            element={
              <PrivateRoute>
                <MaintenanceRequests />
              </PrivateRoute>
            }
          />
          <Route
            path="/equipment"
            element={
              <PrivateRoute>
                <EquipmentList />
              </PrivateRoute>
            }
          />
          <Route
            path="/equipment/new"
            element={
              <PrivateRoute>
                <EquipmentForm />
              </PrivateRoute>
            }
          />
          <Route
            path="/equipment/:id"
            element={
              <PrivateRoute>
                <EquipmentForm />
              </PrivateRoute>
            }
          />
          <Route
            path="/equipment-categories"
            element={
              <PrivateRoute>
                <EquipmentCategories />
              </PrivateRoute>
            }
          />
          <Route
            path="/teams"
            element={
              <PrivateRoute>
                <Teams />
              </PrivateRoute>
            }
          />
          <Route
            path="/calendar"
            element={
              <PrivateRoute>
                <MaintenanceCalendar />
              </PrivateRoute>
            }
          />
          <Route
            path="/reporting"
            element={
              <PrivateRoute>
                <Reporting />
              </PrivateRoute>
            }
          />
          <Route
            path="/workorder/new"
            element={
              <PrivateRoute>
                <WorkOrderForm />
              </PrivateRoute>
            }
          />
          <Route
            path="/workorder/:id"
            element={
              <PrivateRoute>
                <WorkOrderForm />
              </PrivateRoute>
            }
          />
          <Route
            path="/workorder/:id/activity"
            element={
              <PrivateRoute>
                <WorkOrderActivity />
              </PrivateRoute>
            }
          />
          <Route
            path="/components"
            element={
              <PrivateRoute>
                <ComponentCategories />
              </PrivateRoute>
            }
          />
          <Route
            path="/workcenters"
            element={
              <PrivateRoute>
                <WorkCenters />
              </PrivateRoute>
            }
          />
          <Route
            path="/workcenters/new"
            element={
              <PrivateRoute>
                <WorkCenterForm />
              </PrivateRoute>
            }
          />
          <Route
            path="/workcenters/:id"
            element={
              <PrivateRoute>
                <WorkCenterForm />
              </PrivateRoute>
            }
          />
          <Route
            path="/machinetools/new"
            element={
              <PrivateRoute>
                <MachineToolsForm />
              </PrivateRoute>
            }
          />
          <Route
            path="/machinetools/:id"
            element={
              <PrivateRoute>
                <MachineToolsForm />
              </PrivateRoute>
            }
          />
          <Route path="/" element={<Navigate to="/dashboard" />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;

