import { v4 as uuidv4 } from 'uuid';

export class ZoneManager {
  constructor() {
    this.zones = [];
  }
  
  addZone(zoneData) {
    const zone = {
      id: uuidv4(),
      ...zoneData,
      createdAt: new Date().toISOString()
    };
    this.zones.push(zone);
    return zone;
  }
  
  getAllZones() {
    return this.zones;
  }
  
  getZoneForIP(ip) {
    // Simple IP matching (in production, use proper CIDR matching)
    for (const zone of this.zones) {
      for (const network of zone.networks) {
        if (this.ipInNetwork(ip, network)) {
          return zone;
        }
      }
    }
    return null;
  }
  
  ipInNetwork(ip, network) {
    // Simplified IP matching
    if (network === '0.0.0.0/0') return true;
    
    const [netIP, mask] = network.split('/');
    const ipParts = ip.split('.').map(Number);
    const netParts = netIP.split('.').map(Number);
    
    // Simple prefix matching
    if (mask >= 8 && ipParts[0] === netParts[0]) return true;
    if (mask >= 16 && ipParts[0] === netParts[0] && ipParts[1] === netParts[1]) return true;
    
    return false;
  }
}

