import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import ZonesPanel from './components/ZonesPanel';
import RulesPanel from './components/RulesPanel';
import LogsPanel from './components/LogsPanel';
import AnalyticsPanel from './components/AnalyticsPanel';
import NATPanel from './components/NATPanel';
import ThreatMonitor from './components/ThreatMonitor';
import { api } from './services/api';
import { Shield, Activity, AlertTriangle, Zap, Network } from 'lucide-react';

function App() {
  const [stats, setStats] = useState({});
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSimulating, setIsSimulating] = useState(false);
  const [ws, setWs] = useState(null);
  const [connectionStatus, setConnectionStatus] = useState('connecting');

  useEffect(() => {
    loadStats();
    const interval = setInterval(loadStats, 2000);
    
    // WebSocket connection
    const websocket = new WebSocket('ws://localhost:5001');
    websocket.onopen = () => {
      console.log('Connected to firewall');
      setConnectionStatus('connected');
    };
    websocket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.type === 'packet_processed') {
        loadStats();
      }
    };
    websocket.onerror = () => setConnectionStatus('error');
    websocket.onclose = () => setConnectionStatus('disconnected');
    setWs(websocket);
    
    return () => {
      clearInterval(interval);
      websocket.close();
    };
  }, []);

  const loadStats = async () => {
    try {
      const data = await api.getStats();
      setStats(data);
    } catch (error) {
      console.error('Error loading stats:', error);
    }
  };

  const toggleSimulation = async () => {
    if (isSimulating) {
      await api.stopSimulation();
    } else {
      await api.startSimulation();
    }
    setIsSimulating(!isSimulating);
  };

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: Activity },
    { id: 'zones', label: 'Zones', icon: Shield },
    { id: 'rules', label: 'Rules', icon: Zap },
    { id: 'nat', label: 'NAT', icon: Network },
    { id: 'logs', label: 'Logs', icon: Activity },
    { id: 'analytics', label: 'Analytics', icon: Activity },
    { id: 'threats', label: 'Threats', icon: AlertTriangle }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-gray-100">
      {/* Header */}
      <header className="bg-black/50 backdrop-blur-lg border-b border-red-500/30 sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Shield className="w-8 h-8 text-red-500" />
                <div className={`absolute -top-1 -right-1 w-3 h-3 rounded-full ${
                  connectionStatus === 'connected' ? 'bg-green-500' : 'bg-red-500'
                } animate-pulse`}></div>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
                  FIREWALL CONTROL CENTER
                </h1>
                <p className="text-xs text-gray-400">Advanced Network Security System v1.0</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-6 px-4 bg-black/30 rounded-lg py-2">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-400">{stats.allowed || 0}</div>
                  <div className="text-xs text-gray-400">ALLOWED</div>
                </div>
                <div className="w-px h-10 bg-gray-700"></div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-red-400">{stats.blocked || 0}</div>
                  <div className="text-xs text-gray-400">BLOCKED</div>
                </div>
                <div className="w-px h-10 bg-gray-700"></div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-400">{stats.processed || 0}</div>
                  <div className="text-xs text-gray-400">TOTAL</div>
                </div>
              </div>
              
              <button
                onClick={toggleSimulation}
                className={`px-6 py-2 rounded-lg font-semibold transition-all shadow-lg ${
                  isSimulating
                    ? 'bg-red-500 hover:bg-red-600 animate-pulse'
                    : 'bg-green-500 hover:bg-green-600'
                }`}
              >
                {isSimulating ? '⏹ STOP SIMULATION' : '▶ START SIMULATION'}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-black/30 backdrop-blur border-b border-gray-700/50">
        <div className="container mx-auto px-6">
          <div className="flex space-x-1">
            {tabs.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-3 font-medium transition-all flex items-center space-x-2 ${
                    activeTab === tab.id
                      ? 'bg-red-500/20 border-b-2 border-red-500 text-red-400'
                      : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        {activeTab === 'dashboard' && <Dashboard stats={stats} />}
        {activeTab === 'zones' && <ZonesPanel />}
        {activeTab === 'rules' && <RulesPanel />}
        {activeTab === 'nat' && <NATPanel />}
        {activeTab === 'logs' && <LogsPanel />}
        {activeTab === 'analytics' && <AnalyticsPanel />}
        {activeTab === 'threats' && <ThreatMonitor />}
      </main>

      {/* Footer */}
      <footer className="bg-black/50 border-t border-gray-800 mt-12">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between text-gray-500 text-sm">
            <p>Firewall Control Center v1.0 | Protecting Your Network 24/7</p>
            <div className="flex items-center space-x-4">
              <span className={`flex items-center space-x-2 ${
                connectionStatus === 'connected' ? 'text-green-400' : 'text-red-400'
              }`}>
                <div className={`w-2 h-2 rounded-full ${
                  connectionStatus === 'connected' ? 'bg-green-400' : 'bg-red-400'
                } animate-pulse`}></div>
                <span>{connectionStatus.toUpperCase()}</span>
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

