import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { AlertTriangle, Shield, XCircle, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const ThreatMonitor = () => {
  const [threats, setThreats] = useState([]);

  useEffect(() => {
    loadThreats();
    const interval = setInterval(loadThreats, 2000);
    return () => clearInterval(interval);
  }, []);

  const loadThreats = async () => {
    try {
      const data = await api.getThreats();
      setThreats(data);
    } catch (error) {
      console.error('Error loading threats:', error);
    }
  };

  const threatsByType = threats.reduce((acc, threat) => {
    acc[threat.type] = (acc[threat.type] || 0) + 1;
    return acc;
  }, {});

  const threatTypeData = Object.entries(threatsByType).map(([name, value]) => ({
    name,
    value
  }));

  const severityData = threats.reduce((acc, threat) => {
    acc[threat.severity] = (acc[threat.severity] || 0) + 1;
    return acc;
  }, {});

  const severityChartData = Object.entries(severityData).map(([name, value]) => ({
    name: name.toUpperCase(),
    value
  }));

  const COLORS = ['#ef4444', '#f59e0b', '#3b82f6'];

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high': return 'text-red-400 bg-red-500/20 border-red-500/30';
      case 'medium': return 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30';
      case 'low': return 'text-blue-400 bg-blue-500/20 border-blue-500/30';
      default: return 'text-gray-400 bg-gray-500/20 border-gray-500/30';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold flex items-center">
            <AlertTriangle className="w-8 h-8 text-red-500 mr-2" />
            Threat Monitor
          </h2>
          <p className="text-gray-400 text-sm mt-1">Real-time security threat detection and analysis</p>
        </div>
        <div className="px-4 py-2 bg-red-500/20 border border-red-500/30 rounded-lg">
          <span className="text-red-400 font-semibold">{threats.length} Threats Detected</span>
        </div>
      </div>

      {/* Threat Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-red-500/20 to-red-600/20 backdrop-blur border border-red-500/30 rounded-xl p-6">
          <AlertTriangle className="w-8 h-8 text-red-400 mb-2" />
          <div className="text-3xl font-bold text-red-400">{threats.length}</div>
          <div className="text-sm text-red-400/75">Total Threats</div>
        </div>

        <div className="bg-gradient-to-br from-red-500/20 to-red-600/20 backdrop-blur border border-red-500/30 rounded-xl p-6">
          <XCircle className="w-8 h-8 text-red-400 mb-2" />
          <div className="text-3xl font-bold text-red-400">{severityData.high || 0}</div>
          <div className="text-sm text-red-400/75">High Severity</div>
        </div>

        <div className="bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 backdrop-blur border border-yellow-500/30 rounded-xl p-6">
          <AlertTriangle className="w-8 h-8 text-yellow-400 mb-2" />
          <div className="text-3xl font-bold text-yellow-400">{severityData.medium || 0}</div>
          <div className="text-sm text-yellow-400/75">Medium Severity</div>
        </div>

        <div className="bg-gradient-to-br from-green-500/20 to-green-600/20 backdrop-blur border border-green-500/30 rounded-xl p-6">
          <Shield className="w-8 h-8 text-green-400 mb-2" />
          <div className="text-3xl font-bold text-green-400">{threats.length}</div>
          <div className="text-sm text-green-400/75">Blocked</div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Threat Types */}
        <div className="bg-gray-800/50 backdrop-blur border border-gray-700/50 rounded-xl p-6 shadow-xl">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <TrendingUp className="w-5 h-5 mr-2 text-red-400" />
            Threat Types Distribution
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={threatTypeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="name" stroke="#6b7280" angle={-45} textAnchor="end" height={100} />
              <YAxis stroke="#6b7280" />
              <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }} />
              <Bar dataKey="value" fill="#ef4444" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Severity Distribution */}
        <div className="bg-gray-800/50 backdrop-blur border border-gray-700/50 rounded-xl p-6 shadow-xl">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <AlertTriangle className="w-5 h-5 mr-2 text-yellow-400" />
            Severity Distribution
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={severityChartData}
                cx="50%"
                cy="50%"
                labelLine={true}
                label={(entry) => `${entry.name}: ${entry.value}`}
                outerRadius={100}
                dataKey="value"
              >
                {severityChartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Threat List */}
      <div className="bg-gray-800/50 backdrop-blur border border-gray-700/50 rounded-xl p-6 shadow-xl">
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          <AlertTriangle className="w-5 h-5 mr-2 text-red-400" />
          Recent Threats
        </h3>
        <div className="space-y-3 max-h-[500px] overflow-y-auto">
          {threats.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <Shield className="w-16 h-16 mx-auto mb-4 text-green-500" />
              <p className="text-xl font-semibold text-green-400">All Clear!</p>
              <p className="text-sm mt-2">No threats detected. Your network is secure.</p>
            </div>
          ) : (
            threats.map((threat, idx) => (
              <div key={idx} className={`p-4 rounded-lg border ${
                threat.severity === 'high' 
                  ? 'bg-red-500/10 border-red-500/30' 
                  : 'bg-yellow-500/10 border-yellow-500/30'
              } hover:bg-opacity-20 transition-colors`}>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <AlertTriangle className={`w-5 h-5 ${
                        threat.severity === 'high' ? 'text-red-400' : 'text-yellow-400'
                      }`} />
                      <h4 className={`font-semibold ${
                        threat.severity === 'high' ? 'text-red-400' : 'text-yellow-400'
                      }`}>
                        {threat.type}
                      </h4>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getSeverityColor(threat.severity)}`}>
                        {threat.severity.toUpperCase()}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">Source IP:</span>
                        <code className="ml-2 text-cyan-400">{threat.sourceIP}</code>
                      </div>
                      <div>
                        <span className="text-gray-500">Target IP:</span>
                        <code className="ml-2 text-purple-400">{threat.destIP}</code>
                      </div>
                      <div>
                        <span className="text-gray-500">Target Port:</span>
                        <code className="ml-2 text-green-400">{threat.destPort}</code>
                      </div>
                      <div>
                        <span className="text-gray-500">Time:</span>
                        <span className="ml-2 text-gray-400">{new Date(threat.timestamp).toLocaleTimeString()}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Threat Information */}
      <div className="bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur border border-red-500/30 rounded-xl p-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          <Shield className="w-5 h-5 mr-2 text-red-400" />
          Threat Detection Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-400">
          <div>
            <p className="mb-2">
              <strong className="text-red-400">High Risk Threats:</strong> Attempts to access critical services 
              like SSH (22), RDP (3389), SMB (445), or database ports are automatically detected and blocked.
            </p>
          </div>
          <div>
            <p className="mb-2">
              <strong className="text-yellow-400">Detection Method:</strong> Real-time analysis of blocked 
              traffic from external sources. All suspicious activity is logged and categorized by severity.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThreatMonitor;

