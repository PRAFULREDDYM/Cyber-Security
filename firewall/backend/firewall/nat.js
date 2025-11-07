import { v4 as uuidv4 } from 'uuid';

export class NATManager {
  constructor() {
    this.rules = [];
    this.translations = new Map();
  }
  
  addNATRule(ruleData) {
    const rule = {
      id: uuidv4(),
      ...ruleData,
      createdAt: new Date().toISOString()
    };
    this.rules.push(rule);
    return rule;
  }
  
  getAllRules() {
    return this.rules;
  }
  
  applyNAT(packet) {
    for (const rule of this.rules) {
      if (!rule.enabled) continue;
      
      if (rule.sourceZone === packet.sourceZone && rule.destZone === packet.destZone) {
        // Apply SNAT
        const translation = {
          originalIP: packet.sourceIP,
          translatedIP: rule.publicIP,
          timestamp: new Date().toISOString()
        };
        
        this.translations.set(packet.id, translation);
        return rule;
      }
    }
    
    return null;
  }
}

