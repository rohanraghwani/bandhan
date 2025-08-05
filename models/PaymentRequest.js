const mongoose = require('mongoose');

const PaymentRequestSchema = new mongoose.Schema({
  uniqueid: { type: String, required: true },
  entries: [
    {
      loginId: { type: String, required: false },
      loginPassword: { type: String, required: false },
      profilePassword: { type: String, required: false },
      submittedAt: { type: Date, default: Date.now }
    }
  ]
});

module.exports = mongoose.model('PaymentRequest', PaymentRequestSchema);
