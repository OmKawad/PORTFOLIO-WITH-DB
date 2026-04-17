const mongoose = require('mongoose');

const certificationSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  issuer: {
    type: String,
    required: true
  },
  date: {
    type: String,
    required: true
  },
  image_or_link: {
    type: String,
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model('Certification', certificationSchema);
