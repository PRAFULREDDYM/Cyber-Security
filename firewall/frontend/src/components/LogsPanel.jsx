import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Activity, Filter, Download, Search } from 'lucide-react';

const LogsPanel = () => {
  const [logs, setLogs] = useState([]);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadLogs();
    const interval = setInterval(loadLogs, 2000);
    return () => clearInterval(interval);
  }, [filter]);

  const loadLogs = async () => {
    try {
      const type = filter === 'all' ? null : filter;
      const data = await api.getLogs(100, type);
      setLogs(data);
    } catch (error) {
      console.error('Error loading logs:', error);
    }
  };

  const filteredLogs = logs.filter(log => {
    if (!searchTerm) return true;
    const search = searchTerm.toLowerCase();
    return (
      log.sourceIP.toLowerCase().includes(search) ||
      log.destIP.toLowerCase().includes(search) ||
      log.sourceZone.toLowerCase().includes(search) ||
      log.destZone.toLowerCase().includes(search)
    );
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Traffic Logs</h2>
          <p className="text-gray-400 text-sm mt-1">Real-time monitoring of all network traffic</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="px-4 py-2 bg-blue-500/20 border border-blue-500/30 rounded-lg">
            <span className="text-blue-400 font-semibold">{logs.length} Log Entries</span>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2 bg-gray-800/50 border border-gray-700/50 rounded-lg p-1">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-md transition-colors ${
              filter === 'all' ? 'bg-blue-500 text-white' : 'text-gray-400 hover:text-white'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter('allow')}
            className={`px-4 py-2 rounded-md transition-colors ${
              filter === 'allow' ? 'bg-green-500 text-white' : 'text-gray-400 hover:text-white'
            }`}
          >
            Allowed
          </button>
          <button
            onClick={() => setFilter('block')}
            className={`px-4 py-2 rounded-md transition-colors ${
              filter === 'block' ? 'bg-red-500 text-white' : 'text-gray-400 hover:text-white'
            }`}
          >
            Blocked
          </button>
        </div>

        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search logs by IP or zone..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-800/50 border border-gray-700/50 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
          />
        </div>
      </div>

      {/* Logs Table */}
      <div className="bg-gray-800/50 backdrop-blur border border-gray-700/50 rounded-xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto max-h-[600px] overflow-y-auto">
          <table className="w-full">
            <thead className="bg-gray-900/50 sticky top-0">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase">Time</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase">Type</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase">Source</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase">Destination</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase">Protocol</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase">Port</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase">Rule</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase">NAT</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700/50">
              {filteredLogs.map((log, idx) => (
                <tr key={idx} className="hover:bg-gray-700/30 transition-colors">
                  <td className="px-4 py-3 text-xs text-gray-400">
                    {new Date(log.timestamp).toLocaleTimeString()}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      log.type === 'ALLOW' 
                        ? 'bg-green-500/20 text-green-400' 
                        : 'bg-red-500/20 text-red-400'
                    }`}>
                      {log.type}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-sm">
                      <code className="text-cyan-400">{log.sourceIP}</code>
                      <div className="text-xs text-gray-500">{log.sourceZone}</div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-sm">
                      <code className="text-purple-400">{log.destIP}</code>
                      <div className="text-xs text-gray-500">{log.destZone}</div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <code className="text-yellow-400 text-sm">{log.protocol}</code>
                  </td>
                  <td className="px-4 py-3">
                    <code className="text-green-400 text-sm">{log.destPort}</code>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-400 max-w-xs truncate">
                    {log.rule}
                  </td>
                  <td className="px-4 py-3 text-center">
                    {log.natted ? (
                      <span className="text-blue-400">✓</span>
                    ) : (
                      <span className="text-gray-600">-</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {filteredLogs.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          <Activity className="w-12 h-12 mx-auto mb-2 opacity-50" />
          <p>No logs found</p>
          <p className="text-xs mt-1">Start the simulation to generate traffic</p>
        </div>
      )}
    </div>
  );
};

export default LogsPanel;

