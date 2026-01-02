'use client';

import { useState, useEffect, useMemo } from 'react';
import { useRouter, useParams } from 'next/navigation';
import axios from 'axios';
import PriorityBadge from '../../../../components/tasks/PriorityBadge';
import DueDateIndicator from '../../../../components/tasks/DueDateIndicator';
import ThemeToggle from '../../../../components/common/ThemeToggle';
import ReassignmentDrawer from '../../../../components/workload/ReassignmentDrawer';

export default function DistributionDetails() {
  const router = useRouter();
  const params = useParams();
  const [distribution, setDistribution] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Filtering states
  const [priorityFilter, setPriorityFilter] = useState('');
  const [slaFilter, setSlaFilter] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  // Editing states
  const [editingRecord, setEditingRecord] = useState(null);
  const [editPriority, setEditPriority] = useState('medium');
  const [editDueDate, setEditDueDate] = useState('');
  const [editLoading, setEditLoading] = useState(false);
  const [editError, setEditError] = useState('');
  const [editSuccess, setEditSuccess] = useState('');

  // Workload rebalancing states
  const [agents, setAgents] = useState([]);
  const [selectedRecordIds, setSelectedRecordIds] = useState([]);
  const [selectedSourceAgentId, setSelectedSourceAgentId] = useState('');
  const [reassignDrawerOpen, setReassignDrawerOpen] = useState(false);

  useEffect(() => {
    // Check authentication
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    if (!token || user.role !== 'admin') {
      router.push('/admin/login');
      return;
    }

    // Set authorization header
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    
    // Load distribution details
    loadDistribution();
    loadAgents();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router, params.id]);

  const loadAgents = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/agents`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.data.success) {
        setAgents(response.data.agents);
      }
    } catch (err) {
      console.error('Error loading agents:', err);
    }
  };

  const handleRecordSelect = (agentId, recordId) => {
    if (selectedSourceAgentId !== agentId) {
      setSelectedSourceAgentId(agentId);
      setSelectedRecordIds([recordId]);
    } else {
      const updated = selectedRecordIds.includes(recordId)
        ? selectedRecordIds.filter(id => id !== recordId)
        : [...selectedRecordIds, recordId];
      setSelectedRecordIds(updated);
      if (updated.length === 0) {
        setSelectedSourceAgentId('');
      }
    }
  };

  const loadDistribution = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/distributions/${params.id}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.data.success) {
        setDistribution(response.data.data.distribution);
      }
    } catch (error) {
      setError('Error loading distribution details: ' + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-50 text-yellow-700 dark:bg-yellow-950/30 dark:text-yellow-400 border-yellow-100 dark:border-yellow-900/30';
      case 'in-progress':
        return 'bg-blue-50 text-blue-700 dark:bg-blue-950/30 dark:text-blue-400 border-blue-100 dark:border-blue-900/30';
      case 'completed':
        return 'bg-green-50 text-green-700 dark:bg-green-950/30 dark:text-green-400 border-green-100 dark:border-green-900/30';
      case 'failed':
        return 'bg-red-50 text-red-700 dark:bg-red-950/30 dark:text-red-400 border-red-100 dark:border-red-900/30';
      default:
        return 'bg-gray-50 text-gray-750 dark:bg-gray-800/40 dark:text-gray-400 border-gray-250 dark:border-gray-850';
    }
  };

  const getSLAStatusBadge = (status) => {
    switch (status) {
      case 'overdue':
        return 'bg-red-50 text-red-700 dark:bg-red-950/30 dark:text-red-400 border-red-100 dark:border-red-900/30';
      case 'approaching_deadline':
        return 'bg-yellow-50 text-yellow-700 dark:bg-yellow-950/30 dark:text-yellow-400 border-yellow-100 dark:border-yellow-900/30';
      case 'on_track':
      default:
        return 'bg-green-50 text-green-700 dark:bg-green-950/30 dark:text-green-400 border-green-100 dark:border-green-900/30';
    }
  };

  const getSLAStatusLabel = (status) => {
    switch (status) {
      case 'overdue':
        return 'Overdue';
      case 'approaching_deadline':
        return 'Approaching';
      case 'on_track':
      default:
        return 'On Track';
    }
  };

  const getFilteredRecords = (records) => {
    return records.filter((record) => {
      const nameMatch = (record.firstName || '').toLowerCase().includes(searchTerm.toLowerCase()) || 
                        (record.phone || '').includes(searchTerm);
      
      const priorityMatch = !priorityFilter || (record.priority || '').toLowerCase() === priorityFilter.toLowerCase();
      
      const slaMatch = !slaFilter || (record.slaStatus || 'on_track').toLowerCase() === slaFilter.toLowerCase();
      
      return nameMatch && priorityMatch && slaMatch;
    });
  };

  const openEditModal = (record) => {
    setEditingRecord(record);
    setEditPriority(record.priority || 'medium');
    if (record.dueDate) {
      const dateObj = new Date(record.dueDate);
      const tzOffset = dateObj.getTimezoneOffset() * 60000;
      const localISOTime = (new Date(dateObj - tzOffset)).toISOString().slice(0, 16);
      setEditDueDate(localISOTime);
    } else {
      setEditDueDate('');
    }
    setEditError('');
    setEditSuccess('');
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    setEditLoading(true);
    setEditError('');
    setEditSuccess('');
    try {
      const token = localStorage.getItem('token');
      const response = await axios.put(
        `${process.env.NEXT_PUBLIC_API_URL}/api/distributions/${params.id}/records/${editingRecord._id}/admin`,
        {
          priority: editPriority,
          dueDate: editDueDate ? new Date(editDueDate).toISOString() : null,
        },
        {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        }
      );

      if (response.data.success) {
        setEditSuccess('Record updated successfully!');
        await loadDistribution();
        setTimeout(() => {
          setEditingRecord(null);
        }, 800);
      }
    } catch (err) {
      setEditError(err.response?.data?.message || 'Error updating record details');
    } finally {
      setEditLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center font-sans">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-sm font-semibold text-gray-500 dark:text-gray-400">Loading distribution details...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center font-sans">
        <div className="text-center p-8 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl max-w-md shadow-sm">
          <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-950/20 text-red-600 dark:text-red-400 flex items-center justify-center mx-auto mb-4">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <p className="text-sm font-bold text-gray-900 dark:text-white mb-4">{error}</p>
          <button
            onClick={() => router.push('/admin/dashboard')}
            className="px-5 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 font-bold text-xs shadow-md shadow-blue-500/10 transition-all cursor-pointer"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  if (!distribution) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center font-sans">
        <div className="text-center p-8 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl max-w-md shadow-sm">
          <p className="text-sm font-bold text-gray-600 dark:text-gray-400 mb-4">Distribution not found</p>
          <button
            onClick={() => router.push('/admin/dashboard')}
            className="px-5 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 font-bold text-xs shadow-md shadow-blue-500/10 transition-all cursor-pointer"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-50 flex flex-col font-sans transition-colors duration-200">
      {/* Header */}
      <div className="bg-white/90 dark:bg-gray-900/90 border-b border-gray-200/80 dark:border-gray-800/80 sticky top-0 z-30 shadow-sm backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <button
                onClick={() => router.push('/admin/dashboard')}
                className="mr-4 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <h1 className="text-xl font-extrabold text-gray-900 dark:text-white tracking-tight">Distribution Details</h1>
            </div>
            <div className="flex items-center gap-3">
              <ThemeToggle />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-grow">
        {/* Distribution Info */}
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm mb-8">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Distribution Information</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-1">File Name</p>
              <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">{distribution.fileName}</p>
            </div>
            <div>
              <p className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-1">Total Records</p>
              <p className="text-sm font-extrabold text-gray-900 dark:text-white">{distribution.totalRecords}</p>
            </div>
            <div>
              <p className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-1">Upload Date</p>
              <p className="text-sm font-semibold text-gray-900 dark:text-white">{new Date(distribution.createdAt).toLocaleDateString()}</p>
            </div>
            <div>
              <p className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-1">Status</p>
              <div>
                <span className={`inline-flex px-2.5 py-0.5 text-xs font-bold rounded-full border mt-1 ${getStatusColor(distribution.status)}`}>
                  {distribution.status}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Filters Panel */}
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <h2 className="text-base font-bold text-gray-900 dark:text-white mr-auto mb-2 md:mb-0">Filter Records</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full md:w-auto md:flex md:items-center">
              {/* Search input */}
              <div className="relative w-full md:w-64">
                <input
                  type="text"
                  placeholder="Search name or phone..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full text-xs font-semibold border border-gray-200 dark:border-gray-800 rounded-xl pl-9 pr-4 py-3 bg-gray-50/50 dark:bg-gray-950 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-gray-900 dark:text-white transition-all duration-200"
                />
                <span className="absolute left-3.5 top-3.5 text-gray-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </span>
              </div>

              {/* Priority Filter */}
              <select
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
                className="text-xs font-semibold border border-gray-200 dark:border-gray-800 rounded-xl px-3.5 py-3 bg-gray-50/50 dark:bg-gray-950 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-gray-900 dark:text-white transition-all duration-200"
              >
                <option value="">All Priorities</option>
                <option value="low">Low Priority</option>
                <option value="medium">Medium Priority</option>
                <option value="high">High Priority</option>
                <option value="critical">Critical Priority</option>
              </select>

              {/* SLA Filter */}
              <select
                value={slaFilter}
                onChange={(e) => setSlaFilter(e.target.value)}
                className="text-xs font-semibold border border-gray-200 dark:border-gray-800 rounded-xl px-3.5 py-3 bg-gray-50/50 dark:bg-gray-950 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-gray-900 dark:text-white transition-all duration-200"
              >
                <option value="">All SLA Statuses</option>
                <option value="on_track">On Track</option>
                <option value="approaching_deadline">Approaching</option>
                <option value="overdue">Overdue</option>
              </select>
            </div>
          </div>
        </div>

        {/* Agents and Records */}
        <div className="space-y-8">
          {distribution.agents.map((agent, index) => {
            const filteredRecords = getFilteredRecords(agent.records);
            const agentIdStr = (agent.agentId?._id || agent.agentId || '').toString();
            
            return (
              <div key={agent._id} className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-sm overflow-hidden transition-all duration-200 hover:shadow-md">
                <div className="p-6 border-b border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/50">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                      <h3 className="text-base font-bold text-gray-900 dark:text-white">
                        Agent {index + 1}: {agent.agentName}
                      </h3>
                      <p className="text-xs font-semibold text-gray-550 dark:text-gray-400 mt-0.5">{agent.agentEmail}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      {selectedSourceAgentId === agentIdStr && selectedRecordIds.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setReassignDrawerOpen(true)}
                          className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-md shadow-blue-500/10 transition-all cursor-pointer flex items-center gap-1.5 animate-in fade-in"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                          </svg>
                          Bulk Reassign ({selectedRecordIds.length})
                        </button>
                      )}
                      <div className="text-xs font-bold text-gray-500 dark:text-gray-400 bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 px-3.5 py-1.5 rounded-xl">
                        Assigned: {agent.assignedCount} records ({filteredRecords.length} filtered)
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-800">
                    <thead className="bg-gray-50 dark:bg-gray-950/40">
                      <tr>
                        <th className="px-6 py-3.5 text-left text-[11px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider w-10">
                          <input 
                            type="checkbox"
                            checked={selectedSourceAgentId === agentIdStr && selectedRecordIds.length === filteredRecords.length && filteredRecords.length > 0}
                            onChange={() => {
                              if (selectedSourceAgentId === agentIdStr && selectedRecordIds.length === filteredRecords.length) {
                                setSelectedRecordIds([]);
                                setSelectedSourceAgentId('');
                              } else {
                                setSelectedSourceAgentId(agentIdStr);
                                setSelectedRecordIds(filteredRecords.map(r => r._id));
                              }
                            }}
                            className="accent-blue-600 cursor-pointer"
                          />
                        </th>
                        <th className="px-6 py-3.5 text-left text-[11px] font-bold text-gray-400 dark:text-gray-550 uppercase tracking-wider">
                          First Name
                        </th>
                        <th className="px-6 py-3.5 text-left text-[11px] font-bold text-gray-400 dark:text-gray-550 uppercase tracking-wider">
                          Phone
                        </th>
                        <th className="px-6 py-3.5 text-left text-[11px] font-bold text-gray-400 dark:text-gray-555 uppercase tracking-wider">
                          Notes
                        </th>
                        <th className="px-6 py-3.5 text-left text-[11px] font-bold text-gray-400 dark:text-gray-555 uppercase tracking-wider">
                          Priority
                        </th>
                        <th className="px-6 py-3.5 text-left text-[11px] font-bold text-gray-400 dark:text-gray-555 uppercase tracking-wider">
                          Due Date
                        </th>
                        <th className="px-6 py-3.5 text-left text-[11px] font-bold text-gray-400 dark:text-gray-555 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3.5 text-left text-[11px] font-bold text-gray-400 dark:text-gray-555 uppercase tracking-wider">
                          SLA Status
                        </th>
                        <th className="px-6 py-3.5 text-left text-[11px] font-bold text-gray-400 dark:text-gray-555 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-800">
                      {filteredRecords.map((record, recordIndex) => (
                        <tr key={recordIndex} className="hover:bg-gray-50/50 dark:hover:bg-gray-950/30 transition-colors">
                          <td className="px-6 py-4 whitespace-nowrap text-xs">
                            <input 
                              type="checkbox"
                              checked={selectedSourceAgentId === agentIdStr && selectedRecordIds.includes(record._id)}
                              onChange={() => handleRecordSelect(agentIdStr, record._id)}
                              className="accent-blue-600 cursor-pointer"
                            />
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-xs font-semibold text-gray-900 dark:text-white">
                            {record.firstName}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-xs font-medium text-gray-900 dark:text-white">
                            {record.phone}
                          </td>
                          <td className="px-6 py-4 text-xs text-gray-500 dark:text-gray-400 max-w-xs truncate">
                            {record.notes}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <PriorityBadge priority={record.priority} />
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <DueDateIndicator dueDate={record.dueDate} />
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex px-2.5 py-0.5 text-[10px] font-bold rounded-full border uppercase tracking-wider ${getStatusColor(record.status)}`}>
                              {record.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex px-2.5 py-0.5 text-[10px] font-bold rounded-full border uppercase tracking-wider ${getSLAStatusBadge(record.slaStatus)}`}>
                              {getSLAStatusLabel(record.slaStatus)}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-xs">
                            <button
                              type="button"
                              onClick={() => openEditModal(record)}
                              className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-bold bg-blue-50 dark:bg-blue-950/30 hover:bg-blue-100/50 dark:hover:bg-blue-950/50 px-3 py-1.5 rounded-lg transition-all duration-200 border border-transparent hover:border-blue-100 dark:hover:border-blue-900/30"
                            >
                              Edit
                            </button>
                          </td>
                        </tr>
                      ))}
                      {filteredRecords.length === 0 && (
                        <tr>
                          <td colSpan="8" className="px-6 py-10 text-center text-xs font-semibold text-gray-400 dark:text-gray-550">
                            No records matching the filter criteria.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Edit Modal */}
      {editingRecord && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/60 dark:bg-black/80 backdrop-blur-sm transition-opacity"
            onClick={() => setEditingRecord(null)}
          />
          
          {/* Modal Content */}
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl p-6 shadow-2xl relative z-10 w-full max-w-md transform transition-all duration-300 animate-in fade-in zoom-in-95">
            <button
              onClick={() => setEditingRecord(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-650 dark:hover:text-gray-250 transition-colors"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            
            <h3 className="text-base font-bold text-gray-900 dark:text-white mb-1">
              Edit Record Details
            </h3>
            <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-6">
              Modify priority and due date details for {editingRecord.firstName || 'Record'}.
            </p>
            
            {editError && (
              <div className="mb-4 p-3 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/30 text-red-800 dark:text-red-400 rounded-xl text-xs font-semibold">
                {editError}
              </div>
            )}
            
            {editSuccess && (
              <div className="mb-4 p-3 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-900/30 text-green-800 dark:text-green-400 rounded-xl text-xs font-semibold">
                {editSuccess}
              </div>
            )}
            
            <form onSubmit={handleEditSubmit} className="space-y-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Priority</label>
                <select
                  value={editPriority}
                  onChange={(e) => setEditPriority(e.target.value)}
                  className="text-xs font-semibold border border-gray-200 dark:border-gray-800 rounded-xl px-3.5 py-3 bg-gray-50/50 dark:bg-gray-950 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-gray-900 dark:text-white transition-all duration-200"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="critical">Critical</option>
                </select>
              </div>
              
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Due Date</label>
                <input
                  type="datetime-local"
                  value={editDueDate}
                  onChange={(e) => setEditDueDate(e.target.value)}
                  className="text-xs font-semibold border border-gray-200 dark:border-gray-800 rounded-xl px-3.5 py-2.5 bg-gray-50/50 dark:bg-gray-950 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 text-gray-900 dark:text-white transition-all duration-200"
                />
              </div>
              
              <div className="flex justify-end gap-3 pt-4 border-t border-gray-100 dark:border-gray-800/80">
                <button
                  type="button"
                  onClick={() => setEditingRecord(null)}
                  className="px-4 py-2.5 bg-gray-100 dark:bg-gray-850 hover:bg-gray-255 dark:hover:bg-gray-800 text-gray-750 dark:text-gray-300 rounded-xl font-bold text-xs transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={editLoading}
                  className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-xl font-bold text-xs shadow-md transition-colors cursor-pointer flex items-center justify-center"
                >
                  {editLoading ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ReassignmentDrawer
        isOpen={reassignDrawerOpen}
        onClose={() => setReassignDrawerOpen(false)}
        agents={agents}
        distributions={[distribution]}
        initialSourceAgentId={selectedSourceAgentId}
        initialDistributionId={distribution._id}
        initialRecordIds={selectedRecordIds}
        onSuccess={async () => {
          setSelectedRecordIds([]);
          setSelectedSourceAgentId('');
          await loadDistribution();
        }}
      />
    </div>
  );
}