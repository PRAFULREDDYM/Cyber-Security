import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Network, ArrowRightLeft, Globe, CheckCircle } from 'lucide-react';

const NATPanel = () => {
  const [natRules, setNatRules] = useState([]);

  useEffect(() => {
    loadNAT();
  }, []);

  const loadNAT = async () => {
    try {
      const data = await api.getNAT();
      setNatRules(data);
    } catch (error) {
      console.error('Error loading NAT:', error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Network Address Translation (NAT)</h2>
          <p className="text-gray-400 text-sm mt-1">Configure NAT rules for internet access and address translation</p>
        </div>
        <div className="px-4 py-2 bg-blue-500/20 border border-blue-500/30 rounded-lg">
          <span className="text-blue-400 font-semibold">{natRules.length} NAT Rules</span>
        </div>
      </div>

      {/* NAT Rules */}
      <div className="grid grid-cols-1 gap-6">
        {natRules.map((rule) => (
          <div key={rule.id} className="bg-gray-800/50 backdrop-blur border border-gray-700/50 rounded-xl p-6 shadow-xl hover:shadow-2xl transition-all">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-blue-500/20 rounded-lg">
                  <Network className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{rule.name}</h3>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className="px-3 py-1 bg-purple-500/20 text-purple-400 rounded-full text-xs font-semibold border border-purple-500/30">
                      {rule.type}
                    </span>
                    {rule.enabled && (
                      <span className="flex items-center space-x-1 text-green-400 text-xs">
                        <CheckCircle className="w-4 h-4" />
                        <span>ENABLED</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-cyan-500/10 rounded-lg border border-cyan-500/30">
                <div className="text-xs text-cyan-400 font-semibold mb-2">SOURCE ZONE</div>
                <div className="text-lg font-mono text-cyan-400">{rule.sourceZone}</div>
              </div>

              <div className="flex items-center justify-center">
                <ArrowRightLeft className="w-8 h-8 text-gray-500" />
              </div>

              <div className="p-4 bg-purple-500/10 rounded-lg border border-purple-500/30">
                <div className="text-xs text-purple-400 font-semibold mb-2">DESTINATION ZONE</div>
                <div className="text-lg font-mono text-purple-400">{rule.destZone}</div>
              </div>
            </div>

            <div className="mt-4 p-4 bg-green-500/10 rounded-lg border border-green-500/30">
              <div className="flex items-center space-x-2 mb-2">
                <Globe className="w-4 h-4 text-green-400" />
                <div className="text-xs text-green-400 font-semibold">PUBLIC IP ADDRESS</div>
              </div>
              <code className="text-xl font-mono text-green-400">{rule.publicIP}</code>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-700/50 text-xs text-gray-500">
              Created: {new Date(rule.createdAt).toLocaleString()}
            </div>
          </div>
        ))}
      </div>

      {/* NAT Information */}
      <div className="bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur border border-gray-700/50 rounded-xl p-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          <Network className="w-5 h-5 mr-2 text-blue-400" />
          NAT Configuration Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <h4 className="font-semibold text-blue-400">What is NAT?</h4>
            <p className="text-sm text-gray-400">
              Network Address Translation (NAT) allows internal private IP addresses to access the internet 
              by translating them to a public IP address. This is essential for security and IP conservation.
            </p>
          </div>
          <div className="space-y-3">
            <h4 className="font-semibold text-green-400">SNAT (Source NAT)</h4>
            <p className="text-sm text-gray-400">
              SNAT translates the source IP address of outgoing packets. When internal devices access 
              the internet, their private IPs are translated to the configured public IP address.
            </p>
          </div>
          <div className="space-y-3">
            <h4 className="font-semibold text-purple-400">Current Configuration</h4>
            <p className="text-sm text-gray-400">
              Internal network traffic (INTERNAL zone) destined for the internet (EXTERNAL zone) is 
              automatically translated to use the public IP address for internet communication.
            </p>
          </div>
          <div className="space-y-3">
            <h4 className="font-semibold text-orange-400">Security Benefits</h4>
            <p className="text-sm text-gray-400">
              NAT hides internal IP addresses from external networks, provides an additional layer 
              of security, and allows multiple devices to share a single public IP.
            </p>
          </div>
        </div>
      </div>

      {/* NAT Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 backdrop-blur border border-blue-500/30 rounded-xl p-6">
          <Network className="w-8 h-8 text-blue-400 mb-2" />
          <div className="text-3xl font-bold text-blue-400">{natRules.length}</div>
          <div className="text-sm text-blue-400/75">Active NAT Rules</div>
        </div>

        <div className="bg-gradient-to-br from-green-500/20 to-green-600/20 backdrop-blur border border-green-500/30 rounded-xl p-6">
          <CheckCircle className="w-8 h-8 text-green-400 mb-2" />
          <div className="text-3xl font-bold text-green-400">
            {natRules.filter(r => r.enabled).length}
          </div>
          <div className="text-sm text-green-400/75">Enabled Rules</div>
        </div>

        <div className="bg-gradient-to-br from-purple-500/20 to-purple-600/20 backdrop-blur border border-purple-500/30 rounded-xl p-6">
          <Globe className="w-8 h-8 text-purple-400 mb-2" />
          <div className="text-3xl font-bold text-purple-400">
            {new Set(natRules.map(r => r.publicIP)).size}
          </div>
          <div className="text-sm text-purple-400/75">Public IPs</div>
        </div>
      </div>
    </div>
  );
};

export default NATPanel;

