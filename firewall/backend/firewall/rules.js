import { v4 as uuidv4 } from 'uuid';

export class RuleManager {
  constructor() {
    this.rules = [];
  }
  
  addRule(ruleData) {
    const rule = {
      id: uuidv4(),
      ...ruleData,
      createdAt: new Date().toISOString(),
      hitCount: 0
    };
    this.rules.push(rule);
    this.rules.sort((a, b) => a.priority - b.priority);
    return rule;
  }
  
  deleteRule(id) {
    this.rules = this.rules.filter(r => r.id !== id);
  }
  
  getAllRules() {
    return this.rules;
  }
  
  matchPacket(packet) {
    for (const rule of this.rules) {
      if (!rule.enabled) continue;
      
      // Match source zone
      if (rule.sourceZone && rule.sourceZone !== 'any' && rule.sourceZone !== packet.sourceZone) {
        continue;
      }
      
      // Match dest zone
      if (rule.destZone && rule.destZone !== 'any' && rule.destZone !== packet.destZone) {
        continue;
      }
      
      // Match protocol
      if (rule.protocol && rule.protocol !== 'any' && rule.protocol !== packet.protocol) {
        continue;
      }
      
      // Match destination port
      if (rule.destPort && rule.destPort !== packet.destPort) {
        continue;
      }
      
      // Rule matched
      rule.hitCount++;
      return rule;
    }
    
    return null;
  }
}

