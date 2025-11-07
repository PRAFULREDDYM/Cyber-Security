import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Shield, Activity, Lock, Zap, AlertTriangle, CheckCircle, XCircle, TrendingUp } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const Dashboard = ({ stats }) => {
  const [analytics, setAnalytics] = useState(null);
  const [threats, setThreats] = useState([]);

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 3000);
    return () => clearInterval(interval);
  }, []);

  const loadData = async () => {
    try {
      const analyticsData = await api.getAnalytics();
      const threatsData = await api.getThreats();
      setAnalytics(analyticsData);
      setThreats(threatsData.slice(0, 5));
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const COLORS = ['#22c55e', '#ef4444', '#3b82f6', '#f59e0b'];

  const protocolData = analytics?.byProtocol ? Object.entries(analytics.byProtocol).map(([name, value]) => ({
    name: name.toUpperCase(),
    value
  })) : [];

  const zoneData = analytics?.bySourceZone ? Object.entries(analytics.bySourceZone).map(([name, value]) => ({
    name,
    value
  })) : [];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={Shield}
          title="Total Zones"
          value={stats.zones || 0}
          color="blue"
          trend="3 Active"
        />
        <StatCard
          icon={Zap}
          title="Active Rules"
          value={stats.rules || 0}
          color="purple"
          trend="All Enabled"
        />
        <StatCard
          icon={Activity}
          title="Log Entries"
          value={stats.logs || 0}
          color="green"
          trend={`+${analytics?.last24h || 0} (24h)`}
        />
        <StatCard
          icon={AlertTriangle}
          title="Threats Detected"
          value={stats.threats || 0}
          color="red"
          trend="Real-time Monitor"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Traffic Timeline */}
        <div className="bg-gray-800/50 backdrop-blur border border-gray-700/50 rounded-xl p-6 shadow-xl hover:shadow-2xl transition-shadow">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <Activity className="w-5 h-5 mr-2 text-blue-400" />
            Traffic Timeline (24h)
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={analytics?.timeline || []}>
              <defs>
                <linearGradient id="colorTraffic" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="time" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }} />
              <Area type="monotone" dataKey="count" stroke="#3b82f6" fillOpacity={1} fill="url(#colorTraffic)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Protocol Distribution */}
        <div className="bg-gray-800/50 backdrop-blur border border-gray-700/50 rounded-xl p-6 shadow-xl hover:shadow-2xl transition-shadow">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <Zap className="w-5 h-5 mr-2 text-yellow-400" />
            Protocol Distribution
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={protocolData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={(entry) => `${entry.name}: ${entry.value}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {protocolData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Zone Traffic & Recent Threats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Zone Traffic */}
        <div className="bg-gray-800/50 backdrop-blur border border-gray-700/50 rounded-xl p-6 shadow-xl hover:shadow-2xl transition-shadow">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <Shield className="w-5 h-5 mr-2 text-green-400" />
            Traffic by Zone
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={zoneData}>
              <XAxis dataKey="name" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }} />
              <Bar dataKey="value" fill="#22c55e" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Threats */}
        <div className="bg-gray-800/50 backdrop-blur border border-gray-700/50 rounded-xl p-6 shadow-xl hover:shadow-2xl transition-shadow">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <AlertTriangle className="w-5 h-5 mr-2 text-red-400" />
            Recent Threats
          </h3>
          <div className="space-y-3 max-h-[230px] overflow-y-auto">
            {threats.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <CheckCircle className="w-12 h-12 mx-auto mb-2 text-green-500" />
                <p>No threats detected</p>
                <p className="text-xs mt-1">Your network is secure</p>
              </div>
            ) : (
              threats.map((threat, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-red-500/10 border border-red-500/30 rounded-lg hover:bg-red-500/20 transition-colors">
                  <div className="flex-1">
                    <div className="font-semibold text-red-400">{threat.type}</div>
                    <div className="text-sm text-gray-400">{threat.sourceIP} → {threat.destIP}:{threat.destPort}</div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    threat.severity === 'high' ? 'bg-red-500/20 text-red-400' : 'bg-yellow-500/20 text-yellow-400'
                  }`}>
                    {threat.severity.toUpperCase()}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Action Stats */}
      <div className="bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur border border-gray-700/50 rounded-xl p-6 shadow-xl">
        <h3 className="text-lg font-semibold mb-6 flex items-center">
          <TrendingUp className="w-5 h-5 mr-2 text-blue-400" />
          Traffic Statistics
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-4 bg-green-500/10 rounded-lg border border-green-500/30">
            <div className="flex items-center justify-center mb-2">
              <CheckCircle className="w-8 h-8 text-green-400" />
            </div>
            <div className="text-3xl font-bold text-green-400">{stats.allowed || 0}</div>
            <div className="text-sm text-gray-400 mt-1">Packets Allowed</div>
            <div className="mt-2 text-xs text-gray-500">
              {stats.processed ? ((stats.allowed / stats.processed) * 100).toFixed(1) : 0}% of total
            </div>
          </div>
          <div className="text-center p-4 bg-red-500/10 rounded-lg border border-red-500/30">
            <div className="flex items-center justify-center mb-2">
              <XCircle className="w-8 h-8 text-red-400" />
            </div>
            <div className="text-3xl font-bold text-red-400">{stats.blocked || 0}</div>
            <div className="text-sm text-gray-400 mt-1">Packets Blocked</div>
            <div className="mt-2 text-xs text-gray-500">
              {stats.processed ? ((stats.blocked / stats.processed) * 100).toFixed(1) : 0}% of total
            </div>
          </div>
          <div className="text-center p-4 bg-blue-500/10 rounded-lg border border-blue-500/30">
            <div className="flex items-center justify-center mb-2">
              <Activity className="w-8 h-8 text-blue-400" />
            </div>
            <div className="text-3xl font-bold text-blue-400">{stats.processed || 0}</div>
            <div className="text-sm text-gray-400 mt-1">Total Processed</div>
            <div className="mt-2 text-xs text-gray-500">All time statistics</div>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ icon: Icon, title, value, color, trend }) => {
  const colorClasses = {
    blue: 'from-blue-500/20 to-blue-600/20 border-blue-500/30 text-blue-400',
    purple: 'from-purple-500/20 to-purple-600/20 border-purple-500/30 text-purple-400',
    green: 'from-green-500/20 to-green-600/20 border-green-500/30 text-green-400',
    red: 'from-red-500/20 to-red-600/20 border-red-500/30 text-red-400'
  };

  return (
    <div className={`bg-gradient-to-br ${colorClasses[color]} backdrop-blur border rounded-xl p-6 shadow-lg hover:shadow-xl transition-all transform hover:scale-105`}>
      <div className="flex items-center justify-between mb-2">
        <Icon className="w-8 h-8" />
        <span className="text-xs font-semibold opacity-75">{trend}</span>
      </div>
      <div className="text-3xl font-bold mb-1">{value}</div>
      <div className="text-sm opacity-75">{title}</div>
    </div>
  );
};

export default Dashboard;

