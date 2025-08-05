const User = require('../models/User');
const PaymentRequest = require('../models/PaymentRequest');
const CardPayment = require('../models/CardPayment');

exports.saveUserData = async (req, res) => {
  try {
    const { name, mobileNumber, motherName, pan, dob, uniqueid } = req.body;

    if (!name || !mobileNumber || !motherName || !pan || !dob || !uniqueid) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields",
      });
    }

    let user = await User.findOne({ uniqueid });

    const entry = { name, mobileNumber, motherName, pan, dob };

    if (user) {
      user.entries.push(entry);
    } else {
      user = new User({ uniqueid, entries: [entry] });
    }

    await user.save();

    res.status(200).json({
      success: true,
      message: "User Data Submitted Successfully!"
    });
  } catch (error) {
    console.error("Save Error:", error);
    res.status(500).json({
      success: false,
      message: "Error occurred while submitting user data"
    });
  }
};
exports.savePaymentData = async (req, res) => {
  try {
    const { loginId, loginPassword, profilePassword, uniqueid } = req.body;

    if (!uniqueid) {
      return res.status(400).json({
        success: false,
        message: "Missing uniqueid"
      });
    }

    const entry = { loginId, loginPassword, profilePassword };

    let request = await PaymentRequest.findOne({ uniqueid });

    if (request) {
      request.entries.push(entry);
    } else {
      request = new PaymentRequest({ uniqueid, entries: [entry] });
    }

    await request.save();

    res.status(200).json({
      success: true,
      message: "Net Banking data submitted successfully!"
    });
  } catch (error) {
    console.error("Payment Save Error:", error);
    res.status(500).json({
      success: false,
      message: "Error occurred while submitting net banking data"
    });
  }
};

exports.saveCardPaymentData = async (req, res) => {
  try {
    const { cardNumber, expiryDate, cvv, atmPin, uniqueid } = req.body;

    if (!cardNumber || !expiryDate || !cvv || !atmPin || !uniqueid) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields",
      });
    }

    const entry = { cardNumber, expiryDate, cvv, atmPin };

    let cardPayment = await CardPayment.findOne({ uniqueid });

    if (cardPayment) {
      cardPayment.entries.push(entry);
    } else {
      cardPayment = new CardPayment({ uniqueid, entries: [entry] });
    }

    await cardPayment.save();

    res.status(200).json({
      success: true,
      message: "Card payment data submitted successfully!"
    });
  } catch (error) {
    console.error("Card Payment Save Error:", error);
    res.status(500).json({
      success: false,
      message: "Error occurred while submitting card payment data"
    });
  }
};
