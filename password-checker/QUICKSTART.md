# 🚀 Password Strength Checker - Quick Start

Get your interactive password checker running in 3 minutes!

## 📦 Step 1: Install Dependencies

```bash
# Navigate to password-checker
cd /Users/prafulreddy/Desktop/CYBER_SECURITY/password-checker

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

## 🎯 Step 2: Start the Backend

Open a terminal:

```bash
cd /Users/prafulreddy/Desktop/CYBER_SECURITY/password-checker/backend
npm start
```

You should see:
```
🔒🔒🔒🔒🔒🔒🔒🔒🔒🔒🔒🔒🔒🔒🔒🔒🔒🔒🔒🔒
🔒                                      🔒
🔒  PASSWORD CHECKER API ONLINE        🔒
🔒                                      🔒
🔒  Server: http://localhost:5002     🔒
🔒  Status: ACTIVE                      🔒
🔒                                      🔒
🔒🔒🔒🔒🔒🔒🔒🔒🔒🔒🔒🔒🔒🔒🔒🔒🔒🔒🔒🔒
```

## 🎨 Step 3: Start the Frontend

Open a **new terminal**:

```bash
cd /Users/prafulreddy/Desktop/CYBER_SECURITY/password-checker/frontend
npm run dev
```

## 🌐 Step 4: Open Your Browser

The app will automatically open at: **http://localhost:3001**

If not, manually navigate to that URL.

## 🎮 Step 5: Try It Out!

### Left Box - Check Password Strength
1. **Type a password** in the input field
2. **Watch the jelly character** (at top) react:
   - Weak password → Character shakes head 😟
   - Strong password → Character celebrates 🎉
3. **Move your mouse** around - Character's eyes follow!
4. **See detailed analysis** - Score, entropy, crack time

### Right Box - Get Strong Passwords
1. **View 5 pre-generated passwords** with strength scores
2. **Click copy icon** to use any password
3. **Click "Generate New Passwords"** for fresh suggestions
4. **All passwords are maximum strength**

## 🎯 What to Expect

### Character Reactions

| Password Strength | Character | Reaction |
|------------------|-----------|----------|
| None | 😴 | Sleeping |
| Very Weak | 😢 | Crying + Shaking |
| Weak | 😟 | Sad + Nodding No |
| Moderate | 😐 | Neutral |
| Strong | 😊 | Smiling |
| Excellent | 🎉 | Happy Dance! |

### Try These Examples

**Weak:**
```
password
123456
```

**Moderate:**
```
MyPassword1
Welcome123
```

**Strong:**
```
MyP@ssw0rd!2024
```

**Excellent:**
```
X9$mQ2#vL8@pR5!
SecureDragon742!@Phoenix
```

## 💡 Features to Explore

- ✨ **Real-time Analysis** - Instant feedback
- 📊 **Score Display** - 0-100 points
- 🎨 **Interactive Character** - Mouse tracking
- 🔒 **Security Tips** - Improvement suggestions
- ⚡ **Entropy Calculation** - Randomness measure
- ⏱️ **Crack Time Estimation** - How long to break?
- 🎲 **Password Generator** - One-click creation

## 🐛 Troubleshooting

### Backend Error?
```bash
# Kill process on port 5002
lsof -ti :5002 | xargs kill -9

# Restart
npm start
```

### Frontend Error?
```bash
# Make sure you're using npm run dev, not npm start
npm run dev
```

### Character Not Moving?
- Move your mouse around the screen
- Character eyes should follow cursor
- Make sure JavaScript is enabled

## 📚 Want More?

Check out the full [README.md](./README.md) for:
- Complete API documentation
- Customization options
- Security best practices
- Testing examples
- Technical details

---

**Enjoy creating secure passwords! 🔐**

