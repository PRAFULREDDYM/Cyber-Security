# 🔐 Password Strength Checker

An interactive, real-time password strength analyzer with an animated jelly character that reacts to your password security level. Built with React, Node.js, and Tailwind CSS.

![Password Checker](https://img.shields.io/badge/Status-Active-success)
![Version](https://img.shields.io/badge/Version-1.0.0-blue)
![React](https://img.shields.io/badge/React-18.2-61dafb)

## ✨ Features

### 🎯 Core Functionality
- **Real-time Strength Analysis** - Instant feedback as you type
- **Advanced Scoring Algorithm** - Multi-criteria password evaluation
- **Entropy Calculation** - Mathematical measure of password randomness
- **Time to Crack Estimation** - Realistic attack time predictions
- **Password Generator** - One-click secure password creation

### 🎨 Interactive UI
- **Two Separate Boxes** - Dedicated checker and generator sections
- **Animated Jelly Character** - Cute character that reacts to password strength
- **Mouse Tracking** - Character's eyes follow your cursor
- **Emotional Reactions** - Happy when strong, sad when weak
- **Smooth Animations** - CSS-based animations for fluid experience
- **Futuristic Design** - Modern dark theme with gradients and glassmorphism
- **One-Click Copy** - Easy password copying with visual feedback

### 🔒 Security Criteria
- ✅ Minimum length (8+ characters)
- ✅ Uppercase letters (A-Z)
- ✅ Lowercase letters (a-z)
- ✅ Numbers (0-9)
- ✅ Special characters (!@#$%^&*)
- ✅ No repeated characters
- ✅ No sequential patterns
- ✅ No common words
- ✅ High entropy score
- ✅ Character variety

### 📊 Strength Levels
- **Very Weak** (0-19 points) - 😢 Red - Vulnerable
- **Weak** (20-39 points) - 😟 Red - Easily crackable
- **Moderate** (40-59 points) - 😐 Orange - Acceptable but improvable
- **Strong** (60-79 points) - 😊 Green - Good security
- **Excellent** (80-100 points) - 🎉 Bright Green - Maximum security

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
# Navigate to the password-checker directory
cd /Users/prafulreddy/Desktop/CYBER_SECURITY/password-checker

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### Running the Application

**Terminal 1 - Start Backend:**
```bash
cd /Users/prafulreddy/Desktop/CYBER_SECURITY/password-checker/backend
npm start
```

**Terminal 2 - Start Frontend:**
```bash
cd /Users/prafulreddy/Desktop/CYBER_SECURITY/password-checker/frontend
npm run dev
```

The application will open at **http://localhost:3001**

## 🎮 How to Use

### Password Strength Checker (Left Box)
1. **Type Your Password** - Enter a password in the input field
2. **Watch Real-time Feedback** - See instant strength analysis
3. **Observe the Character** - Watch the jelly character react at the top
4. **Follow Suggestions** - Improve based on feedback
5. **View Detailed Stats** - See score, entropy, and crack time

### Password Generator (Right Box)
1. **View Suggestions** - See 5 pre-generated strong passwords
2. **Check Strength** - Each password shows its strength score
3. **Copy Password** - Click copy icon to use any password
4. **Generate New** - Click "Generate New Passwords" for fresh suggestions

### Character Reactions

- **Sleeping** 😴 - No password entered yet
- **Crying** 😢 - Very weak password (shaking head)
- **Sad** 😟 - Weak password (nodding no)
- **Neutral** 😐 - Moderate password
- **Smiling** 😊 - Strong password
- **Celebrating** 🎉 - Excellent password (happy dance)

### Mouse Interaction

- Move your mouse around the screen
- The character's eyes will follow your cursor
- Body slightly tilts based on mouse position
- Creates an engaging, interactive experience

## 📁 Project Structure

```
password-checker/
├── backend/
│   ├── server.js              # Express API server
│   ├── passwordChecker.js     # Password analysis engine
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx            # Main application layout
│   │   ├── components/
│   │   │   ├── JellyCharacter.jsx      # Animated character
│   │   │   ├── PasswordChecker.jsx     # Password input & analysis
│   │   │   └── PasswordGenerator.jsx   # Password suggestions
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── tailwind.config.js
│   └── package.json
│
└── README.md
```

## 🔧 API Endpoints

### Check Password Strength
```http
POST /api/check-password
Content-Type: application/json

{
  "password": "YourPassword123!"
}
```

**Response:**
```json
{
  "score": 75,
  "strength": "strong",
  "feedback": ["✓ Good length", "Add more special characters"],
  "criteria": {
    "hasMinLength": true,
    "hasUppercase": true,
    "hasLowercase": true,
    "hasNumbers": true,
    "hasSpecialChars": true
  },
  "color": "#22c55e",
  "emoji": "😊",
  "entropy": "52.67",
  "timeToCrack": "3 years",
  "length": 16
}
```

### Generate Password
```http
GET /api/suggest-password
```

**Response:**
```json
{
  "password": "SecureDragon742!",
  "strength": { ... }
}
```

### Get Criteria
```http
GET /api/criteria
```

## 🎨 Customization

### Modify Scoring Algorithm

Edit `backend/passwordChecker.js`:

```javascript
this.criteria = {
  minLength: 10,              // Change minimum length
  requireUppercase: true,      // Toggle requirements
  requireLowercase: true,
  requireNumbers: true,
  requireSpecialChars: true
};
```

### Change Character Colors

Edit `frontend/src/components/JellyCharacter.jsx`:

```javascript
const getColor = () => {
  if (score >= 80) return '#10b981'; // Change color
  // ... more colors
};
```

### Adjust Animation Speed

Edit `frontend/tailwind.config.js`:

```javascript
animation: {
  'float': 'float 3s ease-in-out infinite', // Change duration
}
```

## 🔍 Password Scoring Breakdown

| Criteria | Points | Description |
|----------|--------|-------------|
| Min Length (8+) | 5 | Basic requirement |
| Uppercase | 5 | A-Z characters |
| Lowercase | 5 | a-z characters |
| Numbers | 5 | 0-9 digits |
| Special Chars | 5 | !@#$%^&* etc. |
| Good Length (12+) | 10 | Bonus for longer |
| Excellent Length (16+) | 10 | Extra bonus |
| No Repeated Chars | 10 | abc not aaa |
| No Sequential | 10 | Not abc or 123 |
| No Common Words | 10 | Not "password" |
| Character Variety | 5 | Diverse chars |
| High Entropy (>50) | 10 | Very random |
| **Maximum Score** | **100** | Excellent strength |

## 🧪 Testing Examples

### Weak Passwords
- `password` - Score: ~15 (Very Weak)
- `12345678` - Score: ~20 (Weak)
- `abcdefgh` - Score: ~25 (Weak)

### Moderate Passwords
- `Password1` - Score: ~40 (Moderate)
- `MyPassword123` - Score: ~50 (Moderate)

### Strong Passwords
- `MyP@ssw0rd!2024` - Score: ~70 (Strong)
- `Tr0ng#P@ssw0rd` - Score: ~75 (Strong)

### Excellent Passwords
- `X9$mQ2#vL8@pR5!nT3` - Score: ~95 (Excellent)
- `SecureDragon742!@Phoenix` - Score: ~90 (Excellent)

## 🌟 Key Features Explained

### Entropy Calculation
Measures password randomness using Shannon entropy:
- Considers character set size
- Accounts for password length
- Higher entropy = harder to crack

### Time to Crack
Estimates time based on:
- 10 billion guesses per second (modern GPU)
- Total possible combinations
- Average case scenario

### Pattern Detection
Identifies:
- Repeated characters (aaa, 111)
- Sequential patterns (abc, 123)
- Common words (password, admin)
- Keyboard patterns (qwerty)

## 📊 Technical Details

### Frontend
- **React 18.2** - UI framework
- **Tailwind CSS 3.3** - Styling
- **Vite** - Build tool
- **Axios** - HTTP client
- **Lucide React** - Icons

### Backend
- **Node.js** - Runtime
- **Express** - Web framework
- **CORS** - Cross-origin support

### Animations
- CSS keyframes for smooth transitions
- Mouse tracking with React hooks
- Real-time position updates
- Hardware-accelerated transforms

## 🔐 Security Best Practices

1. **Length Matters** - Use at least 12-16 characters
2. **Complexity** - Mix all character types
3. **Uniqueness** - Different password for each site
4. **No Personal Info** - Avoid names, dates, etc.
5. **Password Manager** - Use tools to remember passwords
6. **Two-Factor Auth** - Enable when available
7. **Regular Updates** - Change passwords periodically

## 🐛 Troubleshooting

### Backend Won't Start
```bash
# Check if port 5002 is in use
lsof -i :5002
kill -9 <PID>

# Restart backend
npm start
```

### Frontend Connection Error
- Ensure backend is running on port 5002
- Check browser console for errors
- Verify API URL in `PasswordChecker.jsx`

### Character Not Animating
- Check if browser supports CSS animations
- Ensure JavaScript is enabled
- Try refreshing the page

## 📝 License

MIT License - Free to use for learning and development.

## 🤝 Contributing

Feel free to:
- Add new character animations
- Improve scoring algorithm
- Add more security checks
- Enhance UI/UX
- Add internationalization

## 🎯 Future Enhancements

- [ ] Save password history (encrypted)
- [ ] Multi-language support
- [ ] Dark/Light theme toggle
- [ ] More character skins
- [ ] Passphrase generator
- [ ] Breach database check
- [ ] Browser extension
- [ ] Mobile app version

---

**Stay Secure! 🔒**

Created with ❤️ for cybersecurity education.

