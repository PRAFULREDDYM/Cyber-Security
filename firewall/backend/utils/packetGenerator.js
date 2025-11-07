export class PacketGenerator {
  constructor() {
    this.internalIPs = [
      '192.168.1.10', '192.168.1.20', '192.168.1.30',
      '10.0.0.5', '10.0.0.15', '10.0.0.25'
    ];
    
    this.externalIPs = [
      '8.8.8.8', '1.1.1.1', '142.250.80.46',
      '151.101.1.140', '13.107.42.14', '104.16.249.249'
    ];
    
    this.dmzIPs = ['172.16.0.10', '172.16.0.20'];
    
    this.protocols = ['tcp', 'udp', 'icmp'];
    this.ports = [80, 443, 22, 3389, 3306, 8080, 53];
  }
  
  generateRandomPacket() {
    const scenarios = [
      // Internal to External (web browsing) - 60%
      () => ({
        sourceIP: this.randomElement(this.internalIPs),
        destIP: this.randomElement(this.externalIPs),
        protocol: 'tcp',
        destPort: Math.random() > 0.5 ? 443 : 80
      }),
      // External to Internal (attack attempt) - 20%
      () => ({
        sourceIP: this.randomElement(this.externalIPs),
        destIP: this.randomElement(this.internalIPs),
        protocol: 'tcp',
        destPort: this.randomElement([22, 3389, 445, 135, 3306])
      }),
      // Internal to DMZ - 15%
      () => ({
        sourceIP: this.randomElement(this.internalIPs),
        destIP: this.randomElement(this.dmzIPs),
        protocol: 'tcp',
        destPort: this.randomElement([80, 443, 8080])
      }),
      // DNS queries - 5%
      () => ({
        sourceIP: this.randomElement(this.internalIPs),
        destIP: this.randomElement(this.externalIPs),
        protocol: 'udp',
        destPort: 53
      })
    ];
    
    const weights = [0.6, 0.2, 0.15, 0.05];
    const rand = Math.random();
    let sum = 0;
    
    for (let i = 0; i < weights.length; i++) {
      sum += weights[i];
      if (rand <= sum) {
        return scenarios[i]();
      }
    }
    
    return scenarios[0]();
  }
  
  randomElement(array) {
    return array[Math.floor(Math.random() * array.length)];
  }
}

