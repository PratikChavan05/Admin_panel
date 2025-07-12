import React, { useState, useEffect } from 'react';
import { 
  Users, 
  UserCheck, 
  UserX, 
  ArrowLeftRight, 
  MessageSquare, 
  BarChart3, 
  Settings, 
  LogOut,
  Eye,
  Ban,
  CheckCircle,
  XCircle,
  Search,
  Send,
  Trash2,
  Edit,
  Shield,
  Crown,
  Star
} from 'lucide-react';

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [users, setUsers] = useState([]);
  const [bannedUsers, setBannedUsers] = useState([]);
  const [swaps, setSwaps] = useState([]);
  const [reports, setReports] = useState({});
  const [platformMessages, setPlatformMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedSwap, setSelectedSwap] = useState(null);
  const [newMessage, setNewMessage] = useState({ message: '', type: 'info' });
  const [swapStatusFilter, setSwapStatusFilter] = useState('');

  // API Base URL
  const API_BASE = '/api/admin';

  // Fetch data functions
  const fetchUsers = async () => {
    try {
      const response = await fetch(`${API_BASE}/users`);
      const data = await response.json();
      setUsers(data.users);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const fetchBannedUsers = async () => {
    try {
      const response = await fetch(`${API_BASE}/banned-users`);
      const data = await response.json();
      setBannedUsers(data.bannedUsers);
    } catch (error) {
      console.error('Error fetching banned users:', error);
    }
  };

  const fetchSwaps = async () => {
    try {
      const response = await fetch(`${API_BASE}/swaps`);
      const data = await response.json();
      setSwaps(data.swaps);
    } catch (error) {
      console.error('Error fetching swaps:', error);
    }
  };

  const fetchReports = async () => {
    try {
      const response = await fetch(`${API_BASE}/reports`);
      const data = await response.json();
      setReports(data);
    } catch (error) {
      console.error('Error fetching reports:', error);
    }
  };

  const fetchPlatformMessages = async () => {
    try {
      const response = await fetch(`${API_BASE}/get-messages`);
      const data = await response.json();
      setPlatformMessages(data.messages);
    } catch (error) {
      console.error('Error fetching platform messages:', error);
    }
  };

  // User actions
  const banUser = async (userId) => {
    try {
      await fetch(`${API_BASE}/ban-user/${userId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      fetchUsers();
      fetchBannedUsers();
    } catch (error) {
      console.error('Error banning user:', error);
    }
  };

  const unbanUser = async (userId) => {
    try {
      await fetch(`${API_BASE}/unban-user/${userId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      fetchUsers();
      fetchBannedUsers();
    } catch (error) {
      console.error('Error unbanning user:', error);
    }
  };

  const updateSwapStatus = async (swapId, status) => {
    try {
      await fetch(`${API_BASE}/swaps/${swapId}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status }),
      });
      fetchSwaps();
    } catch (error) {
      console.error('Error updating swap status:', error);
    }
  };

  const sendPlatformMessage = async () => {
    try {
      await fetch(`${API_BASE}/send-message`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: newMessage.message, type: newMessage.type }),
      });
      setNewMessage({ message: '', type: 'info' });
      fetchPlatformMessages();
    } catch (error) {
      console.error('Error sending platform message:', error);
    }
  };

  const getUserDetails = async (userId) => {
    try {
      const response = await fetch(`${API_BASE}/users/${userId}`);
      const data = await response.json();
      setSelectedUser(data.user);
    } catch (error) {
      console.error('Error fetching user details:', error);
    }
  };

  const getSwapDetails = async (swapId) => {
    try {
      const response = await fetch(`${API_BASE}/swaps/${swapId}`);
      const data = await response.json();
      setSelectedSwap(data.swap);
    } catch (error) {
      console.error('Error fetching swap details:', error);
    }
  };

  useEffect(() => {
    fetchReports();
    fetchPlatformMessages();
  }, []);

  useEffect(() => {
    if (activeTab === 'users') {
      fetchUsers();
    } else if (activeTab === 'banned') {
      fetchBannedUsers();
    } else if (activeTab === 'swaps') {
      fetchSwaps();
    }
  }, [activeTab]);

  // Filter functions
  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredSwaps = swaps.filter(swap => {
    const matchesSearch = swap.fromUser?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         swap.toUser?.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = swapStatusFilter ? swap.status === swapStatusFilter : true;
    return matchesSearch && matchesStatus;
  });

  const Sidebar = () => (
    <div className="w-64 bg-gradient-to-b from-blue-900 to-blue-800 text-white p-6 min-h-screen">
      <div className="flex items-center mb-8">
        <Crown className="w-8 h-8 text-yellow-400 mr-3" />
        <h1 className="text-xl font-bold">Admin Panel</h1>
      </div>
      
      <nav className="space-y-2">
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors ${
            activeTab === 'dashboard' ? 'bg-yellow-600 text-white' : 'hover:bg-blue-700'
          }`}
        >
          <BarChart3 className="w-5 h-5 mr-3" />
          Dashboard
        </button>
        
        <button
          onClick={() => setActiveTab('users')}
          className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors ${
            activeTab === 'users' ? 'bg-yellow-600 text-white' : 'hover:bg-blue-700'
          }`}
        >
          <Users className="w-5 h-5 mr-3" />
          Ban Users
        </button>
        
        <button
          onClick={() => setActiveTab('banned')}
          className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors ${
            activeTab === 'banned' ? 'bg-yellow-600 text-white' : 'hover:bg-blue-700'
          }`}
        >
          <UserX className="w-5 h-5 mr-3" />
          Banned Users
        </button>
        
        <button
          onClick={() => setActiveTab('swaps')}
          className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors ${
            activeTab === 'swaps' ? 'bg-yellow-600 text-white' : 'hover:bg-blue-700'
          }`}
        >
          <ArrowLeftRight className="w-5 h-5 mr-3" />
          Swaps
        </button>
        
        <button
          onClick={() => setActiveTab('messages')}
          className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors ${
            activeTab === 'messages' ? 'bg-yellow-600 text-white' : 'hover:bg-blue-700'
          }`}
        >
          <MessageSquare className="w-5 h-5 mr-3" />
          Platform Messages
        </button>
      </nav>
    </div>
  );

  const DashboardTab = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-blue-900">Dashboard Overview</h2>
        <div className="flex items-center text-yellow-600">
          <Shield className="w-6 h-6 mr-2" />
          <span className="font-semibold">Administrator</span>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-6 rounded-lg shadow-lg">
          <div className="flex items-center">
            <Users className="w-8 h-8 mr-3" />
            <div>
              <h3 className="text-lg font-semibold">Total Users</h3>
              <p className="text-2xl font-bold">{reports.userCount || 0}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white p-6 rounded-lg shadow-lg">
          <div className="flex items-center">
            <ArrowLeftRight className="w-8 h-8 mr-3" />
            <div>
              <h3 className="text-lg font-semibold">Total Swaps</h3>
              <p className="text-2xl font-bold">{reports.swapCount || 0}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-6 rounded-lg shadow-lg">
          <div className="flex items-center">
            <Star className="w-8 h-8 mr-3" />
            <div>
              <h3 className="text-lg font-semibold">Feedback</h3>
              <p className="text-2xl font-bold">{reports.feedbackCount || 0}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-red-500 to-red-600 text-white p-6 rounded-lg shadow-lg">
          <div className="flex items-center">
            <Ban className="w-8 h-8 mr-3" />
            <div>
              <h3 className="text-lg font-semibold">Banned Users</h3>
              <p className="text-2xl font-bold">{reports.bannedUsers?.length || 0}</p>
            </div>
          </div>
        </div>
      </div>
      
      {reports.bannedUsers?.length > 0 && (
        <div className="bg-white p-6 rounded-lg shadow-lg border-l-4 border-red-500">
          <h3 className="text-lg font-semibold text-red-600 mb-4">Recently Banned Users</h3>
          <div className="space-y-2">
            {reports.bannedUsers.slice(0, 5).map(user => (
              <div key={user._id} className="flex items-center justify-between p-3 bg-red-50 rounded">
                <div>
                  <span className="font-medium">{user.name}</span>
                  <span className="text-gray-600 ml-2">({user.email})</span>
                </div>
                <Ban className="w-4 h-4 text-red-500" />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const UsersTab = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-blue-900">User Management</h2>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="w-5 h-5 absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
            <tr>
              <th className="px-6 py-3 text-left font-semibold">User</th>
              <th className="px-6 py-3 text-left font-semibold">Email</th>
              <th className="px-6 py-3 text-left font-semibold">Status</th>
              <th className="px-6 py-3 text-left font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredUsers.map(user => (
              <tr key={user._id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
                      {user.name.charAt(0)}
                    </div>
                    <div className="ml-3">
                      <div className="font-medium text-gray-900">{user.name}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-600">{user.email}</td>
                <td className="px-6 py-4">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    user.isBanned ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'
                  }`}>
                    {user.isBanned ? 'Banned' : 'Active'}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex space-x-2">
                    <button
                      onClick={() => getUserDetails(user._id)}
                      className="text-blue-600 hover:text-blue-800 p-1 rounded"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => banUser(user._id)}
                      className="text-red-600 hover:text-red-800 p-1 rounded"
                    >
                      <Ban className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {selectedUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-xl font-bold text-blue-900 mb-4">User Details</h3>
            <div className="space-y-3">
              <div>
                <label className="font-semibold text-gray-700">Name:</label>
                <p className="text-gray-600">{selectedUser.name}</p>
              </div>
              <div>
                <label className="font-semibold text-gray-700">Email:</label>
                <p className="text-gray-600">{selectedUser.email}</p>
              </div>
              <div>
                <label className="font-semibold text-gray-700">Skills Offered:</label>
                <p className="text-gray-600">
                  {selectedUser.skillsOffered?.map(skill => skill.name).join(', ') || 'None'}
                </p>
              </div>
              <div>
                <label className="font-semibold text-gray-700">Skills Wanted:</label>
                <p className="text-gray-600">
                  {selectedUser.skillsWanted?.map(skill => skill.name).join(', ') || 'None'}
                </p>
              </div>
            </div>
            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setSelectedUser(null)}
                className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const BannedUsersTab = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-blue-900">Banned Users</h2>
      
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-gradient-to-r from-red-600 to-red-700 text-white">
            <tr>
              <th className="px-6 py-3 text-left font-semibold">User</th>
              <th className="px-6 py-3 text-left font-semibold">Email</th>
              <th className="px-6 py-3 text-left font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {bannedUsers.map(user => (
              <tr key={user._id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-gradient-to-r from-red-500 to-red-600 rounded-full flex items-center justify-center text-white font-semibold">
                      {user.name.charAt(0)}
                    </div>
                    <div className="ml-3">
                      <div className="font-medium text-gray-900">{user.name}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-600">{user.email}</td>
                <td className="px-6 py-4">
                  <button
                    onClick={() => unbanUser(user._id)}
                    className="text-green-600 hover:text-green-800 p-1 rounded flex items-center"
                  >
                    <UserCheck className="w-4 h-4 mr-1" />
                    Unban
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

 const SwapsTab = () => {
  // Helper function to render skills as badges
  const renderSkillBadges = (skills, maxDisplay = 2) => {
    if (!skills || skills.length === 0) {
      return <span className="text-gray-400 text-sm">No skills</span>;
    }

    const displaySkills = skills.slice(0, maxDisplay);
    const remainingCount = skills.length - maxDisplay;

    return (
      <div className="flex flex-wrap gap-1">
        {displaySkills.map((skill, index) => (
          <span
            key={index}
            className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
          >
            {skill?.name || skill}
          </span>
        ))}
        {remainingCount > 0 && (
          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
            +{remainingCount} more
          </span>
        )}
      </div>
    );
  };

  // Helper function to get all skills as text for search
  const getSkillsText = (skills) => {
    if (!skills || skills.length === 0) return '';
    return skills.map(skill => skill?.name || skill).join(' ');
  };

  // Enhanced filtering to include skills in search
  const filteredSwaps = swaps.filter(swap => {
    const searchLower = searchTerm.toLowerCase();
    const matchesSearch = 
      swap.fromUser?.name.toLowerCase().includes(searchLower) ||
      swap.toUser?.name.toLowerCase().includes(searchLower) ||
      swap.fromUser?.email.toLowerCase().includes(searchLower) ||
      swap.toUser?.email.toLowerCase().includes(searchLower) ||
      getSkillsText(swap.offeredSkills).toLowerCase().includes(searchLower) ||
      getSkillsText(swap.requestedSkills).toLowerCase().includes(searchLower);
    
    const matchesStatus = swapStatusFilter ? swap.status === swapStatusFilter : true;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-blue-900">Swap Management</h2>
        <div className="flex items-center space-x-4">
          <select
            value={swapStatusFilter}
            onChange={(e) => setSwapStatusFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="accepted">Accepted</option>
            <option value="rejected">Rejected</option>
            <option value="completed">Completed</option>
          </select>
          <div className="relative">
            <Search className="w-5 h-5 absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search swaps, users, or skills..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
            <tr>
              <th className="px-6 py-3 text-left font-semibold">From User</th>
              <th className="px-6 py-3 text-left font-semibold">To User</th>
              <th className="px-6 py-3 text-left font-semibold">Skills Exchange</th>
              <th className="px-6 py-3 text-left font-semibold">Status</th>
              <th className="px-6 py-3 text-left font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredSwaps.map(swap => (
              <tr key={swap._id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
                      {swap.fromUser?.name?.charAt(0) || '?'}
                    </div>
                    <div className="ml-3">
                      <div className="font-medium text-gray-900">{swap.fromUser?.name || 'Unknown'}</div>
                      <div className="text-sm text-gray-600">{swap.fromUser?.email || 'No email'}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center text-white font-semibold">
                      {swap.toUser?.name?.charAt(0) || '?'}
                    </div>
                    <div className="ml-3">
                      <div className="font-medium text-gray-900">{swap.toUser?.name || 'Unknown'}</div>
                      <div className="text-sm text-gray-600">{swap.toUser?.email || 'No email'}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="space-y-3">
                    <div>
                      <div className="text-sm font-medium text-gray-700 mb-1">Offering:</div>
                      {renderSkillBadges(swap.offeredSkills)}
                    </div>
                    <div className="flex items-center justify-center">
                      <ArrowLeftRight className="w-4 h-4 text-gray-400" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-700 mb-1">Requesting:</div>
                      {renderSkillBadges(swap.requestedSkills)}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    swap.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                    swap.status === 'accepted' ? 'bg-green-100 text-green-800' :
                    swap.status === 'rejected' ? 'bg-red-100 text-red-800' :
                    swap.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {swap.status?.charAt(0).toUpperCase() + swap.status?.slice(1) || 'Unknown'}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex space-x-2">
                    <button
                      onClick={() => getSwapDetails(swap._id)}
                      className="text-blue-600 hover:text-blue-800 p-1 rounded transition-colors"
                      title="View Details"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <select
                      onChange={(e) => updateSwapStatus(swap._id, e.target.value)}
                      className="text-sm border border-gray-300 rounded px-2 py-1 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      defaultValue={swap.status}
                      title="Update Status"
                    >
                      <option value="pending">Pending</option>
                      <option value="accepted">Accepted</option>
                      <option value="rejected">Rejected</option>
                      <option value="completed">Completed</option>
                    </select>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {filteredSwaps.length === 0 && (
          <div className="text-center py-12">
            <ArrowLeftRight className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No swaps found</h3>
            <p className="text-gray-600">
              {searchTerm || swapStatusFilter 
                ? 'Try adjusting your search criteria or filters.' 
                : 'No swap requests have been made yet.'}
            </p>
          </div>
        )}
      </div>

      {/* Enhanced Swap Details Modal */}
      {selectedSwap && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-blue-900">Swap Details</h3>
              <button
                onClick={() => setSelectedSwap(null)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <XCircle className="w-6 h-6" />
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* From User Details */}
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-3">From User</h4>
                <div className="space-y-2">
                  <div>
                    <span className="font-medium text-gray-700">Name:</span>
                    <p className="text-gray-600">{selectedSwap.fromUser?.name || 'Unknown'}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Email:</span>
                    <p className="text-gray-600">{selectedSwap.fromUser?.email || 'No email'}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Skills Offered:</span>
                    <div className="mt-1">
                      {renderSkillBadges(selectedSwap.offeredSkills, 10)}
                    </div>
                  </div>
                </div>
              </div>

              {/* To User Details */}
              <div className="bg-green-50 p-4 rounded-lg">
                <h4 className="font-semibold text-green-900 mb-3">To User</h4>
                <div className="space-y-2">
                  <div>
                    <span className="font-medium text-gray-700">Name:</span>
                    <p className="text-gray-600">{selectedSwap.toUser?.name || 'Unknown'}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Email:</span>
                    <p className="text-gray-600">{selectedSwap.toUser?.email || 'No email'}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Skills Requested:</span>
                    <div className="mt-1">
                      {renderSkillBadges(selectedSwap.requestedSkills, 10)}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Swap Status and Actions */}
            <div className="mt-6 bg-gray-50 p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-medium text-gray-700">Current Status:</span>
                  <span className={`ml-2 inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    selectedSwap.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                    selectedSwap.status === 'accepted' ? 'bg-green-100 text-green-800' :
                    selectedSwap.status === 'rejected' ? 'bg-red-100 text-red-800' :
                    selectedSwap.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {selectedSwap.status?.charAt(0).toUpperCase() + selectedSwap.status?.slice(1) || 'Unknown'}
                  </span>
                </div>
                <select
                  onChange={(e) => {
                    updateSwapStatus(selectedSwap._id, e.target.value);
                    setSelectedSwap(null);
                  }}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  defaultValue={selectedSwap.status}
                >
                  <option value="pending">Pending</option>
                  <option value="accepted">Accepted</option>
                  <option value="rejected">Rejected</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setSelectedSwap(null)}
                className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

  const MessagesTab = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-blue-900">Platform Messages</h2>
      
      <div className="bg-white p-6 rounded-lg shadow-lg">
        <h3 className="text-lg font-semibold mb-4">Send New Message</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Message Type</label>
            <select
              value={newMessage.type}
              onChange={(e) => setNewMessage({...newMessage, type: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="info">Info</option>
              <option value="warning">Warning</option>
              <option value="success">Success</option>
              <option value="error">Error</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
            <textarea
      value={newMessage.message}
      onChange={(e) =>
        setNewMessage({ ...newMessage, message: e.target.value })
      }
      rows={4}
      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      placeholder="Enter your message..."
    />
          </div>
          <button
            onClick={sendPlatformMessage}
            className="flex items-center px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800"
          >
            <Send className="w-4 h-4 mr-2" />
            Send Message
          </button>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow-lg">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold">Active Messages</h3>
        </div>
        <div className="divide-y divide-gray-200">
          {platformMessages.map(message => (
            <div key={message._id} className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center mb-2">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      message.type === 'info' ? 'bg-blue-100 text-blue-800' :
                      message.type === 'warning' ? 'bg-yellow-100 text-yellow-800' :
                      message.type === 'success' ? 'bg-green-100 text-green-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {message.type}
                    </span>
                  </div>
                  <p className="text-gray-900">{message.message}</p>
                  <p className="text-sm text-gray-500 mt-1">
                    {new Date(message.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <>   <DashboardTab />
        <UsersTab />
        </>;
      case 'users':
        return <UsersTab />;
      case 'banned':
        return <BannedUsersTab />;
      case 'swaps':
        return <SwapsTab />;
      case 'messages':
        return <MessagesTab />;
      default:
        return <DashboardTab />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 p-8">
        {renderContent()}
      </div>
    </div>
  );
};

export default AdminPanel;