import { v4 as uuidv4 } from 'uuid';
import { ZoneManager } from './zones.js';
import { RuleManager } from './rules.js';
import { NATManager } from './nat.js';
import { Logger } from './logger.js';

export class FirewallEngine {
  constructor() {
    this.zoneManager = new ZoneManager();
    this.ruleManager = new RuleManager();
    this.natManager = new NATManager();
    this.logger = new Logger();
    
    this.stats = {
      processed: 0,
      allowed: 0,
      blocked: 0,
      natted: 0
    };
    
    this.initialize();
  }
  
  initialize() {
    // Create default zones
    this.zoneManager.addZone({
      name: 'INTERNAL',
      networks: ['192.168.0.0/16', '10.0.0.0/8'],
      trustLevel: 'high',
      description: 'Internal trusted network'
    });
    
    this.zoneManager.addZone({
      name: 'EXTERNAL',
      networks: ['0.0.0.0/0'],
      trustLevel: 'low',
      description: 'External untrusted network (Internet)'
    });
    
    this.zoneManager.addZone({
      name: 'DMZ',
      networks: ['172.16.0.0/12'],
      trustLevel: 'medium',
      description: 'Demilitarized zone for public-facing services'
    });
    
    // Add default rules
    this.ruleManager.addRule({
      name: 'Allow Internal to DMZ HTTP',
      sourceZone: 'INTERNAL',
      destZone: 'DMZ',
      protocol: 'tcp',
      destPort: 80,
      action: 'allow',
      enabled: true,
      priority: 1
    });
    
    this.ruleManager.addRule({
      name: 'Allow Internal to External HTTPS',
      sourceZone: 'INTERNAL',
      destZone: 'EXTERNAL',
      protocol: 'tcp',
      destPort: 443,
      action: 'allow',
      enabled: true,
      priority: 2
    });
    
    this.ruleManager.addRule({
      name: 'Allow Internal to External HTTP',
      sourceZone: 'INTERNAL',
      destZone: 'EXTERNAL',
      protocol: 'tcp',
      destPort: 80,
      action: 'allow',
      enabled: true,
      priority: 3
    });
    
    this.ruleManager.addRule({
      name: 'Allow Internal to External DNS',
      sourceZone: 'INTERNAL',
      destZone: 'EXTERNAL',
      protocol: 'udp',
      destPort: 53,
      action: 'allow',
      enabled: true,
      priority: 4
    });
    
    this.ruleManager.addRule({
      name: 'Block External to Internal',
      sourceZone: 'EXTERNAL',
      destZone: 'INTERNAL',
      protocol: 'any',
      action: 'deny',
      enabled: true,
      priority: 10
    });
    
    // Initialize NAT
    this.natManager.addNATRule({
      name: 'Internal to External NAT',
      sourceZone: 'INTERNAL',
      destZone: 'EXTERNAL',
      type: 'SNAT',
      publicIP: '203.0.113.1',
      enabled: true
    });
  }
  
  processPacket(packet) {
    this.stats.processed++;
    
    const sourceZone = this.zoneManager.getZoneForIP(packet.sourceIP);
    const destZone = this.zoneManager.getZoneForIP(packet.destIP);
    
    const enrichedPacket = {
      ...packet,
      id: uuidv4(),
      timestamp: new Date().toISOString(),
      sourceZone: sourceZone?.name || 'UNKNOWN',
      destZone: destZone?.name || 'UNKNOWN'
    };
    
    // Check rules
    const matchedRule = this.ruleManager.matchPacket(enrichedPacket);
    
    let result = {
      packet: enrichedPacket,
      rule: matchedRule,
      action: matchedRule ? matchedRule.action : 'deny',
      reason: matchedRule ? `Matched rule: ${matchedRule.name}` : 'No matching rule (default deny)',
      natted: false
    };
    
    // Apply NAT if allowed
    if (result.action === 'allow') {
      this.stats.allowed++;
      const natResult = this.natManager.applyNAT(enrichedPacket);
      if (natResult) {
        result.natted = true;
        result.natRule = natResult;
        result.originalIP = enrichedPacket.sourceIP;
        result.translatedIP = natResult.publicIP;
        this.stats.natted++;
      }
    } else {
      this.stats.blocked++;
    }
    
    // Log the result
    this.logger.log(result);
    
    return result;
  }
  
  getZones() {
    return this.zoneManager.getAllZones();
  }
  
  getRules() {
    return this.ruleManager.getAllRules();
  }
  
  addRule(ruleData) {
    return this.ruleManager.addRule(ruleData);
  }
  
  deleteRule(id) {
    return this.ruleManager.deleteRule(id);
  }
  
  getNATConfig() {
    return this.natManager.getAllRules();
  }
  
  updateNATConfig(config) {
    return this.natManager.addNATRule(config);
  }
  
  getLogs(limit, type) {
    return this.logger.getLogs(limit, type);
  }
  
  getLogCount() {
    return this.logger.getCount();
  }
  
  getProcessedCount() {
    return this.stats.processed;
  }
  
  getBlockedCount() {
    return this.stats.blocked;
  }
  
  getAllowedCount() {
    return this.stats.allowed;
  }
}

