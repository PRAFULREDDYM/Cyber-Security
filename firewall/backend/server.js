import express from 'express';
import cors from 'cors';
import { WebSocketServer } from 'ws';
import http from 'http';
import { FirewallEngine } from './firewall/engine.js';
import { PacketGenerator } from './utils/packetGenerator.js';
import { AnalyticsService } from './utils/analytics.js';

const app = express();
const server = http.createServer(app);
const wss = new WebSocketServer({ server });

app.use(cors());
app.use(express.json());

// Initialize firewall components
const firewall = new FirewallEngine();
const packetGen = new PacketGenerator();
const analytics = new AnalyticsService();

// WebSocket for real-time updates
const clients = new Set();

wss.on('connection', (ws) => {
  clients.add(ws);
  console.log('✅ Client connected');
  
  ws.on('close', () => {
    clients.delete(ws);
    console.log('❌ Client disconnected');
  });
});

function broadcast(data) {
  clients.forEach(client => {
    if (client.readyState === 1) {
      client.send(JSON.stringify(data));
    }
  });
}

// API Routes
app.get('/api/zones', (req, res) => {
  res.json(firewall.getZones());
});

app.get('/api/rules', (req, res) => {
  res.json(firewall.getRules());
});

app.post('/api/rules', (req, res) => {
  const rule = firewall.addRule(req.body);
  broadcast({ type: 'rule_added', data: rule });
  res.json(rule);
});

app.delete('/api/rules/:id', (req, res) => {
  firewall.deleteRule(req.params.id);
  broadcast({ type: 'rule_deleted', data: { id: req.params.id } });
  res.json({ success: true });
});

app.get('/api/nat', (req, res) => {
  res.json(firewall.getNATConfig());
});

app.post('/api/nat', (req, res) => {
  const config = firewall.updateNATConfig(req.body);
  res.json(config);
});

app.get('/api/logs', (req, res) => {
  const { limit = 100, type } = req.query;
  res.json(firewall.getLogs(parseInt(limit), type));
});

app.get('/api/analytics', (req, res) => {
  res.json(analytics.getAnalytics());
});

app.get('/api/threats', (req, res) => {
  res.json(analytics.getThreats());
});

app.get('/api/stats', (req, res) => {
  res.json({
    zones: firewall.getZones().length,
    rules: firewall.getRules().length,
    logs: firewall.getLogCount(),
    threats: analytics.getThreatCount(),
    processed: firewall.getProcessedCount(),
    blocked: firewall.getBlockedCount(),
    allowed: firewall.getAllowedCount()
  });
});

app.post('/api/test-packet', (req, res) => {
  const packet = req.body;
  const result = firewall.processPacket(packet);
  
  analytics.recordPacket(result);
  broadcast({ type: 'packet_processed', data: result });
  
  res.json(result);
});

// Simulate traffic for testing
let simulationInterval;
app.post('/api/simulate/start', (req, res) => {
  if (simulationInterval) {
    return res.json({ error: 'Simulation already running' });
  }
  
  simulationInterval = setInterval(() => {
    const packet = packetGen.generateRandomPacket();
    const result = firewall.processPacket(packet);
    
    analytics.recordPacket(result);
    broadcast({ type: 'packet_processed', data: result });
  }, 500); // Process packet every 500ms
  
  res.json({ status: 'started' });
});

app.post('/api/simulate/stop', (req, res) => {
  if (simulationInterval) {
    clearInterval(simulationInterval);
    simulationInterval = null;
  }
  res.json({ status: 'stopped' });
});

const PORT = process.env.PORT || 5001;
server.listen(PORT, () => {
  console.log('🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥');
  console.log('🔥                                        🔥');
  console.log('🔥   FIREWALL CONTROL CENTER ONLINE      🔥');
  console.log('🔥                                        🔥');
  console.log(`🔥   Server: http://localhost:${PORT}     🔥`);
  console.log('🔥   Status: ACTIVE                       🔥');
  console.log('🔥                                        🔥');
  console.log('🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥');
});

