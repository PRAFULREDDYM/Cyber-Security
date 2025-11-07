A sophisticated, enterprise-grade firewall management system with real-time monitoring, threat detection, and comprehensive analytics. Built with Node.js, Express, React, and Tailwind CSS.

![Firewall Control Center](https://img.shields.io/badge/Status-Active-success)
![Version](https://img.shields.io/badge/Version-1.0.0-blue)
![License](https://img.shields.io/badge/License-MIT-green)

## 🚀 Features

### Core Firewall Capabilities
- **Zone-Based Security** - Define and manage network zones (Internal, External, DMZ)
- **Rule-Based Filtering** - Create sophisticated traffic filtering rules with priority-based matching
- **NAT Configuration** - Full Source NAT (SNAT) support for internet access
- **Real-time Logging** - Comprehensive logging of all network traffic
- **Threat Detection** - Automatic identification of suspicious activities and attacks
- **Live Monitoring** - WebSocket-based real-time updates

### Advanced Features
- **Traffic Simulation** - Built-in packet generator for testing and demonstration
- **Analytics Dashboard** - Comprehensive charts and statistics
- **Protocol Analysis** - Deep inspection of TCP, UDP, and ICMP traffic
- **Severity Classification** - Automatic threat severity assessment
- **Hit Count Tracking** - Monitor rule usage and effectiveness
- **24/7 Monitoring** - Continuous traffic analysis and reporting

### Professional UI
- **Dark Theme** - Intense, professional cybersecurity aesthetic
- **Interactive Charts** - Real-time data visualization with Recharts
- **Responsive Design** - Works seamlessly on all screen sizes
- **Live Updates** - Real-time statistics without page refresh
- **Intuitive Navigation** - Easy-to-use tabbed interface

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- A modern web browser (Chrome, Firefox, Safari, Edge)

## 🛠️ Installation

### 1. Clone or Navigate to the Project

```bash
cd /Users/prafulreddy/Desktop/CYBER_SECURITY/firewall
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

This will install:
- express - Web server framework
- cors - Cross-origin resource sharing
- ws - WebSocket support
- uuid - Unique ID generation

### 3. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

This will install:
- react & react-dom - UI framework
- vite - Build tool and dev server
- tailwindcss - Styling framework
- recharts - Charts and graphs
- lucide-react - Icon library
- axios - HTTP client

## 🚀 Running the Application

### Start the Backend Server

Open a terminal and run:

```bash
cd /Users/prafulreddy/Desktop/CYBER_SECURITY/firewall/backend
npm start
```

You should see:
```
🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥
🔥                                        🔥
🔥   FIREWALL CONTROL CENTER ONLINE      🔥
🔥                                        🔥
🔥   Server: http://localhost:5001     🔥
🔥   Status: ACTIVE                       🔥
🔥                                        🔥
🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥
```

### Start the Frontend Development Server

Open a **new terminal** and run:

```bash
cd /Users/prafulreddy/Desktop/CYBER_SECURITY/firewall/frontend
npm run dev
```

The application should automatically open in your browser at:
```
http://localhost:3000
```

## 📊 Using the Firewall

### 1. Dashboard
- View real-time statistics (allowed, blocked, total packets)
- Monitor traffic timeline over 24 hours
- See protocol and zone distribution charts
- Track recent threats

### 2. Zones Panel
- View configured network zones:
  - **INTERNAL** (192.168.0.0/16, 10.0.0.0/8) - High Trust
  - **EXTERNAL** (0.0.0.0/0) - Low Trust (Internet)
  - **DMZ** (172.16.0.0/12) - Medium Trust
- Each zone has specific security policies

### 3. Rules Panel
- View all firewall rules sorted by priority
- Monitor rule hit counts
- See which rules are actively filtering traffic
- Default rules include:
  - Allow Internal → External HTTPS/HTTP
  - Allow Internal → DMZ HTTP
  - Block External → Internal (all traffic)

### 4. NAT Panel
- View NAT configurations
- Monitor source NAT translations
- See public IP mappings
- Understand how internal IPs are translated for internet access

### 5. Logs Panel
- Real-time traffic logs
- Filter by ALLOW/BLOCK
- Search by IP address or zone
- View protocol, port, and matching rule information

### 6. Analytics Panel
- Comprehensive traffic statistics
- Protocol distribution analysis
- Zone-based traffic patterns
- 24-hour trending data

### 7. Threats Monitor
- Real-time threat detection
- Severity classification (High/Medium/Low)
- Threat type identification
- Attack attempt blocking

## 🧪 Testing the Firewall

### Start Traffic Simulation

1. Click the **"START SIMULATION"** button in the header
2. The system will generate realistic network traffic:
   - Internal → External web browsing (60%)
   - External → Internal attack attempts (20%)
   - Internal → DMZ requests (15%)
   - DNS queries (5%)

3. Watch the dashboard update in real-time:
   - Packet counts increase
   - Charts update dynamically
   - Threats are detected and logged
   - Rules are matched and applied

4. Click **"STOP SIMULATION"** to pause traffic generation

### Understanding the Results

- **Green (ALLOW)**: Traffic matched an allow rule
- **Red (BLOCK)**: Traffic was blocked (no matching allow rule or explicit deny)
- **Threats**: External → Internal traffic on sensitive ports (SSH, RDP, SMB, etc.)

## 📁 Project Structure

```
CYBER_SECURITY/
└── firewall/
├── backend/
│   ├── server.js                 # Express server with WebSocket
│   ├── firewall/
│   │   ├── engine.js            # Main firewall logic
│   │   ├── zones.js             # Zone management
│   │   ├── rules.js             # Rule matching engine
│   │   ├── nat.js               # NAT translation
│   │   └── logger.js            # Traffic logging
│   └── utils/
│       ├── packetGenerator.js   # Traffic simulation
│       └── analytics.js         # Statistics and analytics
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx              # Main application
│   │   ├── components/
│   │   │   ├── Dashboard.jsx    # Main dashboard
│   │   │   ├── ZonesPanel.jsx   # Zone management
│   │   │   ├── RulesPanel.jsx   # Rule viewer
│   │   │   ├── LogsPanel.jsx    # Traffic logs
│   │   │   ├── AnalyticsPanel.jsx  # Analytics
│   │   │   ├── NATPanel.jsx     # NAT configuration
│   │   │   └── ThreatMonitor.jsx   # Threat detection
│   │   └── services/
│   │       └── api.js           # API client
│   ├── index.html
│   └── tailwind.config.js
│
    ├── README.md                     # This file
    ├── QUICKSTART.md                 # Quick start guide
    └── package.json                  # Root package file
```

## 🔧 API Endpoints

### Statistics
- `GET /api/stats` - Overall firewall statistics

### Zones
- `GET /api/zones` - Get all network zones

### Rules
- `GET /api/rules` - Get all firewall rules
- `POST /api/rules` - Add new rule
- `DELETE /api/rules/:id` - Delete rule

### NAT
- `GET /api/nat` - Get NAT configuration
- `POST /api/nat` - Add NAT rule

### Logs
- `GET /api/logs?limit=100&type=allow` - Get traffic logs

### Analytics
- `GET /api/analytics` - Get analytics data
- `GET /api/threats` - Get detected threats

### Simulation
- `POST /api/simulate/start` - Start traffic simulation
- `POST /api/simulate/stop` - Stop simulation

### Testing
- `POST /api/test-packet` - Test a single packet

## 🎨 Customization

### Adding New Zones

Edit `backend/firewall/engine.js` in the `initialize()` method:

```javascript
this.zoneManager.addZone({
  name: 'GUEST',
  networks: ['172.20.0.0/16'],
  trustLevel: 'low',
  description: 'Guest network for visitors'
});
```

### Adding New Rules

```javascript
this.ruleManager.addRule({
  name: 'Allow Guest to External DNS',
  sourceZone: 'GUEST',
  destZone: 'EXTERNAL',
  protocol: 'udp',
  destPort: 53,
  action: 'allow',
  enabled: true,
  priority: 5
});
```

### Modifying Colors

Edit `frontend/tailwind.config.js` or component files to customize the color scheme.

## 🐛 Troubleshooting

### Backend Won't Start
```bash
# Check if port 5000 is already in use
lsof -i :5000

# Kill the process if needed
kill -9 <PID>
```

### Frontend Won't Connect
- Ensure backend is running on port 5000
- Check browser console for errors
- Verify CORS is enabled in backend

### WebSocket Connection Issues
- Check firewall/antivirus settings
- Ensure both servers are running
- Look for connection errors in browser console

## 🔐 Security Notes

This is a **demonstration/educational project**. For production use:

1. Add authentication and authorization
2. Implement HTTPS/WSS
3. Add input validation and sanitization
4. Use proper CIDR matching for IP ranges
5. Add rate limiting and DDoS protection
6. Implement proper error handling
7. Add database persistence
8. Use environment variables for configuration

## 📝 License

MIT License - Feel free to use this project for learning and development.

## 🤝 Contributing

This is an educational project. Feel free to:
- Add new features
- Improve the UI
- Add more analytics
- Implement additional security features

## 📞 Support

For issues or questions:
1. Check the console logs (both backend and frontend)
2. Verify all dependencies are installed
3. Ensure ports 3000 and 5000 are available

## 🎯 Future Enhancements

- [ ] Add user authentication
- [ ] Implement persistent storage (database)
- [ ] Add email/SMS alerts for threats
- [ ] Create custom rule builder UI
- [ ] Add GeoIP blocking
- [ ] Implement IDS/IPS features
- [ ] Add packet capture functionality
- [ ] Create detailed reporting system
- [ ] Add multi-firewall management
- [ ] Implement VPN integration

---

**Made with 🔥 for Cybersecurity Education**

Start protecting your network today!

