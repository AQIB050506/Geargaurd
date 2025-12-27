import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import NavTabs from '../components/NavTabs';
import axios from 'axios';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const MaintenanceCalendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState('week');
  const [scheduledRequests, setScheduledRequests] = useState([]);
  const navigate = useNavigate();

  const daysOfWeek = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const hours = Array.from({ length: 16 }, (_, i) => i + 8); // 8 AM to 11 PM

  const getWeekDates = () => {
    const startOfWeek = new Date(currentDate);
    const day = startOfWeek.getDay();
    const diff = startOfWeek.getDate() - day + (day === 0 ? -6 : 1); // Adjust to Monday
    startOfWeek.setDate(diff);
    
    return Array.from({ length: 7 }, (_, i) => {
      const date = new Date(startOfWeek);
      date.setDate(startOfWeek.getDate() + i);
      return date;
    });
  };

  const weekDates = getWeekDates();
  const currentDay = new Date().getDate();
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const monthName = currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });

  const navigateMonth = (direction) => {
    const newDate = new Date(currentDate);
    newDate.setMonth(newDate.getMonth() + direction);
    setCurrentDate(newDate);
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  useEffect(() => {
    fetchScheduledRequests();
    
    // Listen for new maintenance request creation
    const handleMaintenanceRequestCreated = () => {
      fetchScheduledRequests();
    };
    
    window.addEventListener('maintenanceRequestCreated', handleMaintenanceRequestCreated);
    return () => {
      window.removeEventListener('maintenanceRequestCreated', handleMaintenanceRequestCreated);
    };
  }, [currentDate]);

  const fetchScheduledRequests = async () => {
    try {
      const response = await axios.get('/api/maintenance');
      const requests = response.data.filter(req => req.scheduledDate);
      setScheduledRequests(requests);
    } catch (error) {
      console.error('Error fetching scheduled requests:', error);
    }
  };

  const getRequestForTimeSlot = (date, hour) => {
    return scheduledRequests.find(req => {
      if (!req.scheduledDate) return false;
      const scheduled = new Date(req.scheduledDate);
      const scheduledDate = scheduled.toDateString();
      const slotDate = date.toDateString();
      const scheduledHour = scheduled.getHours();
      return scheduledDate === slotDate && scheduledHour === hour;
    });
  };

  const handleRequestClick = (requestId) => {
    navigate(`/maintenance/${requestId}`);
  };

  return (
    <Layout>
      <div className="space-y-6">
        <NavTabs />

        <div className="card">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <h1 className="text-3xl font-bold text-gray-900">Maintenance Calendar</h1>
            
            <div className="flex items-center space-x-4">
              {/* View Selector */}
              <div className="flex border border-gray-300 rounded-lg overflow-hidden">
                <button
                  onClick={() => setView('week')}
                  className={`px-4 py-2 text-sm font-medium ${
                    view === 'week' ? 'bg-primary-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  Week
                </button>
                <button
                  onClick={() => setView('day')}
                  className={`px-4 py-2 text-sm font-medium border-l border-gray-300 ${
                    view === 'day' ? 'bg-primary-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  Day
                </button>
                <button
                  onClick={() => setView('month')}
                  className={`px-4 py-2 text-sm font-medium border-l border-gray-300 ${
                    view === 'month' ? 'bg-primary-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  Month
                </button>
              </div>

              {/* Today Button */}
              <button
                onClick={goToToday}
                className="btn-secondary text-sm"
              >
                Today
              </button>

              {/* Month Navigation */}
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => navigateMonth(-1)}
                  className="p-2 hover:bg-gray-100 rounded-lg"
                >
                  <FiChevronLeft size={20} />
                </button>
                <span className="text-lg font-semibold min-w-[150px] text-center">
                  {monthName}
                </span>
                <button
                  onClick={() => navigateMonth(1)}
                  className="p-2 hover:bg-gray-100 rounded-lg"
                >
                  <FiChevronRight size={20} />
                </button>
              </div>
            </div>
          </div>

          {view === 'week' && (
            <div className="border border-gray-200 rounded-lg overflow-hidden">
              {/* Calendar Grid */}
              <div className="overflow-x-auto">
                <div className="min-w-full">
                  {/* Header Row */}
                  <div className="grid grid-cols-8 border-b border-gray-200 bg-gray-50">
                    <div className="p-2 border-r border-gray-200"></div>
                    {weekDates.map((date, index) => {
                      const isToday = date.getDate() === currentDay && 
                                     date.getMonth() === currentMonth && 
                                     date.getFullYear() === currentYear;
                      return (
                        <div
                          key={index}
                          className={`p-2 text-center border-r border-gray-200 last:border-r-0 ${
                            isToday ? 'bg-red-50' : ''
                          }`}
                        >
                          <div className="text-xs text-gray-500">{daysOfWeek[index]}</div>
                          <div className={`text-lg font-semibold ${isToday ? 'text-red-600' : 'text-gray-900'}`}>
                            {date.getDate()}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Time Slots */}
                  <div className="max-h-[600px] overflow-y-auto">
                    {hours.map((hour) => {
                      const isCurrentHour = hour === new Date().getHours();
                      return (
                        <div key={hour} className="grid grid-cols-8 border-b border-gray-200">
                          <div className="p-2 border-r border-gray-200 text-sm text-gray-600 bg-gray-50">
                            {hour.toString().padStart(2, '0')}:00
                          </div>
                          {weekDates.map((date, dayIndex) => {
                            const request = getRequestForTimeSlot(date, hour);
                            return (
                              <div
                                key={dayIndex}
                                className="p-1 border-r border-gray-200 last:border-r-0 min-h-[60px] hover:bg-gray-50 relative"
                              >
                                {isCurrentHour && dayIndex === new Date().getDay() - 1 && (
                                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-red-500 z-10"></div>
                                )}
                                {request && (
                                  <div
                                    onClick={() => handleRequestClick(request.id)}
                                    className="bg-primary-600 text-white text-xs p-1 rounded cursor-pointer hover:bg-primary-700 mb-1 truncate"
                                    title={request.subject}
                                  >
                                    {request.subject}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {view === 'month' && (
            <div className="text-center text-gray-500 py-12">
              <p>Month view coming soon...</p>
              <p className="text-sm mt-2">In calendar scheduled request should be shown</p>
            </div>
          )}

          {view === 'day' && (
            <div className="text-center text-gray-500 py-12">
              <p>Day view coming soon...</p>
              <p className="text-sm mt-2">In calendar scheduled request should be shown</p>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default MaintenanceCalendar;

