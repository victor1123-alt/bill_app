const express = require('express');
const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'VTU Backend API' });
});

// Placeholder for auth routes
app.post('/login', (req, res) => {
  // TODO: Implement login
  res.json({ token: 'fake-token' });
});

app.post('/signup', (req, res) => {
  // TODO: Implement signup
  res.json({ message: 'User created' });
});

// Placeholder for services
app.get('/services', (req, res) => {
  res.json([
    { id: 1, name: 'Data', description: 'Buy data from ISPs' },
    { id: 2, name: 'Airtime', description: 'Recharge airtime' },
    // etc.
  ]);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});