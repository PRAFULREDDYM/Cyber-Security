import express from 'express';
import cors from 'cors';
import { exec } from 'child_process';
import { promisify } from 'util';
import { PasswordChecker } from './passwordChecker.js';

const execAsync = promisify(exec);
const app = express();
const checker = new PasswordChecker();

app.use(cors());
app.use(express.json());

// Check password strength
app.post('/api/check-password', (req, res) => {
  const { password } = req.body;
  const result = checker.checkPassword(password);
  res.json(result);
});

// Get password suggestion (always unique, never repeating)
// Uses Python cryptographic generator for TRUE randomness
app.get('/api/suggest-password', async (req, res) => {
  try {
    // Use Python's secrets module for cryptographic randomness
    // VARIABLE LENGTH (16-22 chars) = higher entropy + unpredictability
    // Random length each time for maximum security
    const minLen = 16;
    const maxLen = 22;
    const randomLength = minLen + Math.floor(Math.random() * (maxLen - minLen + 1));
    
    const { stdout } = await execAsync(`python3 pwgen.py --len ${randomLength} --show-entropy`);
    const output = stdout.trim();
    
    // Parse output: "password (entropy: XX.X bits)"
    const match = output.match(/^(.+?)\s+\(entropy:\s+([\d.]+)\s+bits\)$/);
    
    let suggestion, entropy;
    if (match) {
      suggestion = match[1];
      entropy = parseFloat(match[2]);
    } else {
      // Fallback if format doesn't match
      suggestion = output.split(' ')[0];
      entropy = 0;
    }
    
    // Check if password was already used
    let attempts = 0;
    while (checker.usedPasswords.has(suggestion) && attempts < 100) {
      const newLength = minLen + Math.floor(Math.random() * (maxLen - minLen + 1));
      const { stdout: newOutput } = await execAsync(`python3 pwgen.py --len ${newLength}`);
      suggestion = newOutput.trim();
      attempts++;
    }
    
    // Mark as used
    checker.usedPasswords.add(suggestion);
    
    // Check strength using our checker
    const result = checker.checkPassword(suggestion);
    
    console.log(`✓ Generated cryptographic password #${checker.usedPasswords.size} (${entropy.toFixed(1)} bits entropy)`);
    
    res.json({
      password: suggestion,
      strength: result,
      entropy: entropy
    });
  } catch (error) {
    console.error('Error generating password with Python:', error);
    // Fallback to JavaScript generator
    const suggestion = checker.generateSuggestion();
    const result = checker.checkPassword(suggestion);
    res.json({
      password: suggestion,
      strength: result
    });
  }
});

// Mark password as copied/used
app.post('/api/mark-used', (req, res) => {
  const { password } = req.body;
  if (password) {
    checker.markAsUsed(password);
    res.json({ success: true, message: 'Password marked as used' });
  } else {
    res.status(400).json({ success: false, message: 'No password provided' });
  }
});

// Get password generation statistics
app.get('/api/stats', (req, res) => {
  const stats = checker.getStats();
  res.json(stats);
});

// Generate custom password from user input (ONLY uses user's data)
app.post('/api/generate-custom', (req, res) => {
  const { userInput } = req.body;
  
  if (!userInput || userInput.trim() === '') {
    return res.status(400).json({ 
      error: 'Please provide some input' 
    });
  }
  
  // Split input into components (words, numbers, etc.)
  const components = userInput
    .split(/[\s,;]+/)
    .filter(part => part.trim() !== '')
    .map(part => part.trim());
  
  if (components.length === 0) {
    return res.status(400).json({ 
      error: 'Please provide at least one word or number' 
    });
  }
  
  // Shuffle components for variation
  const shuffled = [...components].sort(() => Math.random() - 0.5);
  
  // Create password using different strategies (ONLY user's data, NO random chars)
  const strategies = [
    {
      name: 'CamelCase',
      create: () => shuffled.map((comp, i) => 
        i === 0 ? comp.charAt(0).toUpperCase() + comp.slice(1).toLowerCase() 
                : comp.toLowerCase()
      ).join(''),
      description: 'First word capitalized, rest lowercase, joined together'
    },
    {
      name: 'AllCaps',
      create: () => shuffled.join('').toUpperCase(),
      description: 'All components in UPPERCASE, joined together'
    },
    {
      name: 'Underscore Separated',
      create: () => shuffled.join('_'),
      description: 'Components separated by underscores'
    },
    {
      name: 'Dash Separated',
      create: () => shuffled.join('-'),
      description: 'Components separated by dashes'
    },
    {
      name: 'Title Case',
      create: () => shuffled.map(comp => 
        comp.charAt(0).toUpperCase() + comp.slice(1).toLowerCase()
      ).join(''),
      description: 'Each component starts with capital letter, joined together'
    },
    {
      name: 'Alternating Case',
      create: () => shuffled.map((comp, i) => 
        i % 2 === 0 ? comp.toUpperCase() : comp.toLowerCase()
      ).join(''),
      description: 'Alternating between UPPERCASE and lowercase for each component'
    },
    {
      name: 'Reverse Order',
      create: () => shuffled.reverse().join(''),
      description: 'Components in reverse order, joined together'
    },
    {
      name: 'First Letters',
      create: () => shuffled.map(c => c.charAt(0).toUpperCase()).join('') + 
                    shuffled.join('').slice(shuffled.length),
      description: 'First letter of each component capitalized, rest appended'
    }
  ];
  
  // Pick random strategy
  const strategy = strategies[Math.floor(Math.random() * strategies.length)];
  const password = strategy.create();
  
  res.json({
    password,
    strategy: strategy.name,
    description: strategy.description,
    components: shuffled,
    componentsUsed: components.length,
    length: password.length
  });
});

// Get criteria
app.get('/api/criteria', (req, res) => {
  res.json(checker.criteria);
});

const PORT = 5002;
app.listen(PORT, () => {
  console.log('🔒🔒🔒🔒🔒🔒🔒🔒🔒🔒🔒🔒🔒🔒🔒🔒🔒🔒🔒🔒');
  console.log('🔒                                      🔒');
  console.log('🔒  PASSWORD CHECKER API ONLINE        🔒');
  console.log('🔒                                      🔒');
  console.log(`🔒  Server: http://localhost:${PORT}     🔒`);
  console.log('🔒  Status: ACTIVE                      🔒');
  console.log('🔒                                      🔒');
  console.log('🔒🔒🔒🔒🔒🔒🔒🔒🔒🔒🔒🔒🔒🔒🔒🔒🔒🔒🔒🔒');
});

