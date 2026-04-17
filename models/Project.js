const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  image_url: {
    type: String,
    default: 'https://via.placeholder.com/400x250'
  }
}, { timestamps: true });

module.exports = mongoose.model('Project', projectSchema);
