import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Zap, CheckCircle, XCircle, Plus, Trash2 } from 'lucide-react';

const RulesPanel = () => {
  const [rules, setRules] = useState([]);

  useEffect(() => {
    loadRules();
    const interval = setInterval(loadRules, 3000);
    return () => clearInterval(interval);
  }, []);

  const loadRules = async () => {
    try {
      const data = await api.getRules();
      setRules(data);
    } catch (error) {
      console.error('Error loading rules:', error);
    }
  };

  const deleteRule = async (id) => {
    try {
      await api.deleteRule(id);
      loadRules();
    } catch (error) {
      console.error('Error deleting rule:', error);
    }
  };

  const getActionColor = (action) => {
    return action === 'allow' 
      ? 'text-green-400 bg-green-500/20 border-green-500/30'
      : 'text-red-400 bg-red-500/20 border-red-500/30';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Firewall Rules</h2>
          <p className="text-gray-400 text-sm mt-1">Define and manage traffic filtering rules</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="px-4 py-2 bg-blue-500/20 border border-blue-500/30 rounded-lg">
            <span className="text-blue-400 font-semibold">{rules.length} Active Rules</span>
          </div>
        </div>
      </div>

      {/* Rules Table */}
      <div className="bg-gray-800/50 backdrop-blur border border-gray-700/50 rounded-xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-900/50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase">Priority</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase">Rule Name</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase">Source → Dest</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase">Protocol</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase">Port</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase">Action</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase">Hit Count</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700/50">
              {rules.map((rule) => (
                <tr key={rule.id} className="hover:bg-gray-700/30 transition-colors">
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold">
                      {rule.priority}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-medium text-white">{rule.name}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2 text-sm">
                      <span className="text-cyan-400">{rule.sourceZone}</span>
                      <span className="text-gray-500">→</span>
                      <span className="text-purple-400">{rule.destZone}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <code className="text-yellow-400 text-sm">{rule.protocol}</code>
                  </td>
                  <td className="px-6 py-4">
                    <code className="text-green-400 text-sm">{rule.destPort || 'any'}</code>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getActionColor(rule.action)}`}>
                      {rule.action.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="text-gray-400 font-mono">{rule.hitCount}</span>
                  </td>
                  <td className="px-6 py-4">
                    {rule.enabled ? (
                      <CheckCircle className="w-5 h-5 text-green-400" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-400" />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Rule Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-green-500/20 to-green-600/20 backdrop-blur border border-green-500/30 rounded-xl p-6">
          <div className="flex items-center justify-between mb-2">
            <CheckCircle className="w-8 h-8 text-green-400" />
          </div>
          <div className="text-3xl font-bold mb-1 text-green-400">
            {rules.filter(r => r.action === 'allow').length}
          </div>
          <div className="text-sm text-green-400/75">Allow Rules</div>
        </div>

        <div className="bg-gradient-to-br from-red-500/20 to-red-600/20 backdrop-blur border border-red-500/30 rounded-xl p-6">
          <div className="flex items-center justify-between mb-2">
            <XCircle className="w-8 h-8 text-red-400" />
          </div>
          <div className="text-3xl font-bold mb-1 text-red-400">
            {rules.filter(r => r.action === 'deny').length}
          </div>
          <div className="text-sm text-red-400/75">Deny Rules</div>
        </div>

        <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 backdrop-blur border border-blue-500/30 rounded-xl p-6">
          <div className="flex items-center justify-between mb-2">
            <Zap className="w-8 h-8 text-blue-400" />
          </div>
          <div className="text-3xl font-bold mb-1 text-blue-400">
            {rules.reduce((sum, r) => sum + r.hitCount, 0)}
          </div>
          <div className="text-sm text-blue-400/75">Total Hits</div>
        </div>
      </div>
    </div>
  );
};

export default RulesPanel;

