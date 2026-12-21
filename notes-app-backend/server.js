const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());
app.use('/api/auth', require('./routes/auth'));
app.use('/api/notes', require('./routes/notes'));
app.use((req, res) => res.status(404).json({ message: 'Route not found' }));
app.use((err, req, res, next) => {
  const bad = err.name === 'ValidationError' || err.name === 'CastError';
  const status = bad ? 400 : err.status || 500;
  res.status(status).json({ message: status === 500 ? 'Server error' : err.message });
});

mongoose.connect(process.env.MONGO_URI).then(() => {
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log('Server running on port ' + port));
}).catch((err) => {
  console.error('MongoDB connection failed:', err.message);
  process.exit(1);
});
