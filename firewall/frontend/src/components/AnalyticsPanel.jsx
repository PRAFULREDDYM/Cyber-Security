import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { TrendingUp, BarChart3, PieChart as PieChartIcon, Activity } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const AnalyticsPanel = () => {
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    loadAnalytics();
    const interval = setInterval(loadAnalytics, 3000);
    return () => clearInterval(interval);
  }, []);

  const loadAnalytics = async () => {
    try {
      const data = await api.getAnalytics();
      setAnalytics(data);
    } catch (error) {
      console.error('Error loading analytics:', error);
    }
  };

  const COLORS = ['#22c55e', '#ef4444', '#3b82f6', '#f59e0b', '#8b5cf6', '#ec4899'];

  const actionData = analytics?.byAction ? Object.entries(analytics.byAction).map(([name, value]) => ({
    name: name.toUpperCase(),
    value,
    fill: name === 'allow' ? '#22c55e' : '#ef4444'
  })) : [];

  const protocolData = analytics?.byProtocol ? Object.entries(analytics.byProtocol).map(([name, value]) => ({
    name: name.toUpperCase(),
    value
  })) : [];

  const zoneData = analytics?.bySourceZone ? Object.entries(analytics.bySourceZone).map(([name, value]) => ({
    name,
    value
  })) : [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Analytics & Insights</h2>
          <p className="text-gray-400 text-sm mt-1">Comprehensive traffic analysis and statistics</p>
        </div>
        <div className="px-4 py-2 bg-blue-500/20 border border-blue-500/30 rounded-lg">
          <span className="text-blue-400 font-semibold">Last 24 Hours</span>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 backdrop-blur border border-blue-500/30 rounded-xl p-6">
          <Activity className="w-8 h-8 text-blue-400 mb-2" />
          <div className="text-3xl font-bold text-blue-400">{analytics?.totalPackets || 0}</div>
          <div className="text-sm text-blue-400/75">Total Packets</div>
        </div>

        <div className="bg-gradient-to-br from-purple-500/20 to-purple-600/20 backdrop-blur border border-purple-500/30 rounded-xl p-6">
          <TrendingUp className="w-8 h-8 text-purple-400 mb-2" />
          <div className="text-3xl font-bold text-purple-400">{analytics?.last24h || 0}</div>
          <div className="text-sm text-purple-400/75">Last 24 Hours</div>
        </div>

        <div className="bg-gradient-to-br from-green-500/20 to-green-600/20 backdrop-blur border border-green-500/30 rounded-xl p-6">
          <BarChart3 className="w-8 h-8 text-green-400 mb-2" />
          <div className="text-3xl font-bold text-green-400">{analytics?.natted || 0}</div>
          <div className="text-sm text-green-400/75">NAT Translations</div>
        </div>

        <div className="bg-gradient-to-br from-orange-500/20 to-orange-600/20 backdrop-blur border border-orange-500/30 rounded-xl p-6">
          <PieChartIcon className="w-8 h-8 text-orange-400 mb-2" />
          <div className="text-3xl font-bold text-orange-400">
            {analytics?.byAction ? Object.keys(analytics.byAction).length : 0}
          </div>
          <div className="text-sm text-orange-400/75">Action Types</div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Traffic Timeline */}
        <div className="bg-gray-800/50 backdrop-blur border border-gray-700/50 rounded-xl p-6 shadow-xl">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <Activity className="w-5 h-5 mr-2 text-blue-400" />
            Traffic Timeline
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={analytics?.timeline || []}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="time" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }} />
              <Legend />
              <Line type="monotone" dataKey="count" stroke="#3b82f6" strokeWidth={2} dot={{ fill: '#3b82f6' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Action Distribution */}
        <div className="bg-gray-800/50 backdrop-blur border border-gray-700/50 rounded-xl p-6 shadow-xl">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <PieChartIcon className="w-5 h-5 mr-2 text-green-400" />
            Allow vs Block Distribution
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={actionData}
                cx="50%"
                cy="50%"
                labelLine={true}
                label={(entry) => `${entry.name}: ${entry.value}`}
                outerRadius={100}
                dataKey="value"
              >
                {actionData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Protocol Distribution */}
        <div className="bg-gray-800/50 backdrop-blur border border-gray-700/50 rounded-xl p-6 shadow-xl">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <BarChart3 className="w-5 h-5 mr-2 text-yellow-400" />
            Protocol Distribution
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={protocolData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="name" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }} />
              <Bar dataKey="value" fill="#f59e0b" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Zone Traffic */}
        <div className="bg-gray-800/50 backdrop-blur border border-gray-700/50 rounded-xl p-6 shadow-xl">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <TrendingUp className="w-5 h-5 mr-2 text-purple-400" />
            Traffic by Source Zone
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={zoneData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis type="number" stroke="#6b7280" />
              <YAxis dataKey="name" type="category" stroke="#6b7280" />
              <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }} />
              <Bar dataKey="value" radius={[0, 8, 8, 0]}>
                {zoneData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Detailed Stats */}
      <div className="bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur border border-gray-700/50 rounded-xl p-6">
        <h3 className="text-lg font-semibold mb-4">Detailed Statistics</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {analytics?.byAction && Object.entries(analytics.byAction).map(([action, count]) => (
            <div key={action} className="text-center p-4 bg-black/30 rounded-lg">
              <div className={`text-2xl font-bold ${action === 'allow' ? 'text-green-400' : 'text-red-400'}`}>
                {count}
              </div>
              <div className="text-xs text-gray-400 mt-1">{action.toUpperCase()}</div>
            </div>
          ))}
          {analytics?.byProtocol && Object.entries(analytics.byProtocol).map(([protocol, count]) => (
            <div key={protocol} className="text-center p-4 bg-black/30 rounded-lg">
              <div className="text-2xl font-bold text-blue-400">{count}</div>
              <div className="text-xs text-gray-400 mt-1">{protocol.toUpperCase()}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPanel;

