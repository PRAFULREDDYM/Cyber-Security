export class Logger {
  constructor() {
    this.logs = [];
    this.maxLogs = 10000;
  }
  
  log(result) {
    const logEntry = {
      timestamp: new Date().toISOString(),
      type: result.action === 'allow' ? 'ALLOW' : 'BLOCK',
      sourceIP: result.packet.sourceIP,
      destIP: result.packet.destIP,
      sourceZone: result.packet.sourceZone,
      destZone: result.packet.destZone,
      protocol: result.packet.protocol,
      destPort: result.packet.destPort,
      rule: result.rule?.name || 'Default Deny',
      natted: result.natted,
      reason: result.reason
    };
    
    this.logs.unshift(logEntry);
    
    if (this.logs.length > this.maxLogs) {
      this.logs.pop();
    }
  }
  
  getLogs(limit = 100, type = null) {
    let logs = this.logs;
    
    if (type) {
      logs = logs.filter(log => log.type === type.toUpperCase());
    }
    
    return logs.slice(0, limit);
  }
  
  getCount() {
    return this.logs.length;
  }
}

