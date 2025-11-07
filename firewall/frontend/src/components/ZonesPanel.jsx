import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Shield, Server, Globe, Lock } from 'lucide-react';

const ZonesPanel = () => {
  const [zones, setZones] = useState([]);

  useEffect(() => {
    loadZones();
  }, []);

  const loadZones = async () => {
    try {
      const data = await api.getZones();
      setZones(data);
    } catch (error) {
      console.error('Error loading zones:', error);
    }
  };

  const getTrustLevelColor = (level) => {
    switch (level) {
      case 'high': return 'text-green-400 bg-green-500/20 border-green-500/30';
      case 'medium': return 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30';
      case 'low': return 'text-red-400 bg-red-500/20 border-red-500/30';
      default: return 'text-gray-400 bg-gray-500/20 border-gray-500/30';
    }
  };

  const getZoneIcon = (name) => {
    switch (name) {
      case 'INTERNAL': return Server;
      case 'EXTERNAL': return Globe;
      case 'DMZ': return Shield;
      default: return Lock;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Network Zones</h2>
          <p className="text-gray-400 text-sm mt-1">Manage and monitor network security zones</p>
        </div>
        <div className="px-4 py-2 bg-blue-500/20 border border-blue-500/30 rounded-lg">
          <span className="text-blue-400 font-semibold">{zones.length} Active Zones</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {zones.map((zone) => {
          const Icon = getZoneIcon(zone.name);
          return (
            <div key={zone.id} className="bg-gray-800/50 backdrop-blur border border-gray-700/50 rounded-xl p-6 shadow-xl hover:shadow-2xl transition-all transform hover:scale-105">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-blue-500/20 rounded-lg">
                    <Icon className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{zone.name}</h3>
                    <span className={`text-xs px-2 py-1 rounded-full border ${getTrustLevelColor(zone.trustLevel)}`}>
                      {zone.trustLevel.toUpperCase()} TRUST
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-gray-400 text-sm mb-4">{zone.description}</p>

              <div className="space-y-2">
                <div className="text-xs text-gray-500 font-semibold">NETWORKS:</div>
                {zone.networks.map((network, idx) => (
                  <div key={idx} className="px-3 py-2 bg-gray-900/50 rounded-lg border border-gray-700/30">
                    <code className="text-green-400 text-sm">{network}</code>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-4 border-t border-gray-700/50">
                <div className="text-xs text-gray-500">
                  Created: {new Date(zone.createdAt).toLocaleString()}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Zone Information */}
      <div className="bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur border border-gray-700/50 rounded-xl p-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          <Shield className="w-5 h-5 mr-2 text-blue-400" />
          Zone Security Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-green-500/10 rounded-lg border border-green-500/30">
            <h4 className="font-semibold text-green-400 mb-2">INTERNAL Zone</h4>
            <p className="text-sm text-gray-400">
              High trust level. Contains internal network devices and workstations. Most permissive policies.
            </p>
          </div>
          <div className="p-4 bg-yellow-500/10 rounded-lg border border-yellow-500/30">
            <h4 className="font-semibold text-yellow-400 mb-2">DMZ Zone</h4>
            <p className="text-sm text-gray-400">
              Medium trust level. Hosts public-facing services. Isolated from internal network.
            </p>
          </div>
          <div className="p-4 bg-red-500/10 rounded-lg border border-red-500/30">
            <h4 className="font-semibold text-red-400 mb-2">EXTERNAL Zone</h4>
            <p className="text-sm text-gray-400">
              Low trust level. Represents the internet. Strictest security policies applied.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ZonesPanel;

