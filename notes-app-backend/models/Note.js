const mongoose = require('mongoose');

module.exports = mongoose.model('Note', new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true, trim: true },
  content: { type: String, default: '' },
}, { timestamps: true }));
