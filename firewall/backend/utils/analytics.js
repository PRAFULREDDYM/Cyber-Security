export class AnalyticsService {
  constructor() {
    this.packets = [];
    this.threats = [];
    this.maxPackets = 1000;
  }
  
  recordPacket(result) {
    this.packets.unshift({
      timestamp: result.packet.timestamp,
      action: result.action,
      sourceZone: result.packet.sourceZone,
      destZone: result.packet.destZone,
      protocol: result.packet.protocol,
      natted: result.natted
    });
    
    if (this.packets.length > this.maxPackets) {
      this.packets.pop();
    }
    
    // Detect potential threats
    if (result.action === 'deny' && result.packet.sourceZone === 'EXTERNAL') {
      this.threats.unshift({
        timestamp: result.packet.timestamp,
        sourceIP: result.packet.sourceIP,
        destIP: result.packet.destIP,
        destPort: result.packet.destPort,
        severity: this.calculateSeverity(result.packet),
        type: this.detectThreatType(result.packet)
      });
      
      if (this.threats.length > 100) {
        this.threats.pop();
      }
    }
  }
  
  calculateSeverity(packet) {
    const highRiskPorts = [22, 23, 3389, 445, 135, 1433, 3306];
    if (highRiskPorts.includes(packet.destPort)) return 'high';
    return 'medium';
  }
  
  detectThreatType(packet) {
    const portTypes = {
      22: 'SSH Brute Force Attempt',
      23: 'Telnet Access Attempt',
      3389: 'RDP Attack',
      445: 'SMB Exploit Attempt',
      135: 'RPC Exploit',
      1433: 'SQL Server Attack',
      3306: 'MySQL Attack'
    };
    
    return portTypes[packet.destPort] || 'Port Scan';
  }
  
  getAnalytics() {
    const now = Date.now();
    const last24h = this.packets.filter(p => 
      now - new Date(p.timestamp).getTime() < 24 * 60 * 60 * 1000
    );
    
    return {
      totalPackets: this.packets.length,
      last24h: last24h.length,
      byAction: this.groupBy(last24h, 'action'),
      byProtocol: this.groupBy(last24h, 'protocol'),
      bySourceZone: this.groupBy(last24h, 'sourceZone'),
      natted: last24h.filter(p => p.natted).length,
      timeline: this.getTimeline(last24h)
    };
  }
  
  groupBy(array, key) {
    return array.reduce((acc, item) => {
      const value = item[key];
      acc[value] = (acc[value] || 0) + 1;
      return acc;
    }, {});
  }
  
  getTimeline(packets) {
    const timeline = {};
    packets.forEach(p => {
      const hour = new Date(p.timestamp).toISOString().slice(0, 13);
      timeline[hour] = (timeline[hour] || 0) + 1;
    });
    
    return Object.entries(timeline).map(([time, count]) => ({
      time: time.slice(11, 13) + ':00',
      count
    })).slice(-24);
  }
  
  getThreats() {
    return this.threats;
  }
  
  getThreatCount() {
    return this.threats.length;
  }
}

